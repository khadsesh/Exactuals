using BusinessLayer.Common;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public abstract class GridController<T, M> : ListController<M> where T : BaseEntity, new() where M : BaseEntity, new()
    {
        [HttpGet("[action]")]
        public virtual MainViewModel<M> SearchData(T SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<M> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    results = GridSearch(SearchContext, message);
                    RebuildKeys(results);
                    if (results.Count > RowsLimit)
                    {
                        message.Fail();
                        message.LastUserMessage = Messages.GeneriLargeDataErrorMsg;
                        return new MainViewModel<M>(new List<M>(), message);
                    }
                    if (SearchContext.PreserveSearchContext)
                        SetUserpreferences(Preferences.SearchDefinition, SearchContext);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<M>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<T> SearchDataForDetail(T SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            T results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    results = GetRecordDetail(SearchContext, message);
                    if (results == null)
                    {
                        message.Fail();
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<T>(results, message);
        }

        [HttpPost("[action]")]
        public virtual JsonResult InsertUpdateDetails([FromBody]T formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.InsertUpdateDetails");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    if (formData.Flag == ActionFlags.Add)
                    {
                        InternalUpdateNewDetails(formData, message);
                    }
                    else
                    {
                        T workingItem = new T();
                        workingItem = InternalUpdateExistingDetails(formData, message);
                    }
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = formData.Flag == ActionFlags.Add ? BusinessUtilities.msgRecordCreatedSuccessfully : formData.Flag == ActionFlags.Update ? BusinessUtilities.msgRecordUpdatedSuccessfully : BusinessUtilities.msgInsertUpdateCompleted;
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }

        [HttpDelete("[action]")]
        public virtual JsonResult DeleteById(string objectsToBeDeleted)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.DeleteDetails");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    object[] Ids = objectsToBeDeleted.Split(',').ToArray();
                    if (objectsToBeDeleted.Length > 0)
                    {
                        for (int i = 0; i < Ids.Length; i++)
                        {
                            InternalDeleteDetailsById(Ids[i], message);
                        }
                    }
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = BusinessUtilities.msgRecordDeletedSuccessfully;
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }

        [HttpDelete("[action]")]
        public virtual JsonResult DeleteByEntity([FromBody]T formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.DeleteDetails");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    InternalDeleteDetailsById(formData, message);

                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = BusinessUtilities.msgRecordDeletedSuccessfully;
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }

        protected abstract List<M> GridSearch(T searchModel, ExceptionMessage message);

        protected abstract T GetRecordDetail(T searchModel, ExceptionMessage message);

        protected virtual void InternalUpdateNewDetails(T newEntity, ExceptionMessage message)
        {
            message.LastMessage = "UpdateNewDetails Sub was not overrdidden";
        }

        protected virtual T InternalUpdateExistingDetails(T updatedEntity, ExceptionMessage message)
        {
            message.LastMessage = "UpdateExistingDetails Sub was not overridden";
            return updatedEntity;
        }

        protected virtual void InternalDeleteDetailsById(object Id, ExceptionMessage message)
        {
            message.LastMessage = "InternalDeleteDetailsById Sub was not overridden";
        }

        protected virtual void InternalDeleteDetailsById(T deleteEntity, ExceptionMessage message)
        {
            message.LastMessage = "InternalDeleteDetailsById Sub was not overridden";
        }

        [HttpGet("[action]")]
        public JsonResult GetUserpreferences(UserPreferences searchcontext)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (SessionNotValid())
            {
                SessionExpired(message);
                return Json(message);
            }
            else
            {
                try
                {
                    searchcontext.controllerName = ControllerContext.ActionDescriptor.ControllerName;
                    message.LastUserMessage = "Your search preferences for the current screen are being fetched";
                    return Json(getUserPreference(searchcontext, message));
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                    return Json(message);
                }
            }
        }

        [HttpGet("[action]")]
        public JsonResult SetUserpreferences(Preferences preferenceKey, object preferenceValue)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    setUserpreference(preferenceKey, preferenceValue, message);
                    message.LastUserMessage = "Your search preferences for the current screen are being fetched";
                    return Json(message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }

        [HttpDelete("[action]")]
        public JsonResult DeleteUserPrefernces([FromBody]UserPreferences formData)
        {
            ExceptionMessage message = new ExceptionMessage();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    deleteUserPrefernce(formData, message);
                    message.LastUserMessage = "Your search preferences for the current screen are being reset";
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }
    }
}
