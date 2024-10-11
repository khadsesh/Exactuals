using BusinessModelEntities.HelperClasses;
using DataAccessLayer.Common.DBEntities;
using ExceptionHandler;
using Infrastructure.Security;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.Common;
using System.Data.SqlClient;
using System.Linq;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;

namespace DataAccessLayer.Common.Repositories
{
    public abstract class BaseRepository
    {
        protected StringBuilder _parametersSeq;
        protected object SPStatus = 0;
        protected string _spName;
        protected YesNoFlag _isTrimRequired = YesNoFlag.Yes;
        protected SPParamType _spParamType = SPParamType.Common;
        protected bool _hasDuplicateColumn = false;
        protected string SPMessage = string.Empty;
        protected int? _outParamIndex;
        protected int? _structuredParamIndex;

        private const string DBConNameAppSettingName = "PPCAdminEntities";
        private const string SPApproldUserIDAppSettingName = "setAppRoleUserId";
        private const string SPApproldUserPWDAppSettingName = "setAppRoleUserPwd";
        private const string GenerateToken = "GenerateToken";
        protected const string SPComGetErrMsg = "npc_sp_com_GetErrMsg";
        protected const string GenericSPErrorMsg = "The operation you requested is not valid in this context";
        protected const string StatementTerminated = "the statement has been terminated.";
        protected const string GenericApplicationErrorMsg = "Action cannot be performed due to an error. For the error details, click on the “Show Error Log” link. Report this error to the PARIS Support team.";
        public BaseRepository()
        {
            _parametersSeq = new StringBuilder();
        }

        public string GetConnectionString()
        {
            return ConfigurationManager.ConnectionStrings[DBConNameAppSettingName].ConnectionString;
        }

        private IDictionary<string, object> ToDictionary(object data)
        {
            var attr = System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Instance;
            var dict = new Dictionary<string, object>();
            foreach (var property in data.GetType().GetProperties(attr))
            {
                if (property.CanRead)
                {
                    dict.Add(property.Name, property.GetValue(data, null));
                }
            }
            return dict;
        }

        protected object[] SetParams(object inputparameters)
        {
            IDictionary<string, object> inputparams = new Dictionary<string, object>();
            inputparams = ToDictionary(inputparameters);
            int i = 0;
            var arr = new object[inputparams.Count];
            _parametersSeq.Clear();
            {
                foreach (var one_kvp in inputparams)
                {
                    var param = new SqlParameter();
                    param.ParameterName = one_kvp.Key;
                    param.Value = one_kvp.Value == null ? DBNull.Value : one_kvp.Value;
                    arr[i] = param;
                    _parametersSeq.Append(" @" + one_kvp.Key + ",");
                    i++;
                }
                if (_parametersSeq.Length > 0)
                    _parametersSeq.Remove(_parametersSeq.Length - 1, 1);
            }
            return arr;
        }

        protected object[] SetParams(object inputparameters, object outputparameters)
        {
            IDictionary<string, object> inputparams = new Dictionary<string, object>();
            IDictionary<string, object> outputparams = new Dictionary<string, object>();
            inputparams = ToDictionary(inputparameters);
            outputparams = ToDictionary(outputparameters);
            int i = 0;
            var arr = new object[inputparams.Count + outputparams.Count];
            _parametersSeq.Clear();
            {
                foreach (var one_kvp in inputparams)
                {
                    var param = new SqlParameter();
                    param.ParameterName = one_kvp.Key;
                    param.Value = one_kvp.Value == null ? DBNull.Value : one_kvp.Value;
                    arr[i] = param;
                    _parametersSeq.Append(" @" + one_kvp.Key + ",");
                    i++;
                }
                foreach (var one_kvp in outputparams)
                {
                    var param = new SqlParameter();
                    param.ParameterName = one_kvp.Key;
                    param.Value = one_kvp.Value == null ? DBNull.Value : one_kvp.Value;
                    param.Direction = ParameterDirection.Output;
                    param.Size = param.DbType == System.Data.DbType.String ? 2000 : param.Size;
                    arr[i] = param;
                    _parametersSeq.Append(" @" + one_kvp.Key + ",");
                    i++;
                }
                if (_parametersSeq.Length > 0)
                    _parametersSeq.Remove(_parametersSeq.Length - 1, 1);
            }
            return arr;
        }

