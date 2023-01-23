using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using Infrastructure.Security;
using JWT;
using JWT.Algorithms;
using JWT.Serializers;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public class LoginController : BaseController
    {
        private readonly IBLSecurityUser _BLLogicClass;
        private readonly IAuthenticationService _AuthService;
        private readonly IBLMenuSubMenu _BLMenuSubMenu;
        private readonly IBLHomeAccess _BLHomeAccess;
        private readonly IBLWindowAccess _BLWindowAccess;
        private IHostingEnvironment _env;
        private readonly AppSettingsManageNotifications _ManageNotificationConfig;
        protected JWTSettings _options;
        public LoginController(IBLSecurityUser blSecurityUser, IAuthenticationService authService, IBLMenuSubMenu blMenuSubMenu, IBLHomeAccess blHomeAccess, IHostingEnvironment env, IBLWindowAccess blWindowAccess, IOptions<AppSettingsManageNotifications> manageNotificationConfig, IOptions<JWTSettings> optionsAccessor)
        {
            _BLLogicClass = blSecurityUser;
            _AuthService = authService;
            _BLMenuSubMenu = blMenuSubMenu;
            _BLHomeAccess = blHomeAccess;
            _env = env;
            _BLWindowAccess = blWindowAccess;
            _ManageNotificationConfig = manageNotificationConfig.Value;
            _options = optionsAccessor.Value;
        }


        [HttpPost("[action]")]
        public JsonResult AthenticateUser([FromBody]LoginEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.AthenticateUser");
            try
            {
                string password = EncryptDecrypt.DecryptStringAES(formData.Password, EncryptDecrypt.GetRandomValue(), EncryptDecrypt.GetRandomValue());
                bool result = _AuthService.Login(formData.UserName, password, formData.DomainName, message);
                if (result)
                {
                    message.UserIdentity.UserId = formData.UserName;
                    message.UserIdentity.UserPassword = EncryptDecrypt.EncryptStringAES(password, Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV);
                    message.UserIdentity.Domain = _AuthService.GetDomainName();
                    SecurityUserEntity objUser = _BLLogicClass.SearchSecurityUserDetail(new BusinessModelEntities.AdminEntities.SecurityUserEntity { UserId = formData.UserName, UnAssignedIndex = 1 }, message);
                    if (objUser == null)
                    {
                        message.Fail();
                        message.LastMessage = "Missing User Info in PARIS Database (EMAIL)";
                        message.LastUserMessage = "Missing User Info in PARIS Database (EMAIL)";
                    }
                    else
                    {
                        message.LastUserMessage = objUser.LastName + (string.IsNullOrEmpty(objUser.FirstName) ? "" : ", " + objUser.FirstName);
                        message.AccessToken = GetAccessToken(new UserIdentity { UserId = formData.UserName, UserApplicationId = 0, UserApplicationRoleId = 0, Domain = _AuthService.GetDomainName(), UserPassword = message.UserIdentity.UserPassword });
                    }
                }
                else
                {
                    message.Fail();
                    message.LastMessage = "Login Failed";
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Login Failed";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Login Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = Messages.InvalidCredentialsErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult ValidateUserSession(ExceptionMessage message = null)
        {
            message = new ExceptionMessage("EnterLoginPageController.ValidateUserSession");
            LoginEntity objUser = new LoginEntity();
            if (SessionNotValid())
                SessionExpired(message);
            return Json(message);
        }


        [HttpGet("[action]")]
        public JsonResult LogoutUser()
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.AthenticateUser");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    UserPreferences objUserPreferences = new UserPreferences();
                    deleteUserPrefernce(objUserPreferences, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Login Failed" + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }

            }
            return Json(message);
        }

        #region Menu Related
        [HttpGet("[action]")]
        public MainViewModel<NavMenu> GetMenuSubMenu()
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.GetMenuSubMenu");
            List<MenuEntity> objMenuSubMenu = new List<MenuEntity>();
            NavMenu objOutData = new NavMenu();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
                    SetUserIdentity(message);
                    objMenuSubMenu = _BLMenuSubMenu.GetMenuSubMenu(new MenuEntity { UserId = userDetailsFromToken.UserId, ApplicationId = userDetailsFromToken.UserApplicationId, ApplicationRoleId = userDetailsFromToken.UserApplicationRoleId }, message);

                    #region Map Image with Name                                       
                    List<MenuMapping> items = new List<MenuMapping>();
                    var webRoot = _env.ContentRootPath;
                    var file = webRoot + AppSettings.GetJSONMenuMappingPath();

                    using (StreamReader r = new StreamReader(file))
                    {
                        items = JsonConvert.DeserializeObject<List<MenuMapping>>(r.ReadToEnd());
                    }

                    using (StreamReader r = new StreamReader(webRoot + AppSettings.GetCopyWindowAccessJsonPath()))
                    {
                        List<CopyWindowAccess> objCopyWindowData = JsonConvert.DeserializeObject<List<CopyWindowAccess>>(r.ReadToEnd());
                        objOutData.lstCopyWindowAccess = objCopyWindowData.Where(o => o.ModuleId == userDetailsFromToken.UserApplicationId).FirstOrDefault();
                    }

                    foreach (var menu in objMenuSubMenu)
                    {
                        UpdateMenuDetails(items, menu);

                        foreach (var submenu in menu.SubMenu)
                        {
                            UpdateMenuDetails(items, submenu);
                            submenu.CustomTitle = menu.ImageFileName + " - " + submenu.ImageFileName;
                            if (submenu.SubMenu != null)
                            {
                                foreach (var childSubmenu in submenu.SubMenu)
                                {
                                    UpdateMenuDetails(items, childSubmenu);
                                    childSubmenu.CustomTitle = menu.ImageFileName + " - " + submenu.ImageFileName + " - " + childSubmenu.ImageFileName;
                                }
                            }
                        }
                    }
                    #endregion


                    if (objMenuSubMenu != null)
                    {
                        objOutData.Menus = objMenuSubMenu;

                        #region Favorite Menus
                        UserfavouriteMenus objfav = new UserfavouriteMenus();
                        UserPreferences objUserPreferences = getUserPreference(new UserPreferences { preferenceKey = "Favourites", controllerName = "SharedServices" }, message);
                        if (objUserPreferences.preferenceValue != null)
                        {
                            objfav = (UserfavouriteMenus)JsonConvert.DeserializeObject(objUserPreferences.preferenceValue, typeof(UserfavouriteMenus));
                            if (objfav.preferenceValue.Where(o => string.IsNullOrEmpty(o.Routelink)).Count() > 0)
                            {
                                objfav.preferenceValue.RemoveAt(0);
                            }
                        }

                        objOutData.FavoriteMenus = objfav.preferenceValue;
                        if (_ManageNotificationConfig.allowUserIds.Where(id => id.ToLower() == userDetailsFromToken.UserId.ToLower()).Count() > 0)
                        {
                            if (objOutData.FavoriteMenus == null)
                                objOutData.FavoriteMenus = new List<MenuEntity>();
                            objOutData.FavoriteMenus.Insert(0, new MenuEntity { CustomTitle = "Manage Nofications", Routelink = "/admin/notifications" });
                        }
                        foreach (var menu in objMenuSubMenu)
                        {
                            foreach (var submenu in menu.SubMenu)
                            {
                                if (objOutData.FavoriteMenus != null)
                                {
                                    foreach (var fav in objOutData.FavoriteMenus)
                                    {
                                        if (fav.Routelink == submenu.Routelink)
                                        {
                                            submenu.IsFavourite = true;
                                            fav.CustomTitle = menu.ImageFileName + " - " + submenu.ImageFileName;
                                        }
                                    }
                                }
                            }
                        }
                        #endregion

                        #region Default Screen
                        objUserPreferences = null;
                        objUserPreferences = getUserPreference(new UserPreferences { preferenceKey = "DefaultScreenDefinition", controllerName = "SharedServices" }, message);
                        if (objUserPreferences.preferenceValue != null)
                        {
                            objOutData.DefaultRoute = (DefaultScreen)JsonConvert.DeserializeObject(objUserPreferences.preferenceValue, typeof(DefaultScreen));
                            if (objOutData.DefaultRoute != null && objOutData.DefaultRoute.Routelink == "")
                            {
                                objOutData.DefaultRoute = null;
                            }
                        }
                        #endregion

                        for (int i = objOutData.Menus.Count - 1; i >= 0; i--)
                        {
                            if (objOutData.Menus[i].SubMenu.Count == 0)
                                objOutData.Menus.RemoveAt(i);
                        }
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<NavMenu>(objOutData, message);
        }

        private void UpdateMenuDetails(List<MenuMapping> items, MenuEntity menuEntity)
        {
            MenuMapping objMapping = null;
            if (menuEntity.ImageFileName != null)
                objMapping = (from m in items where m.imagefilename.Trim().ToLower() == menuEntity.ImageFileName.Trim().ToLower() select m).DefaultIfEmpty(null).Single();
            if (objMapping != null)
            {
                menuEntity.ImageFileName = objMapping.name;
                menuEntity.Routelink = objMapping.routelink;
            }
            menuEntity.NextWindowIdEncrypted = EncryptDecrypt.EncryptStringAES(menuEntity.NextWindowId.ToString(), Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV);
        }

        [HttpGet("[action]")]
        public MainViewModel<HomeAccessEntity> GetHomeAccess()
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.GetMenuSubMenu");
            List<HomeAccessEntity> objHomeAccess = new List<HomeAccessEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    objHomeAccess = _BLHomeAccess.GetHomeAccess(new HomeAccessEntity { UserId = message.UserIdentity.UserId }, message);
                    #region Map settings
                    List<HomeAccessSetting> items = new List<HomeAccessSetting>();
                    var webRoot = _env.ContentRootPath;
                    var file = webRoot + AppSettings.GetHomeAccessMenuJSONpath();
                    using (StreamReader r = new StreamReader(file))
                    {
                        string json = r.ReadToEnd();
                        items = JsonConvert.DeserializeObject<List<HomeAccessSetting>>(json);
                    }
                    HomeAccessSetting objMapping = null;
                    foreach (var menu in objHomeAccess)
                    {
                        objMapping = (from m in items where m.windowDesc.ToLower() == menu.ApplicationDescription.ToLower() select m).FirstOrDefault();
                        menu.CSSClassName = objMapping.cssClassName;
                        foreach (var childItem in menu.ChildMenu)
                        {
                            childItem.ApplicationId = menu.ApplicationId;
                            childItem.ApplicationDescription = menu.ApplicationDescription;
                            objMapping = (from m in items where m.windowDesc.ToLower() == childItem.WindowDescription.ToLower() select m).FirstOrDefault();
                            if (objMapping != null)
                            {
                                childItem.Icon = objMapping.windowDescImage;
                                childItem.Routelink = objMapping.routelink;
                            }
                        }
                    }
                    #endregion
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<HomeAccessEntity>(objHomeAccess, message);
        }

        [HttpGet("[action]")]
        public JsonResult SetSessionForApplicationID(LoginEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.SetSessionForApplicationID");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    int userAppRoleId = 0;
                    bool MaskIndicator = false;
                    try
                    {
                        SetUserIdentity(message);
                        UserAppRoleEntity obj = _BLHomeAccess.GetUserAppRole(new UserAppRoleEntity { UserId = message.UserIdentity.UserId, ApplicationId = formData.ApplicationId }, message);
                        if (obj != null)
                        {
                            userAppRoleId = obj.ApplicationRoleId;
                            MaskIndicator = obj.MaskedId;
                        }
                    }
                    finally
                    {
                        message.AccessToken = GetAccessToken(new UserIdentity { UserId = message.UserIdentity.UserId, UserApplicationId = formData.ApplicationId, UserApplicationRoleId = userAppRoleId, Domain = _AuthService.GetDomainName(), UserPassword = message.UserIdentity.UserPassword, MaskIndicator = MaskIndicator });
                        message.OutParam = new { maskInd = MaskIndicator };
                    }
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Login Failed" + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult GetKeyForEncryption()
        {
            return Json(new { key = EncryptDecrypt.GetRandomValue(), iv = EncryptDecrypt.GetRandomValue() });
        }

        [HttpGet("[action]")]
        public JsonResult GetWindowAccessForUserRole(WindowAccessEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("EnterLoginPageController.GetWindowAccessForUserRole");
            object outData = new object();
            try
            {
                if (SessionNotValid())
                {
                    SessionExpired(message);
                    outData = new MainViewModel<WindowAccessEntity>(formData, message);
                }
                else
                {
                    UserIdentity userDetailsFromToken = ParseAccessToken(true).UserIdentity;
                    formData.ApplicationRoleId = userDetailsFromToken.UserApplicationRoleId;
                    formData.UserId = userDetailsFromToken.UserId;
                    formData.ApplicationId = userDetailsFromToken.UserApplicationId;
                    int val = 0;
                    var flag = formData.EncruptedWindowId == null ? false : formData.EncruptedWindowId.Length > 1 ? Int32.TryParse(EncryptDecrypt.DecryptStringAES(formData.EncruptedWindowId, Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV), out val) : false;
                    formData.WindowId = val;
                    SetUserIdentity(message);
                    if (formData.ApplicationId == (int)BusinessUtilities.ApplicationId.RESIDUALS)
                    {
                        List<WindowAccessEntity> obj = _BLWindowAccess.GetWindowAccess(formData, message).EntityList;
                        obj = obj.Where(i => i.WindowTag == formData.WindowTag).ToList();
                        outData = new MainViewModel<WindowAccessEntity>(obj, message);
                    }
                    else
                        outData = _BLWindowAccess.GetWindowAccess(formData, message);
                }
            }
            catch { }
            return Json(outData);
        }

        private void WriteToLogFile(object log, ExceptionMessage message)
        {
            try
            {
                string strGlobalLogPath = new DirectoryInfo(AppDomain.CurrentDomain.BaseDirectory).FullName + "\\Logs";
                if (!Directory.Exists(strGlobalLogPath))
                {
                    Directory.CreateDirectory(strGlobalLogPath);
                }
                string fileName = "GetWindowAccessForUserRoleLog_" + DateTime.Now.ToString("MM-dd-yyyy") + ".txt";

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
                //message.Fail();
                //message.LastMessage = ex.StackTrace.ToString();
                //message.LastUserMessage = ex.Message.ToString();
            }
        }
        #endregion

        #region JWT Token       
        private string GetAccessToken(UserIdentity userInfo)
        {
            Dictionary<string, object> payload = (new Dictionary<string, object> { { "userId", userInfo.UserId }, { "userIdentity", userInfo } });
            payload.Add("iss", _options.Issuer);
            payload.Add("aud", _options.Audience);
            payload.Add("nbf", ConvertToUnixTimestamp(DateTime.Now));
            payload.Add("iat", ConvertToUnixTimestamp(DateTime.Now));
            payload.Add("exp", ConvertToUnixTimestamp(DateTime.Now.AddDays(7)));
            IJwtAlgorithm algorithm = new HMACSHA256Algorithm();
            IJsonSerializer serializer = new JsonNetSerializer();
            IBase64UrlEncoder urlEncoder = new JwtBase64UrlEncoder();
            IJwtEncoder encoder = new JwtEncoder(algorithm, serializer, urlEncoder);
            return encoder.Encode(payload, JWTTokenConst.SecretKey);
        }

        private static double ConvertToUnixTimestamp(DateTime date)
        {
            DateTime origin = new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc);
            TimeSpan diff = date.ToUniversalTime() - origin;
            return Math.Floor(diff.TotalSeconds);
        }
        #endregion
    }

    public class MenuMapping
    {
        public string imagefilename { get; set; }
        public string name { get; set; }
        public string routelink { get; set; }
    }

    public class HomeAccessSetting
    {
        public string windowDesc { get; set; }
        public string windowDescImage { get; set; }
        public string routelink { get; set; }
        public string cssClassName { get; set; }
    }
}