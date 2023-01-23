using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class SetupTempFeeTemplateController : PageController<SetupTempFeeTemplateEntity>
    {
        private readonly IBLSetupTempFeeTemplate _BLLogicClass;

        public SetupTempFeeTemplateController(IBLSetupTempFeeTemplate blSetupTempFeeTemp)
        {
            _BLLogicClass = blSetupTempFeeTemp;
        }

        protected override List<SetupTempFeeTemplateEntity> GridSearch(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTempFeeTemplateEntity GetRecordDetail(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupTempFeeTemplateEntity InternalUpdateExistingDetails(SetupTempFeeTemplateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupTempFeeTemplateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupTempFeeTemplateEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class SetupTempTerrTemplateController : PageController<SetupTempTerrTemplateEntity>
    {
        private readonly IBLSetupTempTerrTemplate _BLLogicClass;

        public SetupTempTerrTemplateController(IBLSetupTempTerrTemplate blSetupTempTerrTemp)
        {
            _BLLogicClass = blSetupTempTerrTemp;
        }

        protected override List<SetupTempTerrTemplateEntity> GridSearch(SetupTempTerrTemplateEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTempTerrTemplateEntity GetRecordDetail(SetupTempTerrTemplateEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SetupTempTerrTemplateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupTempTerrTemplateEntity InternalUpdateExistingDetails(SetupTempTerrTemplateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupTempTerrTemplateEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class SetupTempTerrTemplateTerritoryController : TreePageController<TerritoryHierarchyTreeModel, TerritoryHierarchyEntity>
    {
        private readonly IBLSetupTempTerrTemplateTerritory _BLLogicClass;
        public SetupTempTerrTemplateTerritoryController(IBLSetupTempTerrTemplateTerritory blSetupTempTerrTemplateTerritory)
        {
            _BLLogicClass = blSetupTempTerrTemplateTerritory;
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
                objData = _BLLogicClass.GetRecordListIdentifyNew(new TerritoryHierarchyTreeModel { TerrTemplateId = searchModel.TerrTemplateId.GetValueOrDefault(), RootTerritoryCode = searchModel.RootTerritoryCode }, message);
            else
            {
                var objTempData = _BLLogicClass.GetRecordList(new TerritoryHierarchyTreeModel { TerrTemplateId = searchModel.TerrTemplateId.GetValueOrDefault(), RootTerritoryCode = searchModel.RootTerritoryCode }, message);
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
            destinationObj.TerrTemplateId = sourceObj.TerrTemplateId;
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
    }

    public class SetupTempStmtTemplateWizardOrderController : PageController<SetupTempStmtTemplateWizardOrderEntity>
    {
        private readonly IBLSetupTempStmtTemplateWizardOrder _BLLogicClass;

        public SetupTempStmtTemplateWizardOrderController(IBLSetupTempStmtTemplateWizardOrder blSetupTempStmtTemp)
        {
            _BLLogicClass = blSetupTempStmtTemp;
        }

        protected override List<SetupTempStmtTemplateWizardOrderEntity> GridSearch(SetupTempStmtTemplateWizardOrderEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTempStmtTemplateWizardOrderEntity GetRecordDetail(SetupTempStmtTemplateWizardOrderEntity SearchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupTempStmtTemplateWizardOrderEntity InternalUpdateExistingDetails(SetupTempStmtTemplateWizardOrderEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    
    public class SetupTempListMgmtExceptionReportController : PageController<SetupTempListMgmtExceptionReportEntity>
    {
        private readonly IBLSetupTempListMgmtExceptionReport _BLLogicClass;

        public SetupTempListMgmtExceptionReportController(IBLSetupTempListMgmtExceptionReport blSetupTempListMgmtExceptionReport)
        {
            _BLLogicClass = blSetupTempListMgmtExceptionReport;
        }

        protected override List<SetupTempListMgmtExceptionReportEntity> GridSearch(SetupTempListMgmtExceptionReportEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<SetupTempListMgmtExceptionReportEntity> objData = _BLLogicClass.GetRecordList(searchContext, message);
            RowsLimit = objData.Count;
            return objData;
        }

        protected override SetupTempListMgmtExceptionReportEntity GetRecordDetail(SetupTempListMgmtExceptionReportEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
    }

    public class SetupTempTerrTemplateMgmtController : PageController<SetupTempTerrTemplateMgmtEntity>
    {
        private readonly IBLSetupTempTerrTemplateMgmt _BLLogicClass;

        public SetupTempTerrTemplateMgmtController(IBLSetupTempTerrTemplateMgmt BLLogicClass)
        {
            _BLLogicClass = BLLogicClass;
        }

        protected override List<SetupTempTerrTemplateMgmtEntity> GridSearch(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTempTerrTemplateMgmtEntity GetRecordDetail(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupTempTerrTemplateMgmtEntity InternalUpdateExistingDetails(SetupTempTerrTemplateMgmtEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupTempTerrTemplateMgmtEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupTempTerrTemplateMgmtEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class SetupTempTemplateListMgmtController : PageController<SetupTempTemplateListMgmtEntity>
    {
        private readonly IBLSetupTempTemplateListMgmt _BLLogicClass;

        public SetupTempTemplateListMgmtController(IBLSetupTempTemplateListMgmt blSetupTempTemplateListMgmt)
        {
            _BLLogicClass = blSetupTempTemplateListMgmt;
        }

        protected override List<SetupTempTemplateListMgmtEntity> GridSearch(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<SetupTempTemplateListMgmtEntity> objData = _BLLogicClass.GetRecordList(searchContext, message);            
            RowsLimit = objData.Count;            
            return objData;
        }

        protected override SetupTempTemplateListMgmtEntity GetRecordDetail(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupTempTemplateListMgmtEntity InternalUpdateExistingDetails(SetupTempTemplateListMgmtEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }        
    }

    public class SetupTempFeeItemController : GridController<SetupTempFeeItemEntity, SetupTempFeeItemGridModel>
    {
        private readonly IBLSetupTempFeeItem _BLLogicClass;

        public SetupTempFeeItemController(IBLSetupTempFeeItem bLSetupTempFeeItem)
        {
            _BLLogicClass = bLSetupTempFeeItem;
        }

        protected override List<SetupTempFeeItemGridModel> GridSearch(SetupTempFeeItemEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTempFeeItemEntity GetRecordDetail(SetupTempFeeItemEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override SetupTempFeeItemEntity InternalUpdateExistingDetails(SetupTempFeeItemEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SetupTempFeeItemEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupTempFeeItemEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}