        protected object[] SetParams(object inputparameters, bool IsOutParam)
        {
            IDictionary<string, object> inputparams = new Dictionary<string, object>();
            inputparams = ToDictionary(inputparameters);
            int i = 0;
            var arr = IsOutParam ? new object[inputparams.Count + 2] : new object[inputparams.Count];
            _parametersSeq.Clear();
            {
                foreach (var one_kvp in inputparams)
                {
                    var param = new SqlParameter();
                    param.ParameterName = one_kvp.Key;
                    param.Value = one_kvp.Value == null ? DBNull.Value : one_kvp.Value;
                    arr[i] = param;
                    _parametersSeq.Append(" @" + one_kvp.Key + ",");
                    i++;

                    if (IsOutParam && _outParamIndex != null && i == _outParamIndex)
                    {
                        AddOutParam(arr, i);
                        i++;
                        i++;
                        _parametersSeq.Append(",");
                    }
                }
                if (IsOutParam && _outParamIndex == null)
                {
                    AddOutParam(arr, i);
                }
                else
                {
                    if (_parametersSeq.Length > 0)
                        _parametersSeq.Remove(_parametersSeq.Length - 1, 1);
                }
            }
            return arr;
        }

        protected object[] SetParams(object inputparameters, bool IsOutParam, SPParamType paramtype)
        {
            IDictionary<string, object> inputparams = new Dictionary<string, object>();
            inputparams = ToDictionary(inputparameters);
            int i = 0;
            var arr = IsOutParam ? new object[inputparams.Count + 2] : new object[inputparams.Count];
            _parametersSeq.Clear();
            {
                foreach (var one_kvp in inputparams)
                {
                    var param = new SqlParameter();
                    param.ParameterName = one_kvp.Key;
                    param.Value = one_kvp.Value == null ? DBNull.Value : one_kvp.Value;
                    if (i == _structuredParamIndex)
                    {
                        param.SqlDbType = SqlDbType.Structured;
                        param.Direction = ParameterDirection.Input;
                    }
                    arr[i] = param;
                    _parametersSeq.Append(" @" + one_kvp.Key + ",");
                    i++;

                    if (IsOutParam && _outParamIndex != null && i == _outParamIndex)
                    {
                        AddOutParam(arr, i);
                        i++;
                        i++;
                        _parametersSeq.Append(",");
                    }
                }
                if (IsOutParam && _outParamIndex == null)
                {
                    AddOutParam(arr, i);
                }
                else
                {
                    if (_parametersSeq.Length > 0)
                        _parametersSeq.Remove(_parametersSeq.Length - 1, 1);
                }
            }
            return arr;
        }

        private void AddOutParam(object[] arr, int startIndex)
        {

            var outparam = new SqlParameter();
            outparam.ParameterName = "PStatus";
            outparam.Direction = ParameterDirection.Output;
            outparam.DbType = DbType.Int32;

            arr[startIndex] = outparam;
            _parametersSeq.Append(" @PStatus OUT,");

            outparam = new SqlParameter();
            outparam.ParameterName = "PMsg";
            outparam.Direction = ParameterDirection.Output;
            outparam.DbType = DbType.String;
            outparam.Size = 60;
            arr[startIndex + 1] = outparam;
            _parametersSeq.Append(" @PMsg OUT");
        }

