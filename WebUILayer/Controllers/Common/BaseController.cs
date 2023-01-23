using BusinessLayer.Common;
using BusinessModelEntities.Common;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using Infrastructure.Security;
using JWT;
using JWT.Serializers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Threading.Tasks;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public class BaseController : Controller
    {
        protected static string GenericSessionErrorMsg = Messages.GenericSessionErrorMsg;
        protected static string GeneriLargeDataErrorMsg = Messages.GeneriLargeDataErrorMsg;
        private ExceptionWriteLog Logger = null;
        private ExceptionMessage ExceptionMessage = null;
        protected string LogFormat = "TXT";
        public IBLUserPreferences _BLLogicClassUserPRef;
        protected int RowsLimit = 2500;
        public IBLUserPreferences GetUserPrefObject()
        {
            if (_BLLogicClassUserPRef != null)
                return _BLLogicClassUserPRef;
            else
                return (_BLLogicClassUserPRef = new BLUserPreferences());
        }

        protected void Log(Exception ex)
        {
            ExceptionMessage = new ExceptionMessage(Messages.ExceptionMessageEnter);
            if (Logger == null)
                Logger = new ExceptionWriteLog();
            Logger.LogException(ExceptionMessage, LogFormat, ex);
        }

        public void LogBaseControllerMessage(Exception ex, ExceptionMessage message)
        {
            message.Fail();
            message.LastMessage = ex.Message;
            if (message.UserMessages.Count == 0)
                message.LastUserMessage = GenericSessionErrorMsg;
            if (Logger == null)
                Logger = new ExceptionWriteLog();
            Logger.LogException(message, LogFormat, ex);

        }

        protected UserPreferences getUserPreference(UserPreferences searchcontext, ExceptionMessage message)
        {
            UserPreferences objUserPreferences = new UserPreferences();
            UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
            objUserPreferences.system_userid = userDetailsFromToken.UserId;
            objUserPreferences.preferenceKey = searchcontext.preferenceKey;
            objUserPreferences.controllerName = searchcontext.controllerName;
            objUserPreferences.ApplicationId = userDetailsFromToken.UserApplicationId;
            SetUserIdentity(message);
            List<UserPreferences> obj = GetUserPrefObject().FilterByParam(objUserPreferences, message);
            if (obj.Count > 0)
            {
                obj[0].preferenceValue = obj[0].preferenceValue.Replace("$$", "\"");
                return obj[0];
            }
            else
                return new UserPreferences();
        }

        protected void setUserpreference(Preferences preferenceKey, object preferenceValue, ExceptionMessage message)
        {
            UserPreferences objUserPreferences = new UserPreferences();
            UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
            objUserPreferences.preferenceValue = JsonConvert.SerializeObject(preferenceValue);
            objUserPreferences.preferenceValue = objUserPreferences.preferenceValue.Replace("\"", "$$");
            objUserPreferences.system_userid = userDetailsFromToken.UserId;
            objUserPreferences.preferenceKey = Enum.GetName(typeof(Preferences), preferenceKey);
            objUserPreferences.controllerName = ControllerContext.ActionDescriptor.ControllerName;
            objUserPreferences.ApplicationId = userDetailsFromToken.UserApplicationId;
            SetUserIdentity(message);
            GetUserPrefObject().AddPreferences(objUserPreferences, message);
        }

        public void deleteUserPrefernce(UserPreferences formData, ExceptionMessage message)
        {
            UserPreferences objUserPreferences = new UserPreferences();
            UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
            objUserPreferences.system_userid = userDetailsFromToken.UserId;
            objUserPreferences.preferenceKey = formData.preferenceKey;
            objUserPreferences.controllerName = ControllerContext.ActionDescriptor.ControllerName;
            objUserPreferences.ApplicationId = userDetailsFromToken.UserApplicationId;
            SetUserIdentity(message);
            GetUserPrefObject().DeletePreferences(objUserPreferences, message);
        }

        public void SetUserIdentity(ExceptionMessage message)
        {
            if (message.UserIdentity == null)
                message.UserIdentity = new UserIdentity();
            UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
            message.UserIdentity.UserId = userDetailsFromToken.UserId;
            message.UserIdentity.UserPassword = userDetailsFromToken.UserPassword;
            message.UserIdentity.Domain = userDetailsFromToken.Domain;
            message.UserIdentity.UserApplicationId = userDetailsFromToken.UserApplicationId;
            message.UserIdentity.UserApplicationRoleId = userDetailsFromToken.UserApplicationRoleId;
        }

        public bool SessionNotValid()
        {
            return !(ParseAccessToken().Status);
        }

        public ExceptionMessage ParseAccessToken(Boolean loadUserDetails = false)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (!String.IsNullOrEmpty(HttpContext.Request.Headers["PARISToken"]))
            {
                string token = HttpContext.Request.Headers["PARISToken"].ToString().Remove(0, 7);
                try
                {
                    IJsonSerializer serializer = new JsonNetSerializer();
                    IDateTimeProvider provider = new UtcDateTimeProvider();
                    IJwtValidator validator = new JwtValidator(serializer, provider);
                    IBase64UrlEncoder urlEncoder = new JwtBase64UrlEncoder();
                    IJwtDecoder decoder = new JwtDecoder(serializer, validator, urlEncoder);
                    var payLoadJson = decoder.Decode(token, JWTTokenConst.SecretKey, verify: false);
                    if (loadUserDetails)
                        message.UserIdentity = JsonConvert.DeserializeObject<PayLoadJson>(payLoadJson).UserIdentity;
                }
                catch (TokenExpiredException)
                {
                    message.Fail();
                    message.LastUserMessage = "Token has expired";
                }
                catch (SignatureVerificationException)
                {
                    message.Fail();
                    message.LastUserMessage = "Token has invalid signature";
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = ex.Message.ToString();
                }
            }
            else
            {
                message.Fail();
                message.LastUserMessage = "Token Not found in Header";
            }
            return message;
        }

        public ExceptionMessage SessionExpired(ExceptionMessage message)
        {
            message.Fail();
            message.LastMessage = "Your session is expired! Please relogin";
            message.LastUserMessage = "Your session is expired! Please relogin";
            return message;
        }

        [HttpGet("[action]")]
        public async Task<IActionResult> DownloadS3File(FileMetaData fileMetaData)
        {

            ExceptionMessage message = new ExceptionMessage();

            string aws_object_key = "";

            if (fileMetaData.AppKeyName != null && fileMetaData.AppKeyName != "")
            {
                fileMetaData.FolderPath = GetAWSFolderLocation(fileMetaData.AppKeyName);
            }

            aws_object_key = fileMetaData.FolderPath.ToLower() + fileMetaData.FileName.ToLower();

            var environment = this.GetEnvironment();

            Infrastructure.AmazonS3Proxy s3Proxy = new Infrastructure.AmazonS3Proxy(environment);

            if (fileMetaData.FileName == null || !s3Proxy.check_for_object_existence(aws_object_key))
            {
                message.Fail();
                message.UserMessages.Add("File Path -" + aws_object_key);
                message.LastUserMessage = "Document not found.";
                return Json(message);
            }

            MemoryStream memory = s3Proxy.get_aws_file(aws_object_key);

            memory.Position = 0;

            return File(memory, GetContentType(aws_object_key), Path.GetFileName(aws_object_key));

        }


        [HttpGet("[action]")]
        public async Task<IActionResult> DownloadFile(FileMetaData fileMetaData)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (fileMetaData.AppKeyName != null && fileMetaData.AppKeyName != "")
                fileMetaData.FolderPath = GetfolderPath(fileMetaData.AppKeyName);
            var path = fileMetaData.FolderPath + fileMetaData.FileName;
            if (fileMetaData.FileName == null || !System.IO.File.Exists(path))
            {
                message.Fail();
                message.UserMessages.Add("File Path -" + path);
                message.LastUserMessage = "Document not found.";
                return Json(message);
            }
            var memory = new MemoryStream();
            using (var stream = new FileStream(path, FileMode.Open))
            {
                await stream.CopyToAsync(memory);
            }
            memory.Position = 0;
            return File(memory, GetContentType(path), Path.GetFileName(path));
        }


        [HttpGet("[action]")]
        public async Task<IActionResult> DownloadFileThenDelete(FileMetaData fileMetaData)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (fileMetaData.AppKeyName != null && fileMetaData.AppKeyName != "")
                fileMetaData.FolderPath = GetfolderPath(fileMetaData.AppKeyName);
            var path = fileMetaData.FolderPath + "\\" +  fileMetaData.FileName;
            if (fileMetaData.FileName == null || !System.IO.File.Exists(path))
            {
                message.Fail();
                message.UserMessages.Add("File Path -" + path);
                message.LastUserMessage = "Document not found.";
                return Json(message);
            }
            var memory = new MemoryStream();
            using (var stream = new FileStream(path, FileMode.Open))
            {
                await stream.CopyToAsync(memory);
            }
            string content_type = GetContentType(path);
            string file_name = Path.GetFileName(path);
            System.IO.File.Delete(path);
            memory.Position = 0;

            return File(memory, content_type, file_name);
        }


        private string GetEnvironment()
        {
            var connectionString = ConfigurationManager.ConnectionStrings["PPCAdminEntities"].ConnectionString;
            System.Data.SqlClient.SqlConnection temp_con = new System.Data.SqlClient.SqlConnection(connectionString);
            return temp_con.Database.ToString();
        }

        private string GetAWSFolderLocation(string AppKeyName)
        {
            var environment = this.GetEnvironment();
            string key = environment + "_" + AppKeyName;
            return ConfigurationManager.AppSettings[key];
        }

        private string GetfolderPath(string AppKeyName)
        {
            return ConfigurationManager.AppSettings[AppKeyName];
        }

        protected string GetContentType(string path)
        {
            var types = GetMimeTypes();
            var ext = Path.GetExtension(path).ToLowerInvariant();
            return types[ext];
        }

        protected Dictionary<string, string> GetMimeTypes()
        {
            return new Dictionary<string, string>
            {
                {".txt", "text/plain"},
                {".pdf", "application/pdf"},
                {".doc", "application/vnd.ms-word"},
                {".docx", "application/vnd.ms-word"},
                {".xls", "application/vnd.ms-excel"},
                {".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"},
                {".png", "image/png"},
                {".jpg", "image/jpeg"},
                {".jpeg", "image/jpeg"},
                {".gif", "image/gif"},
                {".csv", "text/csv"},
                {".zip", "application/zip"},
                {".msg", "application/vnd.ms-outlook"}
            };
        }
    }

    public class FileMetaData
    {
        public string FolderPath { get; set; }
        public string FileName { get; set; }
        public string AppKeyName { get; set; }
    }

    public class PayLoadJson
    {
        public string UserId { get; set; }
        public UserIdentity UserIdentity { get; set; }
    }
}