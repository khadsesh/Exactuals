using BusinessLayer.Common;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public abstract class PageController<T> : ListController<T> where T : BaseEntity, new()
    {


        [HttpGet("[action]")]
        public virtual MainViewModel<T> SearchData(T SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<T> results = null;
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
                        return new MainViewModel<T>(new List<T>(), message);
                    }
                    if (SearchContext.PreserveSearchContext)
                        SetUserpreferences(Preferences.SearchDefinition, SearchContext);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<T>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<T> SearchDataForDetail(T SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            T results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                var searchContextList = new List<SearchContextEntity>();
                try
                {
                    results = GetRecordDetail(SearchContext, message);
                    if (results==null)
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
                            message.LastUserMessage = formData.Flag == ActionFlags.Add ? BusinessUtilities.msgRecordCreatedSuccessfully : (formData.Flag == ActionFlags.Update || formData.Flag == ActionFlags.ReActivate) ? BusinessUtilities.msgRecordUpdatedSuccessfully : BusinessUtilities.msgInsertUpdateCompleted;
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

        protected abstract List<T> GridSearch(T searchModel, ExceptionMessage message);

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
                return Json(new UserPreferences());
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

        public void SaveFile(string source, string fileName, string folderLocation)
        {
            string folderPath = string.Empty;
            string base64 = source.Substring(source.IndexOf(',') + 1);
            base64 = base64.Trim('\0');
            byte[] chartData = Convert.FromBase64String(base64);
            folderPath = string.Format(folderLocation + "\\{0}", fileName);
            System.IO.File.WriteAllBytes(folderPath, chartData);
        }
    }

    public abstract class TreePageController<M, T> : PageController<T> where M : TreeNodeEntity, new() where T : BaseEntity, new()
    {
        [HttpGet("[action]")]
        public virtual MainViewModel<M> SearchTreeData(M SearchContext)
        {
            var message = new ExceptionMessage("Enter Search Tree Data");
            List<M> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    results = TreeSearch(SearchContext, message);
                    RebuildKeys(results);
                    if (results.Count > 0)
                    {
                        List<M> objTreeviewData = new List<M>();
                        int depth = results.Max(o => o.NodeLevelNumber);
                        int minLevel = results.Min(o => o.NodeLevelNumber);
                        foreach (M p in results.Where(o => o.NodeLevelNumber == minLevel))
                        {
                            M parentTerritory = new M();
                            CopyToNew(p, parentTerritory);
                            GetChildNodes(minLevel + 1, parentTerritory, results, depth);
                            objTreeviewData.Add(parentTerritory);
                        }
                        results = null;
                        results = objTreeviewData;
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

        protected abstract List<M> TreeSearch(M searchModel, ExceptionMessage message);

        #region Util functions
        private List<M> GetChildNodes(int levelNumber, M parent, List<M> objMasterData, int depth)
        {
            List<M> objdata = new List<M>();
            List<M> childrens = objMasterData.Where(o => o.NodeParentId.Trim() == parent.NodeId.Trim() && o.NodeLevelNumber == levelNumber).ToList();
            if (childrens != null && childrens.Count > 0)
            {

                foreach (M child in childrens)
                {
                    M childTree = new M();
                    CopyToNew(child, childTree);
                    parent.NodeFullPath.ForEach(d => childTree.NodeFullPath.Add(d));
                    childTree.NodeFullPath.Add(parent.MyIndex);
                    if (levelNumber < depth)
                        GetChildNodes(levelNumber + 1, childTree, objMasterData, depth);
                    if (childTree.ChildNodes != null && childTree.ChildNodes.Count == 0)
                        childTree.ChildNodes = null;
                    parent.ChildNodes.Add(childTree);
                }
            }
            if (levelNumber < depth)
            {
                GetChildNodes(levelNumber + 1, parent, objMasterData, depth);
            }
            if (parent.ChildNodes != null && parent.ChildNodes.Count == 0)
                parent.ChildNodes = null;
            return objdata;
        }

        protected void CopyToNew(M sourceObj, M destinationObj)
        {
            destinationObj.MyIndex = sourceObj.MyIndex;
            destinationObj.NodeId = sourceObj.NodeId;
            destinationObj.NodeId1 = sourceObj.NodeId1;
            destinationObj.NodeLevelNumber = sourceObj.NodeLevelNumber;
            destinationObj.NodeParentId = sourceObj.NodeParentId;
            destinationObj.NodeParentId1 = sourceObj.NodeParentId1;
            destinationObj.NodeDescription = sourceObj.NodeDescription;
            CopyNodeAttribute(sourceObj, destinationObj);
        }

        protected virtual void CopyNodeAttribute(M sourceObj, M destinationObj) { }
        #endregion
    }
}