        #region Connection Related         
        protected List<T> ExtraSqlQueryWithDataReader<T>(ExceptionMessage message, params object[] parameters)
        {
            List<T> Rows = new List<T>();
            WindowsImpersonationContext ImpersonationContext = null;
            try
            {
                ImpersonationContext = WindowsIdentity.Impersonate(GetUserToken(message));
                using (SqlConnection con = new SqlConnection(GetConnectionString()))
                {
                    using (SqlCommand cmd = new SqlCommand(GetSPSetAppRoleCommand(), con))
                    {
                        cmd.CommandType = CommandType.Text;
                        con.Open();
                        int icount = cmd.ExecuteNonQuery();
                    }

                    using (SqlCommand cmd = new SqlCommand(_spName, con))
                    {
                        StringBuilder sb = new StringBuilder();

                        cmd.CommandType = CommandType.StoredProcedure;
                        cmd.CommandTimeout = 0;
                        foreach (var param in parameters)
                        {
                            cmd.Parameters.Add(param);

                        }


                        foreach (SqlParameter par in cmd.Parameters)
                        {
                            try
                            {

                                sb.AppendLine("@" + Convert.ToString(par.ParameterName).Trim() + " = '" + Convert.ToString(par.Value).Trim() + "'");


                            }
                            catch (Exception ex)
                            {
                                string mbozo1 = ex.ToString();
                            }

                        }

                        using (SqlDataReader dr = cmd.ExecuteReader())
                        {
                            if (dr.HasRows)
                            {
                                List<ResultEntityColumnMapping> lstResultSetColMap = new List<ResultEntityColumnMapping>();
                                int noRecCount = 0;
                                var lstClassProperties = typeof(T).GetProperties().ToList();
                                int i = 0;
                                foreach (DataRow colDetail in dr.GetSchemaTable().Rows)
                                {
                                    ResultEntityColumnMapping col = new ResultEntityColumnMapping();
                                    col.SPColumnName = colDetail["ColumnName"].ToString();
                                    col.SPColumnIndex = i;
                                    if (col.SPColumnName == "")
                                    {
                                        col.ClassPropertyName = "No_column_name" + (++noRecCount).ToString();
                                    }
                                    else
                                    {
                                        if (col.SPColumnName.ToLower() != "default")
                                        {
                                            col.ClassPropertyName = col.SPColumnName.Trim().Replace(" ", "_").Replace(".", "_").Replace("(", "_").Replace(")", "_");
                                            string lColName = lstClassProperties.Where(p => p.Name == col.ClassPropertyName.ToLower()).Select(q => q.Name).FirstOrDefault();
                                            if (!string.IsNullOrEmpty(lColName))
                                                col.ClassPropertyName = lColName;
                                        }
                                        else
                                            col.ClassPropertyName = col.SPColumnName + "1";
                                    }
                                    lstResultSetColMap.Add(col);
                                    i++;
                                }
                                lstClassProperties = null;
                                #region "handel duplicate columns
                                if (_hasDuplicateColumn)
                                {
                                    var lstColumnFreq = from c in lstResultSetColMap
                                                        where c.ClassPropertyName.IndexOf("No_column_name") == -1
                                                        group c by c.SPColumnName.ToLower() into g
                                                        select new { g.Key, Count = g.Count() };

                                    foreach (var rec in lstColumnFreq.Where(o => o.Count > 1))
                                    {
                                        int rowIndex = 1;
                                        foreach (ResultEntityColumnMapping obj in lstResultSetColMap.Where(lstItem => lstItem.SPColumnName.ToLower() == rec.Key.ToLower()))
                                        {
                                            obj.ClassPropertyName = obj.ClassPropertyName + "_" + rowIndex;
                                            rowIndex++;
                                        }
                                    }
                                }
                                #endregion

                                while (dr.Read())
                                {
                                    T tempObj = (T)Activator.CreateInstance(typeof(T));
                                    foreach (ResultEntityColumnMapping col in lstResultSetColMap)
                                    {
                                        try
                                        {
                                            PropertyInfo propertyInfo = tempObj.GetType().GetProperty(col.ClassPropertyName, BindingFlags.IgnoreCase | BindingFlags.Public | BindingFlags.Instance);
                                            if (null != propertyInfo && propertyInfo.CanWrite)
                                                propertyInfo.SetValue(tempObj, convertToPropType(propertyInfo, dr[col.SPColumnIndex]), null);
                                        }
                                        catch
                                        { }
                                    }
                                    Rows.Add(tempObj);
                                }
                            }
                            dr.Close();
                        }
                    }
                }
            }
            catch (System.Data.SqlClient.SqlException ex)
            {
                if (ex.Message == "0000")
                {
                    message.LastUserMessage = "";
                }

                else if (((System.Data.SqlClient.SqlException)ex).Number == (int)SQLExceptions.Generic && ((System.Data.SqlClient.SqlException)ex).Errors.Count > 0)
                {
                    int errorMsgId;
                    foreach (SqlError e in ((System.Data.SqlClient.SqlException)ex).Errors)
                    {
                        errorMsgId = -1;
                        if (e.Message.ToLower() == StatementTerminated)
                            continue;
                        if (Int32.TryParse(e.Message, out errorMsgId))
                        {
                            object objparams = new
                            {
                                @PErrcd = errorMsgId == 0 ? "0000" : errorMsgId.ToString()
                            };
                            string spNameMain = _spName;
                            int? outParamIndex = _outParamIndex;
                            _spName = SPComGetErrMsg;
                            _outParamIndex = null;

                            List<npc_sp_com_geterrmsg_Result> objError = this.ExtraSqlQueryWithDataReader<npc_sp_com_geterrmsg_Result>(message, SetParams(objparams, true));
                            _spName = spNameMain;
                            _outParamIndex = outParamIndex;
                            if (objError.Count > 0)
                                message.LastUserMessage = objError[0].error_desc;
                            else
                                message.LastUserMessage = errorMsgId.ToString() + " - " + GenericSPErrorMsg;
                        }
                        else
                            message.LastUserMessage = e.Message;
                    }
                    message.LastUserMessage = GenericApplicationErrorMsg;
                    message.Fail();
                    throw (ex);
                }

                else if (((System.Data.SqlClient.SqlException)ex).Number == (int)SQLExceptions.ExecutePermission)
                {
                    message.UserMessages.Add("The EXECUTE permission was denied on the object 'xp_cmdshell'");
                    message.LastUserMessage = GenericApplicationErrorMsg;
                    message.Fail();
                    throw (ex);
                }

                else
                {
                    message.UserMessages.Add(ex.Message);
                    message.LastUserMessage = ex.Message;
                    message.Fail();
                    throw (ex);
                }

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastUserMessage = ex.InnerException.Message;
                throw (ex);
            }
            finally
            {
                ImpersonationContext.Undo();
                if (!message.Status)
                    message.ErrorSource = "DBError";
            }
            return Rows;
        }

