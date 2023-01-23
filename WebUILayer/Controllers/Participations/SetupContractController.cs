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
using WebUILayer.Utilities;

namespace WebUILayer.Controllers.Participations
{
    public class SetupContractHierarchyController : TreePageController<SetupContractHierarchyTreeModel, SetupContractHierarchyEntity>
    {
        private readonly IBLSetupContractHierarchy _BLLogicClass;

        public SetupContractHierarchyController(IBLSetupContractHierarchy blSetupContractHierarchy)
        {
            _BLLogicClass = blSetupContractHierarchy;
        }

        protected override SetupContractHierarchyEntity GetRecordDetail(SetupContractHierarchyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupContractHierarchyEntity> GridSearch(SetupContractHierarchyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupContractHierarchyTreeModel> TreeSearch(SetupContractHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetContractGroupList(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupContractHierarchyTreeModel sourceObj, SetupContractHierarchyTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.ParticipantStkRoleId = sourceObj.ParticipantStkRoleId;
            destinationObj.StmtSequenceNumber = sourceObj.StmtSequenceNumber;
            destinationObj.GroupId = sourceObj.GroupId;
            destinationObj.ContractId = sourceObj.ContractId;
            destinationObj.ParDeptCode = sourceObj.ParDeptCode;
            destinationObj.PayeeId = sourceObj.PayeeId;
        }

    }

    public class SetupContractStmtFrequencyController : PageController<SetupContractStmtFrequencyEntity>
    {
        private readonly IBLSetupContractStmtFrequency _BLLogicClass;

        public SetupContractStmtFrequencyController(IBLSetupContractStmtFrequency blSetupContractStmtFrequency)
        {
            _BLLogicClass = blSetupContractStmtFrequency;
        }

        protected override List<SetupContractStmtFrequencyEntity> GridSearch(SetupContractStmtFrequencyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStmtFrequencyList(searchModel, message);

        }

        protected override SetupContractStmtFrequencyEntity GetRecordDetail(SetupContractStmtFrequencyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override SetupContractStmtFrequencyEntity InternalUpdateExistingDetails(SetupContractStmtFrequencyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class SetupContractStmtProcOrderController : PageController<SetupContractStmtProcOrderEntity>
    {
        private readonly IBLSetupContractStmtProcOrder _BLLogicClass;

        public SetupContractStmtProcOrderController(IBLSetupContractStmtProcOrder blSetupContractStmtProcOrder)
        {
            _BLLogicClass = blSetupContractStmtProcOrder;
        }

        protected override List<SetupContractStmtProcOrderEntity> GridSearch(SetupContractStmtProcOrderEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupContractStmtProcOrderEntity GetRecordDetail(SetupContractStmtProcOrderEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpPost("[action]")]
        public JsonResult StmtProcOrderResequence([FromBody]SetupContractStmtProcOrderEntity resequenceEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.Resequence(resequenceEntity, message);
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
        public MainViewModel<SetupContractStmtProcOrderEntity> StmtProcOrderUnassignList(SetupContractStmtProcOrderEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("Enter StmtProcOrderUnassignList");
            List<SetupContractStmtProcOrderEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetUnassignList(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get StmtProcOrderUnassignList Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<SetupContractStmtProcOrderEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateAssignUnassignList([FromBody]SetupContractStmtProcOrderEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter UpdateAssignUnassignList");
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

    public class SetupContractTerrHierarchyController : TreePageController<TerritoryHierarchyTreeModel, TerritoryHierarchyEntity>
    {
        private readonly IBLSetupContractTerrHier _BLLogicClass;
        public SetupContractTerrHierarchyController(IBLSetupContractTerrHier blTerritoryHierarchy)
        {
            _BLLogicClass = blTerritoryHierarchy;
        }

        protected override TerritoryHierarchyEntity GetRecordDetail(TerritoryHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(TerritoryHierarchyEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override TerritoryHierarchyEntity InternalUpdateExistingDetails(TerritoryHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(TerritoryHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        protected override List<TerritoryHierarchyEntity> GridSearch(TerritoryHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<TerritoryHierarchyEntity> objData = new List<TerritoryHierarchyEntity>();
            if (searchModel.Mode == "Identify New")
                objData = _BLLogicClass.GetRecordListIdentifyNew(new TerritoryHierarchyTreeModel { ContractId = searchModel.ContractId.GetValueOrDefault(), RootTerritoryCode = searchModel.RootTerritoryCode }, message);
            else 
            {
                var objTempData = _BLLogicClass.GetRecordList(new TerritoryHierarchyTreeModel { ContractId = searchModel.ContractId.GetValueOrDefault(), RootTerritoryCode = searchModel.RootTerritoryCode }, message);
                objTempData.ForEach(d =>
                {
                    objData.Add(new TerritoryHierarchyEntity
                    {
                        NodeId = d.NodeId,
                        NodeId1 = d.NodeId1,
                        NodeParentId = d.NodeParentId,
                        NodeParentId1 = d.NodeParentId1,
                        LevelNo = d.NodeLevelNumber,
                        nodeDescription = d.NodeDescription,
                        RootTerritory = d.RootTerritory,
                        RootTerritoryCode = d.RootTerritoryCode,
                        TerritoryCode = d.TerritoryCode,
                        TerritoryTypeCode = d.TerritoryTypeCode,
                    });
                });
            }            
            return objData;
        }
        protected override List<TerritoryHierarchyTreeModel> TreeSearch(TerritoryHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<TerritoryHierarchyTreeModel> objData = _BLLogicClass.GetRecordList(searchModel, message);
            return objData;
        }
        protected override void CopyNodeAttribute(TerritoryHierarchyTreeModel sourceObj, TerritoryHierarchyTreeModel destinationObj)
        {
            destinationObj.RootTerritory = sourceObj.RootTerritory;
            destinationObj.RootTerritoryCode = sourceObj.RootTerritoryCode;
            destinationObj.TerritoryCode = sourceObj.TerritoryTypeCode;
            destinationObj.TerritoryTypeCode = sourceObj.TerritoryTypeCode;
            destinationObj.LanguageCode = sourceObj.LanguageCode;
        }

        [HttpPost("[action]")]
        public JsonResult MoveTo([FromBody]List<TerritoryHierarchyEntity> moveToEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.MoveTo(moveToEntity, message);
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
        public JsonResult IdentifyNew([FromBody]TerritoryHierarchyEntity identifyNewEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.IdentifyNewUpdate(identifyNewEntity, message);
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
        public JsonResult MassMove([FromBody]TerritoryHierarchyEntity massMoveEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.MassMoveUpdate(massMoveEntity, message);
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
    }

    public class SetupContractHistoryController : PageController<SetupContractHistoryEntity>
    {
        private readonly IBLSetupContractHistory _BLLogicClass;

        public SetupContractHistoryController(IBLSetupContractHistory blSetupContractHistory)
        {
            _BLLogicClass = blSetupContractHistory;
        }

        protected override List<SetupContractHistoryEntity> GridSearch(SetupContractHistoryEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupContractHistoryEntity GetRecordDetail(SetupContractHistoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpGet("[action]")]
        public MainViewModel<SetupContractHistoryReportEntity> GetReport(SetupContractHistoryReportEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<SetupContractHistoryReportEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetReport(searchModel, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SetupContractHistoryReportEntity>(result, message);
        }
    }

    public class SetupContractStmtCopyController : PageController<SetupContractStmtCopyEntity>
    {
        private readonly IBLSetupContractStmtCopy _BLLogicClass;

        public SetupContractStmtCopyController(IBLSetupContractStmtCopy blSetupContractStmtCopy)
        {
            _BLLogicClass = blSetupContractStmtCopy;
        }

        protected override SetupContractStmtCopyEntity GetRecordDetail(SetupContractStmtCopyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupContractStmtCopyEntity> GridSearch(SetupContractStmtCopyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupContractStmtCopyEntity InternalUpdateExistingDetails(SetupContractStmtCopyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

    }

    public class SetupContractCommentsController : PageController<SetupContractCommentsEntity>
    {
        private readonly IBLSetupContractComments _BLLogicClass;

        public SetupContractCommentsController(IBLSetupContractComments blSetupContractComments)
        {
            _BLLogicClass = blSetupContractComments;
        }

        protected override List<SetupContractCommentsEntity> GridSearch(SetupContractCommentsEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpGet("[action]")]
        public MainViewModel<SetupContractCommentsEntity> GetCommentsLogList(SetupContractCommentsEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("Enter GetCommentsLogList");
            List<SetupContractCommentsEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetRecordList(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Coments Log list failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<SetupContractCommentsEntity>(result, message);
        }

        protected override SetupContractCommentsEntity GetRecordDetail(SetupContractCommentsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override SetupContractCommentsEntity InternalUpdateExistingDetails(SetupContractCommentsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupContractCommentsEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }

    public class SetupContractController : PageController<SetupContractEntity>
    {
        private readonly IBLSetupContract _BLLogicClass;

        public SetupContractController(IBLSetupContract blSetupContract, IBLSetupContractGroup blLSetupContractGroup)
        {
            _BLLogicClass = blSetupContract;
        }

        protected override SetupContractEntity GetRecordDetail(SetupContractEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SetupContractEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupContractEntity InternalUpdateExistingDetails(SetupContractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalDeleteDetailsById(SetupContractEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        protected override List<SetupContractEntity> GridSearch(SetupContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class SetupContractGroupController : PageController<SetupContractEntity>
    {
        private readonly IBLSetupContractGroup _BLSetupContractGroup;

        public SetupContractGroupController(IBLSetupContract blSetupContract, IBLSetupContractGroup blLSetupContractGroup)
        {
            _BLSetupContractGroup = blLSetupContractGroup;
        }

        [HttpGet("[action]")]
        public ContractRouteStatus GetContractRouteStatus(ContractRouteStatus contractRouteStatus)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            ContractRouteStatus result = null;
            if (SessionNotValid())
                SessionExpired(message);

            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLSetupContractGroup.GetContractRouteStatus(contractRouteStatus, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return result;
        }

        protected override SetupContractEntity GetRecordDetail(SetupContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupContractEntity> GridSearch(SetupContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class SetupContractCopyContractController : PageController<SetupContractCopyContractEntity>
    {
        private readonly IBLSetupContractCopyContract _BLLogicClass;
        public SetupContractCopyContractController(IBLSetupContractCopyContract BLSetupContractCopyContract)
        {
            _BLLogicClass = BLSetupContractCopyContract;
        }

        protected override SetupContractCopyContractEntity GetRecordDetail(SetupContractCopyContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupContractCopyContractEntity> GridSearch(SetupContractCopyContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupContractCopyContractEntity InternalUpdateExistingDetails(SetupContractCopyContractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Copy(updatedEntity, message);
            return updatedEntity;
        }

        [HttpGet("[action]")]
        public JsonResult GetCopyContractSuccessStatus(SetupContractCopyContractEntity copyContractEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.ValidateCopyContract(copyContractEntity, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }
    }

    public class SetupContractSnapshotController : PageController<SetupContractSnapshotEntity>
    {
        private readonly IBLSetupContractSnapshot _BLLogicClass;

        public SetupContractSnapshotController(IBLSetupContractSnapshot blSetupContractSnapshot)
        {
            _BLLogicClass = blSetupContractSnapshot;
        }

        protected override List<SetupContractSnapshotEntity> GridSearch(SetupContractSnapshotEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupContractSnapshotEntity GetRecordDetail(SetupContractSnapshotEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class SetupContractAbstractController : PageController<AbstractEntity>
    {
        private readonly IBLSetupContractAbstract _BLLogicClass;
        private readonly IConfig _config;

        public SetupContractAbstractController(IBLSetupContractAbstract blSetupContractAbstract, IConfig config)
        {
            _BLLogicClass = blSetupContractAbstract;
            _config = config;
        }

        protected override List<AbstractEntity> GridSearch(AbstractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override AbstractEntity GetRecordDetail(AbstractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(AbstractEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(searchModel, message);
            SaveFile(searchModel.FileContent, searchModel.FileName, _config.PARAbstractPdfPath);
        }
        protected override AbstractEntity InternalUpdateExistingDetails(AbstractEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            SaveFile(searchModel.FileContent, searchModel.FileName, _config.PARAbstractPdfPath);
            return _BLLogicClass.Update(searchModel, message);
        }
    }
}