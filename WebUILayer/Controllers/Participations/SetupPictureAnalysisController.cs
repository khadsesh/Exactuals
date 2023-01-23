using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    #region Setup Picture Analysis Headings
    public class SetupPictureAnalysisHeadingsController : TreePageController<SetupPictureAnalysisHeadingsTreeModel, SetupPictureAnalysisHeadingsEntity>
    {
        private readonly IBLSetupPictureAnalysisHeadings _BLLogicClass;

        public SetupPictureAnalysisHeadingsController(IBLSetupPictureAnalysisHeadings bLSetupPictureAnalysisHeadings)
        {
            _BLLogicClass = bLSetupPictureAnalysisHeadings;
        }

        protected override List<SetupPictureAnalysisHeadingsEntity> GridSearch(SetupPictureAnalysisHeadingsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetAssignUnassignList(searchContext, message);
        }

        protected override List<SetupPictureAnalysisHeadingsTreeModel> TreeSearch(SetupPictureAnalysisHeadingsTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupPictureAnalysisHeadingsTreeModel sourceObj, SetupPictureAnalysisHeadingsTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.Column1Id = sourceObj.Column1Id;
            destinationObj.Column2Id = sourceObj.Column2Id;
            destinationObj.Column3Id = sourceObj.Column3Id;
        }

        protected override SetupPictureAnalysisHeadingsEntity GetRecordDetail(SetupPictureAnalysisHeadingsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupPictureAnalysisHeadingsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(SearchContext, message);
        }

        protected override SetupPictureAnalysisHeadingsEntity InternalUpdateExistingDetails(SetupPictureAnalysisHeadingsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(SetupPictureAnalysisHeadingsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateAssignUnassignList([FromBody]SetupPictureAnalysisHeadingsEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateAssignUnassignList(formData, message);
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
    #endregion

    #region Setup Picture Analysis Profitability Analysis
    public class SetupPictureAnalysisProfAnalysisController : PageController<SetupPictureAnalysisProfAnalysisEntity>
    {
        private readonly IBLSetupPictureAnalysisProfAnalysis _BLLogicClass;

        public SetupPictureAnalysisProfAnalysisController(IBLSetupPictureAnalysisProfAnalysis blSetupPictureAnalysisProfAnalysis)
        {
            _BLLogicClass = blSetupPictureAnalysisProfAnalysis;
        }

        protected override List<SetupPictureAnalysisProfAnalysisEntity> GridSearch(SetupPictureAnalysisProfAnalysisEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupPictureAnalysisProfAnalysisEntity GetRecordDetail(SetupPictureAnalysisProfAnalysisEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SetupPictureAnalysisProfAnalysisEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupPictureAnalysisProfAnalysisEntity InternalUpdateExistingDetails(SetupPictureAnalysisProfAnalysisEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupPictureAnalysisProfAnalysisEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpPost("[action]")]
        public JsonResult Resequence([FromBody]SetupPictureAnalysisProfAnalysisEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.Resequence(updatedEntity, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = BusinessLayer.Common.BusinessUtilities.msgRecordUpdatedSuccessfully;
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateAssignUnassignList([FromBody]SetupPictureAnalysisProfAnalysisEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateAssignUnassignList(formData, message);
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
    #endregion

    #region Setup Picture Analysis Schedule
    public class SetupPictureAnalysisScheduleController : PageController<SetupPictureAnalysisEntity>
    {
        private readonly IBLSetupPictureAnalysis _BLLogicClass;

        public SetupPictureAnalysisScheduleController(IBLSetupPictureAnalysis blSetupPictureAnalysis)
        {
            _BLLogicClass = blSetupPictureAnalysis;
        }

        protected override List<SetupPictureAnalysisEntity> GridSearch(SetupPictureAnalysisEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupPictureAnalysisEntity GetRecordDetail(SetupPictureAnalysisEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupPictureAnalysisEntity InternalUpdateExistingDetails(SetupPictureAnalysisEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupPictureAnalysisEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupPictureAnalysisEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }

        [HttpPost("[action]")]
        public JsonResult AssignUnassign([FromBody]SetupPictureAnalysisEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AssignUnassign(formData, message);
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

        [HttpGet("[action]")]
        public MainViewModel<SetupPictureAnalysisSchedulePreviewEntity> Preview(SetupPictureAnalysisSchedulePreviewEntity searchModel)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<SetupPictureAnalysisSchedulePreviewEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.Preview(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get SetupPictureAnalysisSchedulePreview Preview Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<SetupPictureAnalysisSchedulePreviewEntity>(result, message);
        }
    }
    #endregion
}