        protected List<T> ExtraSqlQueryWithDataReader<T>(string sqlString, ExceptionMessage message, params object[] parameters)
        {
            List<T> Rows = new List<T>();
            WindowsImpersonationContext ImpersonationContext = null;
            try
            {
                ImpersonationContext = WindowsIdentity.Impersonate(GetUserToken(message));
                using (SqlConnection con = new SqlConnection(GetConnectionString()))
                {
                    using (SqlCommand cmd = new SqlCommand(GetSPSetAppRoleCommand(), con))
                    {
                        cmd.CommandType = CommandType.Text;
                        cmd.CommandTimeout = 0;
                        con.Open();
                        int icount = cmd.ExecuteNonQuery();
                    }

                    using (SqlCommand cmd = new SqlCommand(sqlString, con))
                    {
                        cmd.CommandType = CommandType.Text;
                        foreach (var param in parameters)
                            cmd.Parameters.Add(param);
                        using (SqlDataReader dr = cmd.ExecuteReader())
                        {
                            if (dr.HasRows)
                            {
                                List<ResultEntityColumnMapping> lstResultSetColMap = new List<ResultEntityColumnMapping>();
                                int noRecCount = 0;
                                var lstClassProperties = typeof(T).GetProperties().ToList();
                                int i = 0;
                                foreach (DataRow colDetail in dr.GetSchemaTable().Rows)
                                {
                                    ResultEntityColumnMapping col = new ResultEntityColumnMapping();
                                    col.SPColumnName = colDetail["ColumnName"].ToString();
                                    col.SPColumnIndex = i;
                                    if (col.SPColumnName == "")
                                    {
                                        col.ClassPropertyName = "No_column_name" + (++noRecCount).ToString();
                                    }
                                    else
                                    {
                                        if (col.SPColumnName.ToLower() != "default")
                                        {
                                            col.ClassPropertyName = col.SPColumnName.Trim().Replace(" ", "_").Replace(".", "_").Replace("(", "_").Replace(")", "_");
                                            string lColName = lstClassProperties.Where(p => p.Name == col.ClassPropertyName.ToLower()).Select(q => q.Name).FirstOrDefault();
                                            if (!string.IsNullOrEmpty(lColName))
                                                col.ClassPropertyName = lColName;
                                        }
                                        else
                                            col.ClassPropertyName = col.SPColumnName + "1";
                                    }
                                    lstResultSetColMap.Add(col);
                                    i++;
                                }
                                lstClassProperties = null;
                                #region "handel duplicate columns
                                if (_hasDuplicateColumn)
                                {
                                    var lstColumnFreq = from c in lstResultSetColMap
                                                        where c.ClassPropertyName.IndexOf("No_column_name") == -1
                                                        group c by c.SPColumnName.ToLower() into g
                                                        select new { g.Key, Count = g.Count() };

                                    foreach (var rec in lstColumnFreq.Where(o => o.Count > 1))
                                    {
                                        int rowIndex = 1;
                                        foreach (ResultEntityColumnMapping obj in lstResultSetColMap.Where(lstItem => lstItem.SPColumnName.ToLower() == rec.Key.ToLower()))
                                        {
                                            obj.ClassPropertyName = obj.ClassPropertyName + "_" + rowIndex;
                                            rowIndex++;
                                        }
                                    }
                                }
                                #endregion

                                while (dr.Read())
                                {
                                    T tempObj = (T)Activator.CreateInstance(typeof(T));
                                    foreach (ResultEntityColumnMapping col in lstResultSetColMap)
                                    {
                                        try
                                        {
                                            PropertyInfo propertyInfo = tempObj.GetType().GetProperty(col.ClassPropertyName, BindingFlags.IgnoreCase | BindingFlags.Public | BindingFlags.Instance);
                                            if (null != propertyInfo && propertyInfo.CanWrite)
                                                propertyInfo.SetValue(tempObj, convertToPropType(propertyInfo, dr[col.SPColumnIndex]), null);
                                        }
                                        catch
                                        { }
                                    }
                                    Rows.Add(tempObj);
                                }
                            }
                            dr.Close();
                        }
                    }
                }
            }
            catch (System.Data.SqlClient.SqlException ex)
            {
                if ((((System.Data.SqlClient.SqlException)ex).Number == 50000 && ((System.Data.SqlClient.SqlException)ex).Errors.Count > 0) || ((System.Data.SqlClient.SqlException)ex).Errors.Count > 0)
                {
                    int errorMsgId;
                    foreach (SqlError e in ((System.Data.SqlClient.SqlException)ex).Errors)
                    {
                        errorMsgId = -1;
                        if (e.Message.ToLower() == StatementTerminated)
                            continue;
                        if (Int32.TryParse(e.Message, out errorMsgId))
                        {
                            object objparams = new
                            {
                                @PErrcd = errorMsgId == 0 ? "0000" : errorMsgId.ToString()
                            };
                            string spNameMain = _spName;
                            int? outParamIndex = _outParamIndex;
                            _spName = SPComGetErrMsg;
                            _outParamIndex = null;
                            List<npc_sp_com_geterrmsg_Result> objError = this.ExtraSqlQueryWithDataReader<npc_sp_com_geterrmsg_Result>(message, SetParams(objparams, true));
                            _spName = spNameMain;
                            _outParamIndex = outParamIndex;
                            if (objError.Count > 0)
                                message.LastUserMessage = objError[0].error_desc;
                            else
                                message.LastUserMessage = errorMsgId.ToString() + " - " + GenericSPErrorMsg;
                        }
                        else
                            message.LastUserMessage = e.Message;
                    }
                    message.LastUserMessage = GenericApplicationErrorMsg;
                }
                else
                {
                    message.UserMessages.Add(ex.Message);
                    message.LastUserMessage = ex.Message;
                }
                message.Fail();
                throw (ex);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastUserMessage = ex.InnerException.Message;
                throw (ex);
            }
            finally
            {
                ImpersonationContext.Undo();
                if (!message.Status)
                    message.ErrorSource = "DBError";
            }
            return Rows;
        }

