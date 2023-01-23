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
    #region Setup Stmt Main
    public class SetupStmtController : PageController<SetupStmtEntity>
    {
        private readonly IBLSetupStmt _BLLogicClass;

        public SetupStmtController(IBLSetupStmt blSetupStmt)
        {
            _BLLogicClass = blSetupStmt;
        }

        protected override SetupStmtEntity GetRecordDetail(SetupStmtEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<SetupStmtEntity> GridSearch(SetupStmtEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(SetupStmtEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupStmtEntity InternalUpdateExistingDetails(SetupStmtEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupStmtEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateStmtDocumentPeriod([FromBody]SetupDocumentSelectionEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateStmtDocumentPeriod(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public SetupDocumentSelectionEntity GetDocumentSelectionOverridden(SetupDocumentSelectionEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            SetupDocumentSelectionEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetDocumentSelectionOverridden(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Get  Document Selection Overridden Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return result;
        }
    }

    public class SetupStmtHierarchyController : TreePageController<SetupStmtHierarchyTreeModel, SetupStmtHierarchyEntity>
    {
        private readonly IBLSetupStmtHierarchy _BLLogicClass;

        public SetupStmtHierarchyController(IBLSetupStmtHierarchy bLSetupStmtHierarchy)
        {
            _BLLogicClass = bLSetupStmtHierarchy;
        }

        protected override SetupStmtHierarchyEntity GetRecordDetail(SetupStmtHierarchyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupStmtHierarchyEntity> GridSearch(SetupStmtHierarchyEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupStmtHierarchyTreeModel> TreeSearch(SetupStmtHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupStmtHierarchyTreeModel sourceObj, SetupStmtHierarchyTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.StatementId = sourceObj.StatementId;
            destinationObj.StmtSequenceNumber = sourceObj.StmtSequenceNumber;
        }
    }
    #endregion   

    #region Stmt Item hierarchy
    public class SetupStmtItemHierarchyController : PageController<SetupStmtItemHierarchyEntity>
    {
        private readonly IBLSetupStmtItemHierarchy _BLLogicClass;

        public SetupStmtItemHierarchyController(IBLSetupStmtItemHierarchy blSetupStmtItemHierarchy)
        {
            _BLLogicClass = blSetupStmtItemHierarchy;
        }

        protected override SetupStmtItemHierarchyEntity GetRecordDetail(SetupStmtItemHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<SetupStmtItemHierarchyEntity> GridSearch(SetupStmtItemHierarchyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(SetupStmtItemHierarchyEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupStmtItemHierarchyEntity InternalUpdateExistingDetails(SetupStmtItemHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupStmtItemHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    public class SetupStmtItemHierarchyTreeController : TreePageController<SetupStmtItemHierarchyTreeModel, SetupStmtItemHierarchyDetailEntity>
    {
        private readonly IBLSetupStmtItemHierarchyDetail _BLLogicClass;

        public SetupStmtItemHierarchyTreeController(IBLSetupStmtItemHierarchyDetail bLSetupItemHierarchy)
        {
            _BLLogicClass = bLSetupItemHierarchy;
        }

        protected override SetupStmtItemHierarchyDetailEntity GetRecordDetail(SetupStmtItemHierarchyDetailEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupStmtItemHierarchyDetailEntity> GridSearch(SetupStmtItemHierarchyDetailEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupStmtItemHierarchyTreeModel> TreeSearch(SetupStmtItemHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupStmtItemHierarchyTreeModel sourceObj, SetupStmtItemHierarchyTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.StatementId = sourceObj.StatementId;
            destinationObj.ItemCode = sourceObj.ItemCode;
            destinationObj.DBFlag = sourceObj.DBFlag;
            destinationObj.MinMaxId = sourceObj.MinMaxId;
            destinationObj.RecoupStatementId = sourceObj.RecoupStatementId;
            destinationObj.RecoupItemCd = sourceObj.RecoupItemCd;
            destinationObj.RecoupSequemceNumber = sourceObj.RecoupSequemceNumber;
            destinationObj.VersionId = sourceObj.VersionId;
            destinationObj.Indicator = sourceObj.Indicator;
        }
    }

    public class SetupStmtItemHierRoyaltyRateController : PageController<ItemHierRoyaltyRateEntity>
    {
        private readonly IBLSetupStmtItemHierarchyRoyaltyRate _BLLogicClass;

        public SetupStmtItemHierRoyaltyRateController(IBLSetupStmtItemHierarchyRoyaltyRate blSetupStmtItemHierarchyRoyaltyRate)
        {
            _BLLogicClass = blSetupStmtItemHierarchyRoyaltyRate;
        }

        protected override ItemHierRoyaltyRateEntity GetRecordDetail(ItemHierRoyaltyRateEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<ItemHierRoyaltyRateEntity> GridSearch(ItemHierRoyaltyRateEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(ItemHierRoyaltyRateEntity newEntity, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ItemHierRoyaltyRateEntity InternalUpdateExistingDetails(ItemHierRoyaltyRateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(ItemHierRoyaltyRateEntity deleteEntity, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class SetupStmtItemHierAdjustmentHistoryController : PageController<ItemHierAdjustmentHistoryEntity>
    {
        private readonly IBLSetupStmtItemHierAdjustmentHistory _BLLogicClass;

        public SetupStmtItemHierAdjustmentHistoryController(IBLSetupStmtItemHierAdjustmentHistory blSetupStmtItemHierAdjustmentHistory)
        {
            _BLLogicClass = blSetupStmtItemHierAdjustmentHistory;
        }

        protected override ItemHierAdjustmentHistoryEntity GetRecordDetail(ItemHierAdjustmentHistoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<ItemHierAdjustmentHistoryEntity> GridSearch(ItemHierAdjustmentHistoryEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override ItemHierAdjustmentHistoryEntity InternalUpdateExistingDetails(ItemHierAdjustmentHistoryEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<ItemHierAdjustmentCopyToEntity> GetCopyToList(ItemHierAdjustmentCopyToEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<ItemHierAdjustmentCopyToEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetCopyToList(searchModel, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<ItemHierAdjustmentCopyToEntity>(result, message);
        }
    }
    #endregion

    #region Stmt Format
    public class FormatController : PageController<FormatEntity>
    {
        private readonly IBLFormat _BLLogicClass;

        public FormatController(IBLFormat bLFormat)
        {
            _BLLogicClass = bLFormat;
        }

        protected override FormatEntity GetRecordDetail(FormatEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override List<FormatEntity> GridSearch(FormatEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(FormatEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override FormatEntity InternalUpdateExistingDetails(FormatEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalDeleteDetailsById(FormatEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public class SetupStmtSchdAHierarchyController : TreePageController<SetupStmtScheduleAHierarchyTreeModel, SetupStmtScheduleAHierarchyEntity>
    {
        private readonly IBLSetupStmtSchdAHierarchy _BLLogicClass;

        public SetupStmtSchdAHierarchyController(IBLSetupStmtSchdAHierarchy bLSetupStmtSchdAHierarchy)
        {
            _BLLogicClass = bLSetupStmtSchdAHierarchy;
        }

        protected override List<SetupStmtScheduleAHierarchyEntity> GridSearch(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupStmtScheduleAHierarchyTreeModel> TreeSearch(SetupStmtScheduleAHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override SetupStmtScheduleAHierarchyEntity GetRecordDetail(SetupStmtScheduleAHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupStmtScheduleAHierarchyEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(SearchContext, message);
        }

        protected override SetupStmtScheduleAHierarchyEntity InternalUpdateExistingDetails(SetupStmtScheduleAHierarchyEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(SetupStmtScheduleAHierarchyEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class SetupStmtSchdAHierarchyColumnOrderController : PageController<ScheduleAHierarchyColumnOrderEntity>
    {
        private readonly IBLSetupStmtSchdAHierarchyColumnOrder _BLLogicClass;

        public SetupStmtSchdAHierarchyColumnOrderController(IBLSetupStmtSchdAHierarchyColumnOrder blSchdAHierarchyColumnOrder)
        {
            _BLLogicClass = blSchdAHierarchyColumnOrder;
        }

        protected override List<ScheduleAHierarchyColumnOrderEntity> GridSearch(ScheduleAHierarchyColumnOrderEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ScheduleAHierarchyColumnOrderEntity GetRecordDetail(ScheduleAHierarchyColumnOrderEntity SearchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(ScheduleAHierarchyColumnOrderEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Resequence(SearchContext, message);
        }
    }

    public class SetupStmtSchdAHierarchyRowOrderController : PageController<ScheduleAHierarchyRowOrderEntity>
    {
        private readonly IBLSetupStmtSchdAHierarchyRowOrder _BLLogicClass;
        private readonly IBLSetupStmtSchdAHierarchyColumnOrder _BLLogicClassReseq;

        public SetupStmtSchdAHierarchyRowOrderController(IBLSetupStmtSchdAHierarchyRowOrder bLSchdAHierarchyRowOrder, IBLSetupStmtSchdAHierarchyColumnOrder bLSchdAHierarchyReseq)
        {
            _BLLogicClass = bLSchdAHierarchyRowOrder;
            _BLLogicClassReseq = bLSchdAHierarchyReseq;
        }

        protected override List<ScheduleAHierarchyRowOrderEntity> GridSearch(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ScheduleAHierarchyRowOrderEntity GetRecordDetail(ScheduleAHierarchyRowOrderEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(ScheduleAHierarchyRowOrderEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(SearchContext, message);
        }

        protected override ScheduleAHierarchyRowOrderEntity InternalUpdateExistingDetails(ScheduleAHierarchyRowOrderEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(ScheduleAHierarchyRowOrderEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }
    #endregion

    #region Stmt Item Format Excludes
    public class FormatExcludesController : PageController<ExcludesEntity>
    {
        private readonly IBLSetupStmtFormatExcludes _BLLogicClass;

        public FormatExcludesController(IBLSetupStmtFormatExcludes bLFormat)
        {
            _BLLogicClass = bLFormat;
        }

        protected override ExcludesEntity GetRecordDetail(ExcludesEntity SearchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<ExcludesEntity> GridSearch(ExcludesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
    }
    #endregion

    #region Setup Stmt 3rd Party Participations
    public class ThirdPartyParticipationsController : PageController<SetupStmtThirdPartyParticipationEntity>
    {
        private readonly IBLSetupStmtThirdPartyParticipation _BLLogicClass;

        public ThirdPartyParticipationsController(IBLSetupStmtThirdPartyParticipation BLSetupStmtThirdPartyParticipation)
        {
            _BLLogicClass = BLSetupStmtThirdPartyParticipation;
        }

        protected override SetupStmtThirdPartyParticipationEntity GetRecordDetail(SetupStmtThirdPartyParticipationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override List<SetupStmtThirdPartyParticipationEntity> GridSearch(SetupStmtThirdPartyParticipationEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupStmtThirdPartyParticipationEntity InternalUpdateExistingDetails(SetupStmtThirdPartyParticipationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Setup Stmt Conversion
    public class StmtConversionController : PageController<StmtConversionEntity>
    {
        private readonly IBLStmtConversion _BLLogicClass;

        public StmtConversionController(IBLStmtConversion BLStmtConversion)
        {
            _BLLogicClass = BLStmtConversion;
        }

        protected override List<StmtConversionEntity> GridSearch(StmtConversionEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtConversionEntity GetRecordDetail(StmtConversionEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override StmtConversionEntity InternalUpdateExistingDetails(StmtConversionEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Setup Stmt Conversion Source Update
    public class SetupStmtConversionSourceUpdateController : PageController<SetupStmtConversionSourceUpdateEntity>
    {
        private readonly IBLSetupStmtConversionSourceUpdate _BLLogicClass;

        public SetupStmtConversionSourceUpdateController(IBLSetupStmtConversionSourceUpdate BLSetupStmtConversion)
        {
            _BLLogicClass = BLSetupStmtConversion;
        }

        protected override SetupStmtConversionSourceUpdateEntity GetRecordDetail(SetupStmtConversionSourceUpdateEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override List<SetupStmtConversionSourceUpdateEntity> GridSearch(SetupStmtConversionSourceUpdateEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupStmtConversionSourceUpdateEntity InternalUpdateExistingDetails(SetupStmtConversionSourceUpdateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupStmtConversionSourceUpdateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupStmtConversionSourceUpdateEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion
}
