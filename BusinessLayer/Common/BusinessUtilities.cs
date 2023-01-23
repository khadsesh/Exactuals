using System;
using System.Collections.Generic;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Reflection;
using System.Security;
using System.Text.RegularExpressions;

namespace BusinessLayer.Common
{
    public static class BusinessUtilities
    {
        #region Constant
        public const char Add = 'a';
        public const char Edit = 'e';
        public const char Delete = 'd';
        public const char ReActivate = 'r';
        public const string MatchEmailPattern = @"^(([\w-]+\.)+[\w-]+|([a-zA-Z]{1}|[\w-]{2,}))@"
+ @"((([0-1]?[0-9]{1,2}|25[0-5]|2[0-4][0-9])\.([0-1]?[0-9]{1,2}|25[0-5]|2[0-4][0-9])\."
+ @"([0-1]?[0-9]{1,2}|25[0-5]|2[0-4][0-9])\.([0-1]?[0-9]{1,2}|25[0-5]|2[0-4][0-9])){1}|"
+ @"([a-zA-Z]+[\w-]+\.)+[a-zA-Z]{2,4})$";

        public const string msgRecordCreatedSuccessfully = "Record Created Successfully.";
        public const string msgRecordUpdatedSuccessfully = "Record Updated Successfully.";
        public const string msgInsertUpdateCompleted = "Record Saved Successfully.";
        public const string msgRecordDeletedSuccessfully = "Record Deleted Successfully.";
        public const string msgSessionExpire = "Your session is expired! Please relogin.";

        public const string DateFormat = "MM/dd/yyyy";
        public const string DateFormatyyyyMMdd = "yyyyMMdd";

        public const string Participation = "P";
        public const string Residuals = "R";
        public const string StackholderDetailTypeEmail = "EMAIL";
        public const string AllColumn = "Y";
        public const string DataStagingRequestStatus = "Request Status";
        public const char Insert = 'I';
        public const char Update = 'U';
        public const int AuditApplicationRoleId = 1105;
        public const string UploadAbstractPath = "../par/abstract/";

        public const string PymtWasHeld = "Payment was held";
        public const string BatchPickedPymtSent = "Batch process picked up pymt and sent to payment system";
        public const string TalentDetailCallMode = "Return Results";
        #endregion

        public static void RequiredField(string value, string LastUserMessage)
        {
            throw new NotImplementedException();
        }

        public static void RequiredIntField(int value, string LastUserMessage)
        {
            throw new NotImplementedException();
        }

        public static void IsEmail(string email, string LastUserMessage)
        {
            throw new NotImplementedException();
        }

        public static DataSet ToDataSet<T>(List<T> items)
        {
            DataSet dataSet = new DataSet(typeof(T).Name);
            DataTable dataTable = new DataTable();
            dataSet.Tables.Add(dataTable);
            //Get all the properties
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);
            foreach (PropertyInfo prop in Props)
            {
                //Setting column names as Property names
                dataTable.Columns.Add(prop.Name);
            }
            foreach (T item in items)
            {
                var values = new object[Props.Length];
                for (int i = 0; i < Props.Length; i++)
                {
                    //inserting property values to datatable rows
                    values[i] = Props[i].GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }
            //put a breakpoint here and check datatable
            return dataSet;
        }

        public static string StripSpecialChar(string strToReplace)
        {
            string strReplaced = Regex.Replace(strToReplace, @"\*", " ");
            strReplaced = Regex.Replace(strReplaced, @",", " ");
            return strReplaced.Trim();
        }

        public static DateTime GetDateValue(string sVal)
        {
            DateTime dtRet;
            try
            {
                if (sVal.Length == 10)
                {
                    //YYYY-MM-DD 
                    dtRet = new DateTime(Convert.ToInt32(sVal.Substring(0, 4)), Convert.ToInt32(sVal.Substring(5, 2)), Convert.ToInt32(sVal.Substring(8, 2)), 0, 0, 0);
                    return dtRet;
                }
                if (sVal.Length == 8)
                {
                    //YYYYMMDD 
                    dtRet = new DateTime(Convert.ToInt32(sVal.Substring(0, 4)), Convert.ToInt32(sVal.Substring(4, 2)), Convert.ToInt32(sVal.Substring(6, 2)), 0, 0, 0);
                    return dtRet;
                }
                return Convert.ToDateTime(sVal);
            }
            catch
            {
                throw;
            }
        }

        public static string KeywordFormat(string sKeyword)
        {
            string skeywordRet = "";
            try
            {

                if (sKeyword.Contains("*") || sKeyword.Contains(" ") || sKeyword.Contains(",") || sKeyword.Contains("."))
                {
                    skeywordRet = sKeyword.Trim();
                    int intFirstIndex = sKeyword.IndexOf("*");
                    int intLastIndex = sKeyword.LastIndexOf("*");

                    if (intFirstIndex == 0 || intLastIndex == 0 || intFirstIndex == -1 || intLastIndex == -1)
                    {
                        if (intLastIndex == skeywordRet.Length - 1)
                        {
                            skeywordRet = skeywordRet.Replace("*", "%");
                        }
                        else
                        {
                            skeywordRet = skeywordRet + "*";
                            skeywordRet = skeywordRet.Replace("*", "%");
                        }
                    }

                    if (intFirstIndex > 0 || intLastIndex > 0)
                    {
                        skeywordRet = "*" + skeywordRet;
                        skeywordRet = skeywordRet.Replace("*", "%");

                    }

                    if (skeywordRet.Contains(",") || skeywordRet.Contains(" ") || skeywordRet.Contains("%%") || skeywordRet.Contains("."))
                    {
                        skeywordRet = skeywordRet.Replace(" ", "%");
                        skeywordRet = skeywordRet.Replace(",", "%");
                        skeywordRet = skeywordRet.Replace(".", "%");
                        if (skeywordRet.Contains("%%") || skeywordRet.Contains("*"))
                        {
                            skeywordRet = skeywordRet.Replace("%%", "%");
                        }
                        skeywordRet = skeywordRet.Replace("*", "%");
                    }
                }
                else
                {
                    if (sKeyword == "")
                    {
                        skeywordRet = null;
                    }
                    else
                    {
                        skeywordRet = sKeyword + "%";
                    }
                }
            }
            catch
            {
                return skeywordRet;
            }
            return skeywordRet;
        }