        protected object convertToPropType(PropertyInfo property, object value)
        {
            object cstVal = null;
            if (property != null)
            {
                Type propType = Nullable.GetUnderlyingType(property.PropertyType);
                bool isNullable = (propType != null);
                if (!isNullable) { propType = property.PropertyType; }
                bool canAttrib = (value != null || isNullable);
                if (!canAttrib) { throw new Exception("Can not attrib null on non nullable. "); }
                cstVal = (value == null || Convert.IsDBNull(value)) ? null : Convert.ChangeType(value, propType);
                if (cstVal != null && cstVal.GetType() == typeof(System.String) && _isTrimRequired == YesNoFlag.Yes)
                    cstVal = ((string)cstVal).Trim();
                else if (cstVal != null && cstVal.GetType() == typeof(System.String) && _isTrimRequired == YesNoFlag.No)
                    cstVal = ((string)cstVal);
            }
            return cstVal;
        }
        #endregion

        [DllImport("advapi32.dll")]
        private static extern bool LogonUser(string lpszUserName, string lpszDomain, string lpszPassword, int dwLogonType, int dwLogonProvider, out int phToken);

        public static IntPtr GetUserToken(ExceptionMessage message)
        {
            IntPtr ParisAuthToken = new IntPtr();
            if (Boolean.Parse(GetAppSettingValue(GenerateToken)))
            {
                int returnedToken;
                if (LogonUser(message.UserIdentity.UserId, message.UserIdentity.Domain, EncryptDecrypt.DecryptStringAES(message.UserIdentity.UserPassword, Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV), 8, 0, out returnedToken))
                {
                    ParisAuthToken = new IntPtr(returnedToken);
                }
            }
            return ParisAuthToken;
        }

