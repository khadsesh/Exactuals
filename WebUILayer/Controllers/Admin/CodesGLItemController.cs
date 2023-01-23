using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class CodesGLItemController : PageController<CodesGLItemDetail>
    {
        private readonly IBLCodesGLItem _BLLogicClass;

        public CodesGLItemController(IBLCodesGLItem blCodesGLItem)
        {
            _BLLogicClass = blCodesGLItem;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<CodesGLItemDetail> GridSearch(CodesGLItemDetail SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<CodesGLItemDetail> objData = _BLLogicClass.GetGLItemTreeDetail(SearchContext, message);
            List<CodesGLItemDetail> objOutData = new List<CodesGLItemDetail>();
            if (objData.Count > 0)
            {
                List<CodesGLItemTreeview> objTreeviewData = new List<CodesGLItemTreeview>();
                int depth = objData.Max(o => o.Level);
                UpdateNodeParentPath(objData);
                foreach (CodesGLItemDetail p in objData.Where(o => o.Level == 0))
                {
                    CodesGLItemTreeview parentGLItem = new CodesGLItemTreeview();
                    parentGLItem.ChildKey = p.ParentKey.Trim();
                    parentGLItem.ParentKey = p.ParentKey.Trim();
                    parentGLItem.ItemDescription = p.ItemDescription;
                    parentGLItem.TypeIndex = p.TypeIndex;
                    parentGLItem.GLIND = p.GLIND;
                    parentGLItem.Level = p.Level;
                    parentGLItem.NodeFullPath = p.NodeFullPath;
                    parentGLItem.MyIndex = p.MyIndex;
                    parentGLItem.Key1 = p.Key1;

                    GetChildGLItems(1, parentGLItem, objData, depth);

                    objTreeviewData.Add(parentGLItem);
                }
                objOutData.Add(new CodesGLItemDetail { TreeViewData = objTreeviewData });
            }
            return objOutData;
        }

        private void UpdateNodeParentPath(List<CodesGLItemDetail> objMasterData)
        {
            foreach (CodesGLItemDetail p in objMasterData)
            {
                GetNodeFullPath(p, objMasterData);
            }
        }

        private void GetNodeFullPath(CodesGLItemDetail p, List<CodesGLItemDetail> objMasterData)
        {
            string nodeId = p.ChildKey;
            int i = objMasterData.Count - 1;
            for (; i >= 0; i--)
            {
                if (objMasterData[i].ChildKey == nodeId)
                {
                    p.NodeFullPath.Add(objMasterData[i].ChildKey.Trim());
                    nodeId = objMasterData[i].ParentKey;
                }
            }
            p.NodeFullPath.Reverse();

        }

        private List<CodesGLItemTreeview> GetChildGLItems(int level, CodesGLItemTreeview parent, List<CodesGLItemDetail> objMasterData, int depth)
        {
            List<CodesGLItemTreeview> objdata = new List<CodesGLItemTreeview>();
            List<CodesGLItemDetail> childrens = objMasterData.Where(o => o.ParentKey.Trim() == parent.ChildKey.Trim() && o.Level == level).ToList();
            if (childrens != null && childrens.Count > 0)
            {
                foreach (CodesGLItemDetail child in childrens)
                {
                    CodesGLItemTreeview GLItemTree = new CodesGLItemTreeview();
                    GLItemTree.ChildKey = child.ChildKey.Trim();
                    GLItemTree.ParentKey = child.ParentKey.Trim();
                    GLItemTree.ItemDescription = child.ChildKey.Trim() + " - " + child.ItemDescription;
                    GLItemTree.TypeIndex = child.TypeIndex;
                    GLItemTree.GLIND = child.GLIND;
                    GLItemTree.Level = child.Level;
                    GLItemTree.NodeFullPath = child.NodeFullPath;
                    GLItemTree.MyIndex = child.MyIndex;
                    GLItemTree.Key1 = child.Key1;

                    if (level < depth)
                        GetChildGLItems(level + 1, GLItemTree, objMasterData, depth);

                    parent.ChildItem.Add(GLItemTree);
                }
            }
            else if (level < depth)
            {
                GetChildGLItems(level + 1, parent, objMasterData, depth);
            }
            return objdata;
        }


        protected override CodesGLItemDetail GetRecordDetail(CodesGLItemDetail SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetGLItemDetail(SearchContext, message)[0];
        }

        protected override void InternalUpdateNewDetails(CodesGLItemDetail newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddCodesGLItem(newEntity, message);
        }
        protected override CodesGLItemDetail InternalUpdateExistingDetails(CodesGLItemDetail updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateCodesGLItem(updatedEntity, message);
            return updatedEntity;
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesGLItemDetail> GetGLItemToAssign(CodesGLItemDetail searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterGLItemController.LoadGLItemAssign");
            List<CodesGLItemDetail> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.SearchGLItemAssign(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GL Item Code assign/remove Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<CodesGLItemDetail>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesGLItemDetail> GetItemCodeGLActivitityDateList(CodesGLItemDetail searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterGLItemController.GetItemCodeGLActivitityDateList");
            List<CodesGLItemDetail> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetItemCodeGLActivitityDateList(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GL Item Code Activity Date Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<CodesGLItemDetail>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateItemCodeGLActivitityDateList([FromBody]CodesGLItemDetail formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.InsertUpdateDetails");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateItemCodeGLActivitityDateList(formData, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateItemCodeGLMoveToList([FromBody]CodesGLItemDetail formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.InsertUpdateDetails");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateItemCodeGLMoveToList(formData, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        protected override void InternalDeleteDetailsById(CodesGLItemDetail deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteCodesGLItemThroughEntity(deleteEntity, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<CodesGLItemDetail> GetGLItemToUnAssign([FromBody]CodesGLItemDetail formdata)
        {

            ExceptionMessage message = new ExceptionMessage("EnterGLItemController.LoadGLItemUnAssign");
            List<CodesGLItemDetail> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.SearchGLItemUnAssign(formdata, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GL Item Code assign/remove Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<CodesGLItemDetail>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateItemCodeGLAssignUnAssignList([FromBody]CodesGLItemDetail formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.InsertUpdateDetails");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateItemCodeGLAssignUnAssignList(formData, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }
    }
}
