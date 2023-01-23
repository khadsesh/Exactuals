using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Security.Principal;

namespace DataAccessLayer.Common.Repositories
{
    public abstract class GenericSPRepository<S, T> : BaseRepository, IGenericSPRepository<S, T> where S : BaseEntity where T : class
    {
        #region Constructor        
        public GenericSPRepository(string spName) { _spName = spName; }
        public GenericSPRepository(string spName, int outParamIndex) { _spName = spName; base._outParamIndex = outParamIndex; }
        public GenericSPRepository(string spName, bool hasDuplicateColumn) { _spName = spName; base._hasDuplicateColumn = hasDuplicateColumn; }
        public GenericSPRepository(string spName, YesNoFlag isTrimRequired) { _spName = spName; base._isTrimRequired = isTrimRequired; }
        public GenericSPRepository(string spName, SPParamType paramType, int structuredParamIndex) { _spName = spName; base._spParamType = paramType; base._structuredParamIndex = structuredParamIndex; }
        #endregion

        #region Public Methods
        public MainViewModel<S> GetSPData(object inputparameters, ExceptionMessage message)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters);
            try
            {
                List<T> Tempresult = ExtraSqlQueryWithDataReader<T>(message, paramArr);
                results = SetEntityResult(message, Tempresult);
            }
            catch
            {
                throw;
            }
            return new MainViewModel<S>(results, SPStatus, SPMessage, message);
        }

        public MainViewModel<S> GetSPData(object inputparameters, object outputparameters, ExceptionMessage message)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters, outputparameters);
            try
            {
                List<T> Tempresult = ExtraSqlQueryWithDataReader<T>(message, paramArr);
                AddOutParamToMessage(message, outputparameters, paramArr);
                results = SetEntityResult(message, Tempresult);
            }
            catch
            {
                throw;
            }
            return new MainViewModel<S>(results, SPStatus, SPMessage, message);
        }

        private void AddOutParamToMessage(ExceptionMessage message, object outputparams, params object[] paramArr)
        {
            var outParamMsgList = new List<object>();
            foreach (System.Data.SqlClient.SqlParameter param in paramArr)
            {
                if (param.Direction == ParameterDirection.Output)
                {
                    outParamMsgList.Add(new { ParamName = param.ParameterName, ParamValue = param.Value });
                }
            }
            if (outParamMsgList.Count > 0)
                message.OutParam = outParamMsgList;
        }

        public MainViewModel<S> GetSPData(object inputparameters, bool IsOutParam, ExceptionMessage message)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters, IsOutParam);
            try
            {
                List<T> Tempresult = ExtraSqlQueryWithDataReader<T>(message, paramArr);
                results = SetEntityResult(message, Tempresult);
            }
            catch
            {
                throw;
            }
            finally
            {
                if (IsOutParam) setSPStatusAndMessage(paramArr);
            }
            return new MainViewModel<S>(results, SPStatus, SPMessage, message);
        }

        public MainViewModel<S> GetSPData(object inputparameters, bool IsOutParam, ExceptionMessage message, bool IsNoColumnName)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters, IsOutParam);
            try
            {
                List<T> Tempresult = ExtraSqlQueryWithDataReader<T>(message, paramArr);
                results = SetEntityResult(message, Tempresult);
            }
            catch
            {
                throw;
            }
            finally
            {
                if (IsOutParam) setSPStatusAndMessage(paramArr);
            }
            return new MainViewModel<S>(results, SPStatus, SPMessage, message);
        }

        public MainViewModel<S> GetSPData(object inputparameters, string sqlString, ExceptionMessage message)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters);
            try
            {
                List<T> Tempresult = ExtraSqlQueryWithDataReader<T>(sqlString, message, paramArr);
                results = SetEntityResult(message, Tempresult);
            }
            catch
            {
                throw;
            }
            return new MainViewModel<S>(results, SPStatus, SPMessage, message);
        }

        public MainViewModel<DataSet> GetSPDataSet(object inputparameters, bool IsOutParam, ExceptionMessage message)
        {
            List<S> results = new List<S>();
            var paramArr = SetParams(inputparameters, IsOutParam);
            DataSet Tempresult = null;
            try
            {
                Tempresult = ExtraSqlQueryWithDataReaderWithDataSet<T>(message, paramArr);
            }
            catch
            {
                throw;
            }
            finally
            {
                if (IsOutParam) setSPStatusAndMessage(paramArr);
            }
            return new MainViewModel<DataSet>(Tempresult, message);
        }

        public MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters);
            try
            {
                int Tempresult = ExecuteNonQuerySP(message, paramArr);
            }
            catch
            {
                throw;
            }
            return new MainViewModel<S>(message);
        }

        public MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, bool IsOutParam, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, IsOutParam);
            try
            {
                int Tempresult = ExecuteNonQuerySP(message, paramArr);
            }
            catch
            {
                throw;
            }
            finally
            {
                if (IsOutParam && message.Status)
                    setSPStatusAndMessage(paramArr);
            }
            return new MainViewModel<S>(SPStatus, SPMessage, message);
        }

        public MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, bool IsOutParam, SPParamType paramType, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, IsOutParam, paramType);
            try
            {
                int Tempresult = ExecuteNonQuerySP(message, paramArr);
            }
            catch
            {
                throw;
            }
            finally
            {
                if (IsOutParam && message.Status)
                    setSPStatusAndMessage(paramArr);
            }
            return new MainViewModel<S>(SPStatus, SPMessage, message);
        }

        protected virtual List<S> SetEntityResult(ExceptionMessage message, IEnumerable<T> spResult)
        {
            message.LastMessage = "SetEntityResult Sub was not overridden";
            return new List<S>();
        }

        private int ExecuteNonQuerySP(ExceptionMessage message, params object[] parameters)
        {
            int Tempresult = 0;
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
                        System.Text.StringBuilder sb = new System.Text.StringBuilder();

                        cmd.CommandTimeout = 0;
                        cmd.CommandType = CommandType.StoredProcedure;
                        foreach (var param in parameters)
                            cmd.Parameters.Add(param);


                        foreach(SqlParameter par in cmd.Parameters)
                        {
                            try
                            {

                                sb.AppendLine("@" + par.ParameterName.ToString().Trim() + " = '" + par.Value.ToString().Trim() + "'");

                            }catch(Exception ex)
                            {
                                string mbozo1 = ex.ToString();
                            }

                        }

                        

                        Tempresult = cmd.ExecuteNonQuery();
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
                message.LastUserMessage = ex.InnerException != null ? ex.InnerException.Message : ex.Message;
                throw (ex);
            }
            finally
            {
                ImpersonationContext.Undo();
                if (!message.Status)
                    message.ErrorSource = "DBError";
            }
            return Tempresult;
        }

        private DataSet ExtraSqlQueryWithDataReaderWithDataSet<M>(ExceptionMessage message, params object[] parameters)
        {
            WindowsImpersonationContext ImpersonationContext = null;
            DataSet ds = new DataSet();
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
                        cmd.CommandType = CommandType.StoredProcedure;
                        foreach (var param in parameters)
                            cmd.Parameters.Add(param);
                        SqlDataAdapter adpt = new SqlDataAdapter(cmd);
                        adpt.Fill(ds);
                    }
                }
            }
            catch (Exception ex)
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
                        message.UserMessages.Add(ex.InnerException.Message);
                        message.LastUserMessage = ex.InnerException.Message;
                    }
                    message.Fail();                
            }
            finally
            {
                ImpersonationContext.Undo();
                if (!message.Status)
                    message.ErrorSource = "DBError";
            }

            return ds;
        }
        #endregion
    }
}