        public static string GetSPSetAppRoleCommand()
        {
            return "EXEC sp_setapprole '" + EncryptDecrypt.DecryptStringAES(GetAppSettingValue(SPApproldUserIDAppSettingName), Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV) + "','" + EncryptDecrypt.DecryptStringAES(GetAppSettingValue(SPApproldUserPWDAppSettingName), Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV) + "' set nocount on set ansi_warnings off";
        }

        private static string GetAppSettingValue(string strAppSettingName)
        {
            return ConfigurationManager.AppSettings[strAppSettingName];
        }

        protected void setSPStatusAndMessage(object[] paramArr)
        {
            if (_outParamIndex == null)
            {
                SPStatus = ((DbParameter)paramArr[paramArr.Length - 2]).Value == DBNull.Value || ((DbParameter)paramArr[paramArr.Length - 2]).Value == null ? 0 : (int?)((DbParameter)paramArr[paramArr.Length - 2]).Value;
                SPMessage = ((DbParameter)paramArr[paramArr.Length - 1]).Value != null ? ((DbParameter)paramArr[paramArr.Length - 1]).Value.ToString() : "";
            }
            else
            {
                SPStatus = ((DbParameter)paramArr[_outParamIndex.GetValueOrDefault()]).Value == DBNull.Value || ((DbParameter)paramArr[_outParamIndex.GetValueOrDefault()]).Value == null ? 0 : (int?)((DbParameter)paramArr[_outParamIndex.GetValueOrDefault()]).Value;
                SPMessage = ((DbParameter)paramArr[_outParamIndex.GetValueOrDefault() + 1]).Value != null ? ((DbParameter)paramArr[_outParamIndex.GetValueOrDefault() + 1]).Value.ToString() : "";
            }
        }
    }

    public class ResultEntityColumnMapping
    {
        public string SPColumnName { get; set; }
        public int SPColumnIndex { get; set; }
        public string ClassPropertyName { get; set; }
    }
}
