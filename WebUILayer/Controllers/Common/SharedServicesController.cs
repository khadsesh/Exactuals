using BusinessLayer.Common;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Reflection;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public class SharedServicesController : BaseController
    {
        public SharedServicesController()
        {
        }

        public IBLSharedServices _BLLogicClassSharedServices;

        public IBLSharedServices GetSharedServicesObject()
        {
            if (_BLLogicClassSharedServices != null)
                return _BLLogicClassSharedServices;
            else
                return (_BLLogicClassSharedServices = new BLSharedServices());
        }

        [HttpPost("[action]")]
        public void setFavourites([FromBody]UserfavouriteMenus formData)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (formData.preferenceValue.Count == 0) formData.preferenceValue.Add(new MenuEntity());
            setUserpreference(Preferences.Favourites, formData, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<UserDefaultScreen> setDefaultScreen([FromBody]UserDefaultScreen formData)
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.GetMenuSubMenu");
            try
            {
                setUserpreference(Preferences.DefaultScreenDefinition, formData, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<UserDefaultScreen>(formData, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<DateValidationEntity> GetDateValidationResult(DateValidationEntity searchModel)
        {
            DateValidationEntity result = null;
            ExceptionMessage message = new ExceptionMessage("Enter GetDateValidationResult");
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetDateValidationResult(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<DateValidationEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ContractGroupHeaderEntity> GetCotractGroupHeader(ContractGroupHeaderEntity searchModel)
        {
            ContractGroupHeaderEntity result = null;
            ExceptionMessage message = new ExceptionMessage("Enter GetDateValidationResult");
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetContractGroupHeder(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ContractGroupHeaderEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ContractGroupHeaderEntity> GetCloneWizardId(ContractGroupHeaderEntity searchModel)
        {
            ContractGroupHeaderEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetContractGroupHeder(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ContractGroupHeaderEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<UserDetailEntity> GetCurrentUserDetail(UserDetailEntity searchModel)
        {
            UserDetailEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                if (searchModel != null)
                    searchModel.UserId = message.UserIdentity.UserId;
                result = GetSharedServicesObject().GetUserDetail(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<UserDetailEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ParticipantPDFEntity> GetParticipantPDF(ParticipantPDFEntity searchModel)
        {
            ParticipantPDFEntity result = null;
            ExceptionMessage message = new ExceptionMessage("Enter ParticipantPDF");
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetParticipantPDF(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ParticipantPDFEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ParticipantPDFEntity> GetParticipantPDFList(ParticipantPDFEntity searchModel)
        {
            List<ParticipantPDFEntity> result = null;
            ExceptionMessage message = new ExceptionMessage("Enter ParticipantPDF");
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetParticipantPDFList(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ParticipantPDFEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<UserDetailEntity> GetGuildUserDetail(UserDetailEntity SearchContext)
        {
            UserDetailEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                SearchContext.UserId = message.UserIdentity.UserId;
                result = GetSharedServicesObject().GetGuildUserDetail(SearchContext, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GetGuildUserDetail Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<UserDetailEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ProductInfoEntity> GetProductInfo(ProductInfoEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            ProductInfoEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = GetSharedServicesObject().GetProductInfo(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "GetProductInfo Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<ProductInfoEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CheckScreenAccessEntity> CheckScreenAccess(CheckScreenAccessEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            CheckScreenAccessEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    if (SearchContext != null)
                        SearchContext.CurrentUser = message.UserIdentity.UserId;
                    result = GetSharedServicesObject().CheckScreenAccess(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "CheckScreenAccessInfo Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<CheckScreenAccessEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<UserDetailEntity> GetLoggedInUser()
        {
            UserDetailEntity result = new UserDetailEntity();
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                result.UserId = ParseAccessToken(true).UserIdentity.UserId;
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<UserDetailEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ResidualContractHeaderEntity> GetResidualContractHeader(ResidualContractHeaderEntity searchModel)
        {
            ResidualContractHeaderEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetResidualContractHeader(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ResidualContractHeaderEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ProductLowestLevelEntity> GetProductLowestLevelDetail(ProductLowestLevelEntity searchModel)
        {
            ProductLowestLevelEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = GetSharedServicesObject().GetProductLowestLevelDetail(searchModel, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<ProductLowestLevelEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult LogClientError([FromBody]ClientSideError errorDetail)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSharedServicesController.LogClientError");
            if (errorDetail.ErrorSource == "GetWindowAccessForUserRole")
                {
                if (Boolean.Parse(System.Configuration.ConfigurationManager.AppSettings["LogGetWindowAccessForUserRole"]))
                    WriteToLogFile(new { errorDetails = errorDetail }, message, errorDetail.ErrorSource);
            }
            else if (errorDetail.ErrorSource == "Angular Error Handler")
                {
                if (Boolean.Parse(System.Configuration.ConfigurationManager.AppSettings["LogAngularError"]))
                    WriteToLogFile(new { errorDetails = errorDetail }, message , errorDetail.ErrorSource);
            }
            return Json(message);
        }

        private void WriteToLogFile(object log, ExceptionMessage message,string errorSource)
        {
            try
            {
                string strGlobalLogPath = new DirectoryInfo(AppDomain.CurrentDomain.BaseDirectory).FullName + "\\Logs";
                if (!Directory.Exists(strGlobalLogPath))
                {
                    Directory.CreateDirectory(strGlobalLogPath);
                }
                string fileName = errorSource.Trim().Replace(" ","") +"_Log_" + DateTime.Now.ToString("MM-dd-yyyy") + ".txt";

                string FILE_NAME = strGlobalLogPath + "\\" + fileName;
                string TextLine = string.Empty;
                if (System.IO.File.Exists(FILE_NAME) == true)
                {
                    System.IO.StreamReader objReader = new System.IO.StreamReader(FILE_NAME);
                    while (objReader.Peek() != -1)
                    {
                        TextLine = TextLine + objReader.ReadToEnd();
                    }
                    TextLine = TextLine + Convert.ToString(JsonConvert.SerializeObject(log));
                    objReader.Close();

                    System.IO.StreamWriter objWriter = new System.IO.StreamWriter(FILE_NAME);
                    objWriter.WriteLine(TextLine);
                    objWriter.Close();
                }
                else
                {
                    FileStream file = new FileStream(strGlobalLogPath + "\\" + fileName, FileMode.OpenOrCreate, FileAccess.Write);
                    using (StreamWriter streamWriter = new StreamWriter(file))
                    {
                        streamWriter.WriteLine(JsonConvert.SerializeObject(log));
                    }
                }
            }
            catch (Exception ex)
            {
            }
        }
    }

    [Route("api/[controller]")]
    public class ClientConfigurationController : Controller
    {
        AppSettings clientConfig;
        public ClientConfigurationController(IOptions<AppSettings> clientConfigOptions)
        {
            clientConfig = clientConfigOptions?.Value;
        }

        [HttpGet]
        public IActionResult Index()
        {
            return Json(clientConfig);
        }
    }

    public class ClientSideError
    {
        public string ErrorSource { get; set; }
        public string ErrorDetail { get; set; }
        public string ErrorStackTrace { get; set; }
    }
}