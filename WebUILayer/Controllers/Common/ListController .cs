using BusinessModelEntities.BaseEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;

namespace WebUILayer.Controllers.Common
{
    public class ListController<T> : BaseController where T : BaseEntity, new()
    {
        protected string TempKey = "SearchResults";

        public ListController()
        {
        }

        public void SetTempKey(string key)
        {
            TempKey = key;
        }

        protected void SetTempData(List<T> data, string key = null)
        {
            if (key == null)
                key = TempKey;
            TempData[key] = data;
        }

        protected List<T> GetTempData(ExceptionMessage message, string key = null)
        {
            if (key == null) { key = TempKey; }
            List<T> data = new List<T>();
            if (TempData.ContainsKey(key))
            {
                try
                {
                    data = (List<T>)TempData[key];
                    message.LastMessage = "Located TempData";
                    TempData[key] = data;
                    return data;
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            else
            {
                message.LastMessage = "Unable to located TempData using key:" + key;
                message.LastUserMessage = "It appears your session may have expired or you have reached this page in error.";
            }
            message.Fail();
            return data;
        }

        public T GetRecordFromTempData(object primaryKey, ref ExceptionMessage message)
        {
            if (message == null)
                message = new ExceptionMessage("Enter get record from temp data.");
            List<T> data = GetTempData(message);
            T entity = new T();
            try
            {
                entity = data.Where(a => a.PrimaryKey == primaryKey).SingleOrDefault<T>();
                return entity;
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
                throw ex;
            }
        }

        public void InsertRecordInTempData(T entity, ExceptionMessage message)
        {
            List<T> data = GetTempData(message);
            message.LastMessage = "Enter Insert Records In TempData.";
            try
            {
                if (message.Status)
                {
                    data.Add(entity);
                    data.Sort();
                }
                else
                {
                    message.LastMessage = "Records not inserted.";
                }
                message.LastMessage = "Exits Insert Records In TempData.";
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
                throw ex;
            }
        }

        public void UpdateRecordInTempData(ExceptionMessage message, T item = null)
        {
            List<T> data = GetTempData(message);
            T entity = new T();
            message.LastMessage = "Enter Update Records In TempData.";
            try
            {
                if (message.Status)
                {
                    if (item != null)
                    {
                        entity = data.Where(a => a.PrimaryKey == item.PrimaryKey).SingleOrDefault<T>();
                        entity = item;
                    }
                }
                else
                {
                    message.LastMessage = "Records not updated.";
                }
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
        }

        public void DeleteRecordInTempData(object primaryKey, ref ExceptionMessage message)
        {
            List<T> data = GetTempData(message);
            T entity = new T();
            message.LastMessage = "Enter Delete Records In TempData.";
            try
            {
                if (message.Status)
                {
                    entity = data.Where(a => a.PrimaryKey == primaryKey).SingleOrDefault<T>();
                    data.Remove(entity);
                }
                else
                {
                    message.LastMessage = "Records not deleted.";
                }
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
        }

        public JsonResult UploadAttachments(T form)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdInsightBaseController.DeleteAttachments");
            try
            {

            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return Json("File not uploaded.Contact admin.");
        }

        public JsonResult DeleteAttachments(string Id, string FileName)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdInsightBaseController.DeleteAttachments");
            try
            {


            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return Json(message);
        }

        protected virtual void DeleteFile(T data, string Id, ref ExceptionMessage message)
        {
            message.LastMessage = "DeleteFile was not overridden";
        }

        protected void RebuildKeys(List<T> list)
        {
            if (list != null)
                for (int i = 0; i < list.Count; i++)
                    list[i].MyIndex = i;
        }

        protected void RebuildKeys<M>(List<M> list) where M: TreeNodeEntity
        {
            if (list != null)
                for (int i = 0; i < list.Count; i++)
                    list[i].MyIndex = i;
        }
    }
}