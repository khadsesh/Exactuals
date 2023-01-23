using BusinessLayer.Common;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public class NotificationController : BaseController
    {
        private IHostingEnvironment _env;
        public NotificationController(IHostingEnvironment env)
        {
            _env = env;
        }

        [HttpPost("[action]")]
        public JsonResult SaveNotification([FromBody]NotificationEntity notificationEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.SaveSecurityUserAssign");
            var webRoot = _env.ContentRootPath;
            var filepath = webRoot + AppSettings.GetNotificationJSONpath();
            try
            {
                List<NotificationEntity> notificationData = new List<NotificationEntity>();
                string json = System.IO.File.ReadAllText(filepath);
                JObject code = JObject.Parse(json);

                code["Blackout"][0]["Title"] = notificationEntity.Title;
                code["Blackout"][0]["Details"] = notificationEntity.Details;
                code["Blackout"][0]["URL"] = notificationEntity.URL;
                code["Blackout"][0]["FromDate"] = notificationEntity.FromDate;
                code["Blackout"][0]["ToDate"] = notificationEntity.EndDate;
                code["Blackout"][0]["isActive"] = notificationEntity.isActive;
                string jsonData = JsonConvert.SerializeObject(code, Formatting.Indented);
                System.IO.File.WriteAllText(filepath, jsonData);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Save Notification failed " + ex.Message;
                Log(ex);

            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public NotificationEntity ReadNotification()
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<NotificationEntity> results = new List<NotificationEntity>();
            try
            {
                var webRoot = _env.ContentRootPath;
                var filepath = webRoot + AppSettings.GetNotificationJSONpath();
                string json = System.IO.File.ReadAllText(filepath);
                JObject code = JObject.Parse(json);
                results.Add(new NotificationEntity()
                {
                    Title = Convert.ToString(code["Blackout"][0]["Title"]),
                    Details = Convert.ToString(code["Blackout"][0]["Details"]),
                    URL = Convert.ToString(code["Blackout"][0]["URL"]),
                    FromDate = Convert.ToString(code["Blackout"][0]["FromDate"]),
                    EndDate = Convert.ToString(code["Blackout"][0]["ToDate"]),
                    isActive = Convert.ToBoolean(code["Blackout"][0]["isActive"])
                });
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results[0];
        }

        [HttpGet("[action]")]
        public MainViewModel<NotificationEntity> GetNotificationsToDisplay()
        {
            var message = new ExceptionMessage("Enter GetNotificationsToDisplay");
            NotificationEntity results = new NotificationEntity();
            try
            {
                var webRoot = _env.ContentRootPath;
                var filepath = webRoot + AppSettings.GetNotificationJSONpath();
                string json = System.IO.File.ReadAllText(filepath);
                JObject code = JObject.Parse(json);
                if (Convert.ToBoolean(code["Blackout"][0]["isActive"]))
                {
                    results = (new NotificationEntity()
                    {
                        Title = Convert.ToString(code["Blackout"][0]["Title"]),
                        Details = Convert.ToString(code["Blackout"][0]["Details"]),
                        URL = Convert.ToString(code["Blackout"][0]["URL"]),
                        FromDate = Convert.ToString(code["Blackout"][0]["FromDate"]),
                        EndDate = Convert.ToString(code["Blackout"][0]["ToDate"]),
                        isActive = true
                    });
                    results = (DateTime.Parse(results.FromDate) <= DateTime.Now.FormatDateOnly() && DateTime.Parse(results.EndDate) >= DateTime.Now.FormatDateOnly()) ? results : null;
                }
                else
                    results = null;
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<NotificationEntity>(results, message);
        }

    }
}
