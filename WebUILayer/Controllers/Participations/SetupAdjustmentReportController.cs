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
    public class SetupAdjustmentReportController : TreePageController<SetupAdjustmentReportTreeModel, SetupAdjustmentViewHvarEntity>
    {
        private readonly IBLSetupAdjustmentReport _BLLogicClass;

        public SetupAdjustmentReportController(IBLSetupAdjustmentReport bLSetupAdjustmentReport)
        {
            _BLLogicClass = bLSetupAdjustmentReport;
        }

        protected override SetupAdjustmentViewHvarEntity GetRecordDetail(SetupAdjustmentViewHvarEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupAdjustmentViewHvarEntity InternalUpdateExistingDetails(SetupAdjustmentViewHvarEntity updatedEntity, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupAdjustmentReportTreeModel> TreeSearch(SetupAdjustmentReportTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStmtViewHierarchy(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupAdjustmentReportTreeModel sourceObj, SetupAdjustmentReportTreeModel destinationObj)
        {
            destinationObj.FlagDescription = sourceObj.FlagDescription;
            destinationObj.DateType = sourceObj.DateType;
            destinationObj.NodeData = sourceObj.NodeData;
            destinationObj.No_column_name1 = sourceObj.No_column_name1;
            destinationObj.ContractId = sourceObj.ContractId;
            destinationObj.No_column_name2 = sourceObj.No_column_name2;
            destinationObj.No_column_name3 = sourceObj.No_column_name3;
            destinationObj.DayId = sourceObj.DayId;
            destinationObj.No_column_name4 = sourceObj.No_column_name4;
            destinationObj.NewFileFormat = sourceObj.NewFileFormat;
        }

        protected override List<SetupAdjustmentViewHvarEntity> GridSearch(SetupAdjustmentViewHvarEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetViewHvar(searchModel, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateStmtAdjutmentReport([FromBody]SetupAdjustmentStmtEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateStmtAdjutmentReport(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SetupAdjustmentReportEntity> GetStmtViewHvar(SetupAdjustmentReportEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<SetupAdjustmentReportEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetStmtViewHvar(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Get Stmt ViewHvar Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<SetupAdjustmentReportEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SetupAdjustmentReportEntity> GetAdjustmentReport(SetupAdjustmentReportEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<SetupAdjustmentReportEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetAdjustmentReport(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Get Adjustment Report Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<SetupAdjustmentReportEntity>(result, message);
        }
        [HttpPost("[action]")]
        public JsonResult RecreateExcelDocumentUpdate([FromBody]SetupAdjustmentReportBase updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.DocumentUpdate(updatedEntity, message);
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

        [HttpGet("[action]")]
        public MainViewModel<SetupAdjustmentReportBase> RecreateExcelStmtUpdate(SetupAdjustmentReportBase searchModel)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            SetupAdjustmentReportBase result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.StmtUpdate(searchModel, message);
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
            return new MainViewModel<SetupAdjustmentReportBase>(result, message);
        }
    }

    public class AdjustmentReportCoverLetterController : GridController<AdjustmentReportCoverLetterEntity, AdjustmentReportCoverLetterGridModel>
    {
        private readonly IBLAdjustmentReportCoverLetter _BLLogicClass;

        public AdjustmentReportCoverLetterController(IBLAdjustmentReportCoverLetter blAdjustmentReportCoverLetter)
        {
            _BLLogicClass = blAdjustmentReportCoverLetter;
        }

        protected override List<AdjustmentReportCoverLetterGridModel> GridSearch(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override AdjustmentReportCoverLetterEntity InternalUpdateExistingDetails(AdjustmentReportCoverLetterEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class AdjustmentReportCoverLetterListClauseController : GridController<AdjustmentReportCoverLetterEntity, AdjustmentReportListClauseGridModel>
    {
        private readonly IBLAdjustmentReportCoverLetterListClause _BLLogicClass;

        public AdjustmentReportCoverLetterListClauseController(IBLAdjustmentReportCoverLetterListClause blAdjustmentReportCoverLetterListClause)
        {
            _BLLogicClass = blAdjustmentReportCoverLetterListClause;
        }

        protected override List<AdjustmentReportListClauseGridModel> GridSearch(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(AdjustmentReportCoverLetterEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override AdjustmentReportCoverLetterEntity InternalUpdateExistingDetails(AdjustmentReportCoverLetterEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(AdjustmentReportCoverLetterEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}