        public static string StringFormat(this object str)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return string.Empty;
            }
            else
            {
                return inputStr;
            }
        }

        public static string GetWords(this object str, int NoOfwords)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return string.Empty;
            }
            else
            {
                string result = string.Join(" ", inputStr.Split().Take(NoOfwords));
                return result;
            }
        }

        public static string RemoveChars(this object str, int NoOfChar)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return string.Empty;
            }
            else
            {
                string result = inputStr.Remove(0, NoOfChar);
                return result;
            }
        }

        public static DateTime? DateTimeFormat(this object str)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return null;
            }
            else
            {
                return Convert.ToDateTime(inputStr);
            }
        }

        public static DateTime? DateTimeShort(this object str)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return null;
            }
            else
            {
                DateTime daten = Convert.ToDateTime(DateTime.ParseExact(inputStr, "G", CultureInfo.GetCultureInfo("en-US")).ToString("yyyy/MM/dd"));
                return Convert.ToDateTime(daten);
            }
        }

        public static DateTime? FormatDateOnly(this object str)
        {
            string inputStr = Convert.ToString(str);
            if (String.IsNullOrEmpty(inputStr))
            {
                return null;
            }
            else
            {
                DateTime daten = Convert.ToDateTime(DateTime.ParseExact(inputStr, "G", CultureInfo.GetCultureInfo("en-US")).ToString("MM/dd/yyyy"));
                return Convert.ToDateTime(daten);
            }

        }

        public static SecureString ToSecureString(this string str)
        {
            SecureString pw = new SecureString();
            char[] characters = str.ToCharArray();
            for (int i = 0; i < characters.Length; i++)
                pw.AppendChar(characters[i]);
            return pw;
        }

        public static string ToDatabaseValue(this string value)
        {
            return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
        }

        public static List<Dictionary<string, string>> GetDataDictionary(this DataSet ds)
        {
            return ds.Tables[0].AsEnumerable().Select(
                row => ds.Tables[0].Columns.Cast<DataColumn>().ToDictionary(
                    column => column.ColumnName, column => Convert.ToString(row[column]))).ToList();
        }

        public static string[] SplitString(string value, int chunkSize, int noOfChunks, string seprator)
        {
            string[] strarray = new string[noOfChunks];
            string currentString = string.Empty;
            int positionOfLastSeparatorinCurrentString = 0;

            for (int i = 0; i < noOfChunks; i++)
            {
                if (value.Length > chunkSize)
                {
                    currentString = value.Substring(0, chunkSize);
                    positionOfLastSeparatorinCurrentString = currentString.LastIndexOf(seprator);

                    currentString = value.Substring(0, positionOfLastSeparatorinCurrentString);
                    strarray[i] = currentString;

                    value = value.Substring(positionOfLastSeparatorinCurrentString + 1);
                }
                else
                {
                    strarray[i] = value;
                    value = string.Empty;
                }
            }

            return strarray;
        }

        public static string HandleHTMLTags(this string value)
        {
            string strReplaced = Regex.Replace(value, @"<", "&lt");
            strReplaced = Regex.Replace(strReplaced, @">", "&gt");
            return strReplaced.Trim();
        }

        public static int ConvertStringToYYYYMMDD(this string value)
        {
            int id = 0;
            if (value.Length == 10) //MM/DD/YYYY
                id = Convert.ToInt32(value.Substring(6, 4) + value.Substring(0, 2) + value.Substring(3, 2));
            if (value.Length == 8)  //M/D/YYYY
                id = Convert.ToInt32(value.Substring(4, 4) + value.Substring(0, 2) + value.Substring(2, 2));
            return id;
        }

        public enum ApplicationId
        {
            DataStaging = 1001,
            RESIDUALS = 1002,
            Participation = 1003,
            Administration = 1004,
            MgmtReports = 1005,
            Other = 1007,
            ProcessingManager = 1008
        }

        public enum SearchViewType
        {
            GridView = 1,
            HierarchicalOrTree = 2
        }

        public enum BatchReqListQueueMode
        {
            List = 0,
            Modify = 2
        }

        public static string ToTaxId(this string value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return null;
            else if (value.Contains("-"))
                return value;
            else
                switch (value.Length)
                {
                    case 5:
                        return value.Substring(0, 3) + "-" + value.Substring(3, 2);
                    case 9:
                        return value.Substring(0, 3) + "-" + value.Substring(3, 2) + "-" + value.Substring(5);
                    case 8:
                        return value.Substring(0, 3) + "-" + value.Substring(3, 2) + "-" + value.Substring(8);
                    default:
                        return value.Substring(0, 3) + "-" + value.Substring(3, 2) + "-" + value.Substring(5);
                }
        }
    }
}

