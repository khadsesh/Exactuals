using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Item Hierarchy 
    public class BLSetupProductDetailItemHierarchy : IBLSetupProductDetailItemHierarchy
    {
        ISetupProductDetailItemHierIncExcDetailRepository _SetupProductDetailItemHierIncExcDetailRepo;
        ISetupProductDetailItemHierIncExcAUDRepository _SetupProductDetailItemHierIncExcAUDRepo;
        ISetupProductDetailItemHierAdjustmentDetailRepository _SetupProductDetailItemHierAdjustmentDetailRepo;
        ISetupProductDetailItemHierAdjustmentAUDRepository _SetupProductDetailItemHierAdjustmentAUDRepo;
        ISetupProductDetailItemHierItemDetailRepository _SetupProductDetailItemHierItemDetailRepo;
        ISetupProductDetailItemHierItemDetailAUDRepository _SetupProductDetailItemHierItemDetailAUDRepo;
        ISetupProductDetailItemHierDefinitionDetailRepository _SetupProductDetailItemHierDefinitionDetailRepo;
        ISetupProductDetailItemHierDefinitionTreeRepository _SetupProductDetailItemHierDefinitionTreeRepo;
        ISetupProductDetailItemHierDefinitionListRepository _SetupProductDetailItemHierDefinitionListRepo;
        ISetupProductDetailItemHierDefinitionAUDRepository _SetupProductDetailItemHierDefinitionAUDRepo;
        ISetupProductDetailItemHierProductVerionAUDRepository _SetupProductDetailItemHierProductVerionAUDRepo;
        ISetupProductDetailItemHierCopyProductDetailRepository _SetupProductDetailItemHierCopyProductDetailRepo;
        ISetupProductDetailItemHierCopyProductAUDRepository _SetupProductDetailItemHierCopyProductAUDRepo;

        public BLSetupProductDetailItemHierarchy(ISetupProductDetailItemHierIncExcDetailRepository SetupProductDetailItemHierIncExcDetailRepo, ISetupProductDetailItemHierIncExcAUDRepository SetupProductDetailItemHierIncExcAUDRepo, ISetupProductDetailItemHierDefinitionDetailRepository SetupProductDetailItemHierDefinitionDetailRepo, ISetupProductDetailItemHierDefinitionTreeRepository SetupProductDetailItemHierDefinitionTreeRepo
            , ISetupProductDetailItemHierDefinitionListRepository SetupProductDetailItemHierDefinitionListRepo, ISetupProductDetailItemHierDefinitionAUDRepository SetupProductDetailItemHierDefinitionAUDRepo, ISetupProductDetailItemHierAdjustmentDetailRepository SetupProductDetailItemHierAdjustmentDetailRepo, ISetupProductDetailItemHierAdjustmentAUDRepository SetupProductDetailItemHierAdjustmentAUDRepo, ISetupProductDetailItemHierItemDetailRepository SetupProductDetailItemHierItemDetailRepo, ISetupProductDetailItemHierItemDetailAUDRepository SetupProductDetailItemHierItemDetailAUDRepo,
            ISetupProductDetailItemHierProductVerionAUDRepository SetupProductDetailItemHierProductVerionAUDRepo, ISetupProductDetailItemHierCopyProductDetailRepository SetupProductDetailItemHierCopyProductDetailRepo, ISetupProductDetailItemHierCopyProductAUDRepository SetupProductDetailItemHierCopyProductAUDRepo)
        {
            _SetupProductDetailItemHierIncExcDetailRepo = SetupProductDetailItemHierIncExcDetailRepo;
            _SetupProductDetailItemHierIncExcAUDRepo = SetupProductDetailItemHierIncExcAUDRepo;
            _SetupProductDetailItemHierAdjustmentDetailRepo = SetupProductDetailItemHierAdjustmentDetailRepo;
            _SetupProductDetailItemHierAdjustmentAUDRepo = SetupProductDetailItemHierAdjustmentAUDRepo;
            _SetupProductDetailItemHierItemDetailRepo = SetupProductDetailItemHierItemDetailRepo;
            _SetupProductDetailItemHierItemDetailAUDRepo = SetupProductDetailItemHierItemDetailAUDRepo;
            _SetupProductDetailItemHierDefinitionDetailRepo = SetupProductDetailItemHierDefinitionDetailRepo;
            _SetupProductDetailItemHierDefinitionTreeRepo = SetupProductDetailItemHierDefinitionTreeRepo;
            _SetupProductDetailItemHierDefinitionListRepo = SetupProductDetailItemHierDefinitionListRepo;
            _SetupProductDetailItemHierDefinitionAUDRepo = SetupProductDetailItemHierDefinitionAUDRepo;
            _SetupProductDetailItemHierProductVerionAUDRepo = SetupProductDetailItemHierProductVerionAUDRepo;
            _SetupProductDetailItemHierCopyProductDetailRepo = SetupProductDetailItemHierCopyProductDetailRepo;
            _SetupProductDetailItemHierCopyProductAUDRepo = SetupProductDetailItemHierCopyProductAUDRepo;
        }

        public List<SetupProductDetailItemHierDefinitionEntity> GetRecordList(SetupProductDetailItemHierarchyEntity searchContext, ExceptionMessage message)
        {
            return _SetupProductDetailItemHierDefinitionListRepo.GetSPData(new { @pproduct_id = searchContext.ProductId, @pcurr_item = searchContext.NodeParentDescription }, false, message).EntityList;
        }

        public SetupProductDetailItemHierarchyEntity GetRecordDetail(SetupProductDetailItemHierarchyEntity searchContext, ExceptionMessage message)
        {
            SetupProductDetailItemHierarchyEntity ModelData = new SetupProductDetailItemHierarchyEntity();
            int TerritoryTemplateId = 5;
            switch (searchContext.NodeType)
            {
                case "DADJSUB":
                    MainViewModel<SetupProductDetailItemHierAdjustmentDetailEntity> SetupProductDetailItemHierAdjustmentDetailEntityDADJSUB = _SetupProductDetailItemHierAdjustmentDetailRepo.GetSPData(new { @pitem_adjust_id = searchContext.NodeId1, @pterr_template_id = TerritoryTemplateId }, false, message, false);
                    ModelData.SetupProductDetailItemHierAdjustmentDetailEntity = SetupProductDetailItemHierAdjustmentDetailEntityDADJSUB.EntityList != null ? SetupProductDetailItemHierAdjustmentDetailEntityDADJSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "IADJ":
                    break;
                case "DADJ":
                    break;
                case "IADJSUB":
                    MainViewModel<SetupProductDetailItemHierAdjustmentDetailEntity> SetupProductDetailItemHierAdjustmentDetailEntityIADJSUB = _SetupProductDetailItemHierAdjustmentDetailRepo.GetSPData(new { @pitem_adjust_id = searchContext.NodeId1, @pterr_template_id = TerritoryTemplateId }, false, message, false);
                    ModelData.SetupProductDetailItemHierAdjustmentDetailEntity = SetupProductDetailItemHierAdjustmentDetailEntityIADJSUB.EntityList != null ? SetupProductDetailItemHierAdjustmentDetailEntityIADJSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "INCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExc = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExc.EntityList.FirstOrDefault() : null;
                    break;
                case "INCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExcSub = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList.FirstOrDefault() : null;
                    break;
                case "ITM":
                    break;
                case "ITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDef = _SetupProductDetailItemHierDefinitionDetailRepo.GetSPData(new { @pparent_item_id = searchContext.NodeId1, @pdef_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierItmDefSub = _SetupProductDetailItemHierDefinitionDetailRepo.GetSPData(new { @pparent_item_id = searchContext.NodeId1, @pdef_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierItmDefSub.EntityList != null ? SetupProductDetailItemHierItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailEntityItmIncExc = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailEntityItmIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailEntityItmIncExc.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMSUB":
                    MainViewModel<SetupProductDetailItemHierItemDetailEntity> SetupProductDetailItemHierItemDetailEntityITMSUB = _SetupProductDetailItemHierItemDetailRepo.GetSPData(new { @product_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierItemDetailEntity = SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList != null ? SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "TGITMSUB":
                    break;
                case "TINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailEntityTIncExc = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailEntityTIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailEntityTIncExc.EntityList.FirstOrDefault() : null;
                    break;
                case "TINCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailEntityTIncExcSub = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailEntityTIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailEntityTIncExcSub.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDef = _SetupProductDetailItemHierDefinitionDetailRepo.GetSPData(new { @pparent_item_id = searchContext.NodeId1, @pdef_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDefSub = _SetupProductDetailItemHierDefinitionDetailRepo.GetSPData(new { @pparent_item_id = searchContext.NodeId1, @pdef_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDefSub.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailEntityTitmIncExc = _SetupProductDetailItemHierIncExcDetailRepo.GetSPData(new { @pexclude_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailEntityTitmIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailEntityTitmIncExc.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMSUB":
                    MainViewModel<SetupProductDetailItemHierItemDetailEntity> SetupProductDetailItemHierItemDetailEntityTITMSUB = _SetupProductDetailItemHierItemDetailRepo.GetSPData(new { @product_item_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierItemDetailEntity = SetupProductDetailItemHierItemDetailEntityTITMSUB.EntityList != null ? SetupProductDetailItemHierItemDetailEntityTITMSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "CopyProduct":
                    MainViewModel<SetupProductDetailItemHierCopyProductEntity> SetupProductDetailItemHierCopyProductEntity = _SetupProductDetailItemHierCopyProductDetailRepo.GetSPData(new { @pepisode_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.SetupProductDetailItemHierCopyProductEntity = SetupProductDetailItemHierCopyProductEntity.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(SetupProductDetailItemHierarchyEntity newEntity, ExceptionMessage message)
        {
            switch (newEntity.NodeType)
            {
                case "DADJSUB":
                    _SetupProductDetailItemHierAdjustmentAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @adjust_id = -1 }, message);
                    break;
                case "IADJ":
                    _SetupProductDetailItemHierAdjustmentAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @adjust_id = -1 }, message);
                    break;
                case "DADJ":
                    _SetupProductDetailItemHierAdjustmentAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @adjust_id = -1 }, message);
                    break;
                case "IADJSUB":
                    _SetupProductDetailItemHierAdjustmentAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @adjust_id = -1 }, message);
                    break;
                case "INCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "INCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "ITM":
                    _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @pproduct_item_id_output = -1 }, message);
                    break;
                case "ITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
                    break;
                case "ITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
                    break;
                case "ITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailItMinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "ITMSUB":
                    _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @pproduct_item_id_output = -1 }, message);
                    break;
                case "TGITMSUB":
                    break;
                case "TINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "TINCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "TITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
                    break;
                case "TITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
                    break;
                case "TITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTitmIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @incexc_id = newEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    break;
                case "TITMSUB":
                    _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), new { @pproduct_item_id_output = -1 }, message);
                    break;
                default:
                    break;
            }
        }

        public SetupProductDetailItemHierarchyEntity Update(SetupProductDetailItemHierarchyEntity updateEntity, ExceptionMessage message)
        {
            SetupProductDetailItemHierarchyEntity ModelData = new SetupProductDetailItemHierarchyEntity();
            switch (updateEntity.NodeType)
            {
                case "DADJSUB":
                    break;
                case "IADJ":
                    break;
                case "DADJ":
                    break;
                case "IADJSUB":
                    break;
                case "INCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailIncExc.EntityList;
                    break;
                case "INCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList;
                    break;
                case "ITM":
                    break;
                case "ITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionItmDefSub.EntityList != null ? SetupProductDetailItemHierDefinitionItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailItMinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList;
                    break;
                case "ITMSUB":
                    MainViewModel<SetupProductDetailItemHierItemDetailEntity> SetupProductDetailItemHierItemDetailEntityITMSUB = _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @pproduct_item_id_output = -1 }, message);
                    ModelData.SetupProductDetailItemHierItemDetailEntity = SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList != null ? SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "TGITMSUB":
                    break;
                case "TINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList;
                    break;
                case "TINCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList;
                    break;
                case "TITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDefSub.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTitmIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @incexc_id = updateEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList;
                    break;
                case "TITMSUB":
                    MainViewModel<SetupProductDetailItemHierItemDetailEntity> SetupProductDetailItemHierItemDetailEntityTITMSUB = _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @pproduct_item_id_output = -1 }, message);
                    ModelData.SetupProductDetailItemHierItemDetailEntity = SetupProductDetailItemHierItemDetailEntityTITMSUB.EntityList != null ? SetupProductDetailItemHierItemDetailEntityTITMSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "CopyProduct":
                    MainViewModel<SetupProductDetailItemHierCopyProductEntity> SetupProductDetailItemHierCopyProductEntity = _SetupProductDetailItemHierCopyProductAUDRepo.GetSPData(new { @psrc_product_id = updateEntity.NodeId1, @pprod_str = updateEntity.NodeParentDescription }, false, message);
                    break;
                case "ProductVersion":
                    MainViewModel<SetupProductDetailItemHierarchyEntity> SetupProductDetailItemHierarchyEntity = _SetupProductDetailItemHierProductVerionAUDRepo.GetSPData(new { @pproduct_id = updateEntity.ProductId, @pitem_cd = updateEntity.NodeParentDescription }, new { @new_item_id_output = -1 }, message);
                    ModelData = SetupProductDetailItemHierarchyEntity.EntityList != null ? SetupProductDetailItemHierarchyEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public SetupProductDetailItemHierarchyEntity Delete(SetupProductDetailItemHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            SetupProductDetailItemHierarchyEntity ModelData = new SetupProductDetailItemHierarchyEntity();
            switch (deleteEntity.NodeType)
            {
                case "DADJSUB":
                    break;
                case "IADJ":
                    break;
                case "DADJ":
                    break;
                case "IADJSUB":
                    break;
                case "INCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailIncExc.EntityList;
                    break;
                case "INCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailIncExcSub.EntityList;
                    break;
                case "ITM":
                    break;
                case "ITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionItmDefSub.EntityList != null ? SetupProductDetailItemHierDefinitionItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "ITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailItMinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailItMinIncExc.EntityList;
                    break;
                case "ITMSUB":
                    MainViewModel<SetupProductDetailItemHierItemDetailEntity> SetupProductDetailItemHierItemDetailEntityITMSUB = _SetupProductDetailItemHierItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @pproduct_item_id_output = -1 }, message);
                    ModelData.SetupProductDetailItemHierItemDetailEntity = SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList != null ? SetupProductDetailItemHierItemDetailEntityITMSUB.EntityList.FirstOrDefault() : null;
                    break;
                case "TGITMSUB":
                    break;
                case "TINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTinIncExc = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList != null ? SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTinIncExc.EntityList;
                    break;
                case "TINCEXCSUB":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTIncExcSub.EntityList;
                    break;
                case "TITMDEF":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDef = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDef.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDef.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMDEFSUB":
                    MainViewModel<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionTItmDefSub = _SetupProductDetailItemHierDefinitionAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, message);
                    ModelData.SetupProductDetailItemHierDefinitionEntity = SetupProductDetailItemHierDefinitionTItmDefSub.EntityList != null ? SetupProductDetailItemHierDefinitionTItmDefSub.EntityList.FirstOrDefault() : null;
                    break;
                case "TITMINCEXC":
                    MainViewModel<SetupProductDetailItemHierIncExcEntity> SetupProductDetailItemHierIncExcDetailTitmIncExcSub = _SetupProductDetailItemHierIncExcAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @incexc_id = deleteEntity.SetupProductDetailItemHierIncExcEntity.IncludeExcludeId }, message);
                    ModelData.SetupProductDetailItemHierIncExcEntity = SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList != null ? SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList.FirstOrDefault() : null;
                    message.OutParam = SetupProductDetailItemHierIncExcDetailTitmIncExcSub.EntityList;
                    break;
                case "TITMSUB":
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(SetupProductDetailItemHierarchyEntity newEntity, char v)
        {
            object objparams = new object();
            switch (newEntity.NodeType)
            {
                case "DADJSUB":
                    objparams = new
                    {
                        @pitem_adjust_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pproduct_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ProductItemId,
                        @pdef_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DefItemId,
                        @peff_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ExpirationdateFormatted.ToDatabaseValue(),
                        @pr2m_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.R2mCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.SourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DistChannelId,
                        @padj_amt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentAmount,
                        @padj_pct = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent,
                        @pcomments = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.Comments.ToDatabaseValue(),
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.StgLabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "IADJ":
                    objparams = new
                    {
                        @pitem_adjust_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pproduct_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ProductItemId,
                        @pdef_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DefItemId,
                        @peff_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ExpirationdateFormatted.ToDatabaseValue(),
                        @pr2m_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.R2mCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.SourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DistChannelId,
                        @padj_amt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentAmount,
                        @padj_pct = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent,
                        @pcomments = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.Comments.ToDatabaseValue(),
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.StgLabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "DADJ":
                    objparams = new
                    {
                        @pitem_adjust_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pproduct_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ProductItemId,
                        @pdef_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DefItemId,
                        @peff_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ExpirationdateFormatted.ToDatabaseValue(),
                        @pr2m_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.R2mCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.SourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DistChannelId,
                        @padj_amt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentAmount,
                        @padj_pct = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent,
                        @pcomments = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.Comments.ToDatabaseValue(),
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.StgLabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "IADJSUB":
                    objparams = new
                    {
                        @pitem_adjust_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pproduct_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ProductItemId,
                        @pdef_item_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DefItemId,
                        @peff_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.ExpirationdateFormatted.ToDatabaseValue(),
                        @pr2m_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.R2mCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.SourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DistChannelId,
                        @padj_amt = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentAmount,
                        @padj_pct = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent,
                        @pcomments = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.Comments.ToDatabaseValue(),
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.StgLabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierAdjustmentDetailEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "INCEXC":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "INCEXCSUB":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "ITM":
                    objparams = new
                    {
                        @pproduct_item_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pitem_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemCode.ToDatabaseValue(),
                        @pitem_desc = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemDesc.ToDatabaseValue(),
                        @peff_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.ExpirationDateFormatted.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierItemDetailEntity.DistPercent / 100),
                        @panimation_rule_ind = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationRulesIndicator,
                        @panimation_template_id = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationTemplateId,
                        @pdb_location_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.DbLocationCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "ITMDEF":
                    objparams = new
                    {
                        @pdef_item_id = newEntity.NodeId1,
                        @pparent_item_id = newEntity.NodeId1,
                        @pitem_type_ind = newEntity.SetupProductDetailItemHierDefinitionEntity.ItemTypeIndicator,
                        @pdef_item_str = newEntity.SetupProductDetailItemHierDefinitionEntity.DefinitionStr.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierDefinitionEntity.DistPercentage / 100),
                        @paction = v,
                    };
                    break;
                case "ITMDEFSUB":
                    objparams = new
                    {
                        @pdef_item_id = newEntity.NodeId1,
                        @pparent_item_id = newEntity.NodeId1,
                        @pitem_type_ind = newEntity.SetupProductDetailItemHierDefinitionEntity.ItemTypeIndicator,
                        @pdef_item_str = newEntity.SetupProductDetailItemHierDefinitionEntity.DefinitionStr.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierDefinitionEntity.DistPercentage / 100),
                        @paction = v,
                    };
                    break;
                case "ITMINCEXC":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode,
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "ITMSUB":
                    objparams = new
                    {
                        @pproduct_item_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pitem_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemCode.ToDatabaseValue(),
                        @pitem_desc = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemDesc.ToDatabaseValue(),
                        @peff_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.ExpirationDateFormatted.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierItemDetailEntity.DistPercent / 100),
                        @panimation_rule_ind = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationRulesIndicator,
                        @panimation_template_id = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationTemplateId,
                        @pdb_location_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.DbLocationCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                case "TGITMSUB":
                    break;
                case "TINCEXC":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "TINCEXCSUB":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "TITMDEF":
                    objparams = new
                    {
                        @pdef_item_id = newEntity.NodeId1,
                        @pparent_item_id = newEntity.NodeId1,
                        @pitem_type_ind = newEntity.SetupProductDetailItemHierDefinitionEntity.ItemTypeIndicator,
                        @pdef_item_str = newEntity.SetupProductDetailItemHierDefinitionEntity.DefinitionStr.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierDefinitionEntity.DistPercentage / 100),
                        @paction = v,
                    };
                    break;
                case "TITMDEFSUB":
                    objparams = new
                    {
                        @pdef_item_id = newEntity.NodeId1,
                        @pparent_item_id = newEntity.NodeId1,
                        @pitem_type_ind = newEntity.SetupProductDetailItemHierDefinitionEntity.ItemTypeIndicator,
                        @pdef_item_str = newEntity.SetupProductDetailItemHierDefinitionEntity.DefinitionStr.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierDefinitionEntity.DistPercentage / 100),
                        @paction = v,
                    };
                    break;
                case "TITMINCEXC":
                    objparams = new
                    {
                        @pexclude_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pincexc_ind = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeIndicator,
                        @pproduct_item_id = newEntity.NodeId1 == 0 ? null : newEntity.NodeId1,
                        @pexc_desc = newEntity.SetupProductDetailItemHierIncExcEntity.ExcludeDescription.ToDatabaseValue(),
                        @pr2m_group_cd = newEntity.SetupProductDetailItemHierIncExcEntity.MarketGroupCode.ToDatabaseValue(),
                        @pterr_cd = newEntity.SetupProductDetailItemHierIncExcEntity.TerritoryCode.ToDatabaseValue(),
                        @psource_cd = newEntity.SetupProductDetailItemHierIncExcEntity.FinancialSourceCode.ToDatabaseValue(),
                        @pdist_channel_id = newEntity.SetupProductDetailItemHierIncExcEntity.DistChannelCode,
                        @pstg_label_cd = newEntity.SetupProductDetailItemHierIncExcEntity.LabelCode.ToDatabaseValue(),
                        @pdata_origin_source_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginSourceCode.ToDatabaseValue(),
                        @pdata_origin_cd = newEntity.SetupProductDetailItemHierIncExcEntity.DataOriginCode.ToDatabaseValue(),
                        @paction = v,
                    };
                    break;
                case "TITMSUB":
                    objparams = new
                    {
                        @pproduct_item_id = newEntity.NodeId1,
                        @pproduct_id = newEntity.ProductId,
                        @pitem_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemCode.ToDatabaseValue(),
                        @pitem_desc = newEntity.SetupProductDetailItemHierItemDetailEntity.ItemDesc.ToDatabaseValue(),
                        @peff_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.EffectiveDateFormatted.ToDatabaseValue(),
                        @pexp_dt = newEntity.SetupProductDetailItemHierItemDetailEntity.ExpirationDateFormatted.ToDatabaseValue(),
                        @pdist_pct = (newEntity.SetupProductDetailItemHierItemDetailEntity.DistPercent / 100),
                        @panimation_rule_ind = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationRulesIndicator,
                        @panimation_template_id = newEntity.SetupProductDetailItemHierItemDetailEntity.AnimationTemplateId,
                        @pdb_location_cd = newEntity.SetupProductDetailItemHierItemDetailEntity.DbLocationCode.ToDatabaseValue(),
                        @paction = v
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }
    }

    public class BLSetupProductDetailItemHierarchyList : IBLSetupProductDetailItemHierarchyList
    {
        private readonly ISetupProductDetailItemHierarchyListRepository _SetupProductDetailItemHierarchyListRepo;

        public BLSetupProductDetailItemHierarchyList(ISetupProductDetailItemHierarchyListRepository SetupProductDetailItemHierarchyListRepo)
        {
            _SetupProductDetailItemHierarchyListRepo = SetupProductDetailItemHierarchyListRepo;
        }

        public List<SetupProductDetailItemHierarchyTreeModel> GetRecordList(SetupProductDetailItemHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            List<SetupProductDetailItemHierarchyTreeModel> objResultData = _SetupProductDetailItemHierarchyListRepo.GetSPData(new { @product_id = searchContext.ProductId }, false, message).EntityList;
            objResultData.Where(o => o.NodeId == o.NodeParentId && o.NodeId1 == null).ToList().ForEach(d => d.NodeLevelNumber = 1);
            return objResultData;
        }
    }

    public class BLSetupProductDetailItemHierDefinitionList : IBLSetupProductDetailItemHierDefinitionList
    {
        private readonly ISetupProductDetailItemHierDefinitionTreeRepository _SetupProductDetailItemHierDefinitionTreeRepo;

        public BLSetupProductDetailItemHierDefinitionList(ISetupProductDetailItemHierDefinitionTreeRepository SetupProductDetailItemHierDefinitionTreeRepo)
        {
            _SetupProductDetailItemHierDefinitionTreeRepo = SetupProductDetailItemHierDefinitionTreeRepo;
        }

        public List<SetupProductDetailItemHierDefinitionTreeModel> GetRecordList(SetupProductDetailItemHierDefinitionTreeModel searchContext, ExceptionMessage message)
        {
            List<SetupProductDetailItemHierDefinitionTreeModel> objResultData = _SetupProductDetailItemHierDefinitionTreeRepo.GetSPData(new { @parent_item_cd = searchContext.ItemCode }, false, message, true).EntityList;
            objResultData.Where(o => o.NodeId == o.NodeParentId && o.NodeId1 == null).ToList().ForEach(d => d.NodeLevelNumber = 1);
            return objResultData;
        }
    }
    #endregion

    #region Multi Product List
    public class BLSetupProductDetailMultiProdList : IBLSetupProductDetailMultiProductList
    {
        private readonly ISetupProductDetailMultiProdListRepository _SetupProductDetailMultiProdListRepo;
        private readonly ISetupProductDetailMultiProdDetailRepository _SetupProductDetailMultiProdDetailRepo;
        private readonly ISetupProductDetailMultiProdAUDRepository _SetupProductDetailMultiProdAUDRepo;
        private readonly IProcessInitiateProductDetailRepository _ProcessInitiateProductDetailRepo;

        public BLSetupProductDetailMultiProdList(ISetupProductDetailMultiProdListRepository SetupProductDetailMultiProdListRepo
            , ISetupProductDetailMultiProdDetailRepository SetupProductDetailMultiProdDetailRepo, ISetupProductDetailMultiProdAUDRepository SetupProductDetailMultiProdAUDRepo,
             IProcessInitiateProductDetailRepository ProcessInitiateProductDetailRepo)
        {
            _SetupProductDetailMultiProdListRepo = SetupProductDetailMultiProdListRepo;
            _SetupProductDetailMultiProdDetailRepo = SetupProductDetailMultiProdDetailRepo;
            _SetupProductDetailMultiProdAUDRepo = SetupProductDetailMultiProdAUDRepo;
            _ProcessInitiateProductDetailRepo = ProcessInitiateProductDetailRepo;
        }

        public List<SetupProductDetailMultiProductEntity> GetRecordList(SetupProductDetailMultiProductEntity searchContext, ExceptionMessage message)
        {
            return _SetupProductDetailMultiProdListRepo.GetSPData(new { @product_id = searchContext.ParentProductId }, false, message).EntityList;
        }

        public SetupProductDetailMultiProductEntity GetRecordDetail(SetupProductDetailMultiProductEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupProductDetailMultiProductEntity> SetupProductDetailMultiProdList = _SetupProductDetailMultiProdDetailRepo.GetSPData(new { @product_multiple_id = searchContext.MultipleProductId }, false, message);
            return SetupProductDetailMultiProdList.EntityList != null ? SetupProductDetailMultiProdList.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupProductDetailMultiProductEntity newEntity, ExceptionMessage message)
        {
            newEntity.CheckStatus = 1;
            MainViewModel<SetupProductDetailMultiProductEntity> SetupProductDetailMultiProductEntity = _SetupProductDetailMultiProdAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
            message.OutParam = SetupProductDetailMultiProductEntity.EntityList;
            newEntity.CheckStatus = 0;
            _SetupProductDetailMultiProdAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), false, message);
        }

        public SetupProductDetailMultiProductEntity Update(SetupProductDetailMultiProductEntity newEntity, ExceptionMessage message)
        {
            newEntity.CheckStatus = 1;
            MainViewModel<SetupProductDetailMultiProductEntity> SetupProductDetailMultiProductEntity = _SetupProductDetailMultiProdAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Edit), false, message);
            message.OutParam = SetupProductDetailMultiProductEntity.EntityList;
            newEntity.CheckStatus = 0;
            return _SetupProductDetailMultiProdAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public SetupProductDetailMultiProductEntity Delete(SetupProductDetailMultiProductEntity newEntity, ExceptionMessage message)
        {
            newEntity.CheckStatus = 1;
            MainViewModel<SetupProductDetailMultiProductEntity> SetupProductDetailMultiProductEntity = _SetupProductDetailMultiProdAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Delete), false, message);
            message.OutParam = SetupProductDetailMultiProductEntity.EntityList;
            newEntity.CheckStatus = 0;
            return _SetupProductDetailMultiProdAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetSaveUpdateParams(SetupProductDetailMultiProductEntity newEntity, char v)
        {
            object objparams = new object();
            if (newEntity.CheckStatus == 0)
                objparams = new
                {
                    @CheckStatus = 0,
                    @PCmd = v.ToString().ToUpper(),
                    @PProduct_id = newEntity.ProductId,
                    @PParentProduct = newEntity.ParentProductId,
                    @PAllocPer = (newEntity.AllocationPercentageFormatted / 100).ToString(),
                    @PProduct_multiple_id = newEntity.MultipleProductId
                };
            else
                objparams = new
                {
                    @CheckStatus = 1,
                    @PProduct_id = newEntity.ProductId
                };

            return objparams;
        }
    }
    #endregion

    #region Product Detail
    public class BLProductDetail : IBLProductDetail
    {
        private readonly IProductSearchDetailRepository _ProductSearchDetailRepo;
        private readonly IProductDetailStreamingDateRepository _ProductDetailStreamingDateRepo;
        private readonly IProcessInitiateProductDetailRepository _ProcessInitiateProductDetailRepo;
        private readonly IProductDetailAUDRepository _ProductDetailAUDRepo;
        private readonly IProductDetailStreamingDateAUDRepository _ProductDetailStreamingDateAUDRepo;
        private readonly ISetupProductDeleteTalenAUDRepository _SetupProductDeleteTalenAUDRepo;
        private readonly IProductDetailAllocationExcludesListRepository _ProductDetailAllocationExcludesListRepo;

        public BLProductDetail(IProductSearchDetailRepository ProductSearchDetailRepo, IProcessInitiateProductDetailRepository ProcessInitiateProductDetailRepo
            , IProductDetailStreamingDateRepository ProductDetailStreamingDateRepo, IProductDetailAUDRepository ProductDetailAUDRepo
            , IProductDetailStreamingDateAUDRepository ProductDetailStreamingDateAUDRepo, ISetupProductDeleteTalenAUDRepository SetupProductDeleteTalenAUDRepo
            , IProductDetailAllocationExcludesListRepository ProductDetailAllocationExcludesListRepo)
        {
            _ProductSearchDetailRepo = ProductSearchDetailRepo;
            _ProcessInitiateProductDetailRepo = ProcessInitiateProductDetailRepo;
            _ProductDetailStreamingDateRepo = ProductDetailStreamingDateRepo;
            _ProductDetailAUDRepo = ProductDetailAUDRepo;
            _ProductDetailStreamingDateAUDRepo = ProductDetailStreamingDateAUDRepo;
            _SetupProductDeleteTalenAUDRepo = SetupProductDeleteTalenAUDRepo;
            _ProductDetailAllocationExcludesListRepo = ProductDetailAllocationExcludesListRepo;
        }

        public ProductDetailEntity GetRecordDetail(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            ProductDetailEntity ModelData = new ProductDetailEntity();
            switch (searchContext.Mode)
            {
                case "SelectedProductDetail":
                    MainViewModel<ProductDetailEntity> ProductDetailEntity = _ProductSearchDetailRepo.GetSPData(new { @PSrchtype = 1, @Pproduct_id = searchContext.ProductId, @Pepisode_id = DBNull.Value }, true, message, false);
                    ModelData = ProductDetailEntity.EntityList != null ? ProductDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "UpdateProductDetail":
                    MainViewModel<ProcessInitiateEntity> ProcessInitiateEntity = _ProcessInitiateProductDetailRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @series_ind = searchContext.SeriesIndicator }, true, message);
                    ModelData.UpdateProductDetailEntity = ProcessInitiateEntity.EntityList != null ? ProcessInitiateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "StreamingDateDetail":
                    MainViewModel<ProductDetailEntity> StreamingDateDetailEntity = _ProductDetailStreamingDateRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, true, message);
                    ModelData = StreamingDateDetailEntity.EntityList != null ? StreamingDateDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "AllocationExcludesList":
                    MainViewModel<ProductDetailAllocationExcludesEntity> AllocationExcludesEntityList = _ProductDetailAllocationExcludesListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.ProductDetailAllocationExcludesEntity = AllocationExcludesEntityList.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public List<SetupProductDeleteTalentEntity> GetRecordList(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            return _SetupProductDeleteTalenAUDRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, false, message).EntityList;
        }

        public ProductDetailEntity Update(ProductDetailEntity updateEntity, ExceptionMessage message)
        {
            ProductDetailEntity ModelData = new ProductDetailEntity();
            switch (updateEntity.Mode)
            {
                case "Product":
                    MainViewModel<ProductDetailEntity> ProductDetailUpdateEntity = _ProductDetailAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @PProduct_id = updateEntity.ProductId,
                        @PPicNbr = updateEntity.UpdateProductDetailEntity.PictureNumber != null ? updateEntity.UpdateProductDetailEntity.PictureNumber : 0,
                        @PResComments = updateEntity.UpdateProductDetailEntity.ResComments.ToDatabaseValue(),
                        @PResSignatory = updateEntity.UpdateProductDetailEntity.ResSignatory.ToDatabaseValue(),
                        @pres_preparer_id = updateEntity.UpdateProductDetailEntity.PreparerId.ToDatabaseValue(),
                        @pmedia_type_cd = updateEntity.UpdateProductDetailEntity.MediaCode.ToDatabaseValue(),
                        @pdramatic_ind = updateEntity.UpdateProductDetailEntity.DramaticIndicator == true ? 1 : 0,
                        @pactive_ind = updateEntity.UpdateProductDetailEntity.ActiveIndicator == true ? 1 : 0,
                        @pseries_ind = updateEntity.SeriesIndicator,
                        @pshow_type_cd = updateEntity.UpdateProductDetailEntity.ShowTypeCode,
                        @pdefault_overall_budget_amt = updateEntity.UpdateProductDetailEntity.DefaultOverallBudgetAmount,
                        @pactive_mini_series_ind = updateEntity.UpdateProductDetailEntity.ActiveMiniSeriesIndicator == true ? 1 : 0,
                        @pupdnbr = updateEntity.UpdateProductDetailEntity.UPDNumber.ToDatabaseValue(),
                        @prun_time_override = updateEntity.UpdateProductDetailEntity.RunTimeOverride,
                        @pcontract_episode_cnt = updateEntity.UpdateProductDetailEntity.ContractEpisodeCount,
                        @pcontract_episode_hrs = updateEntity.UpdateProductDetailEntity.ContractEpisodeHours,
                        @palloc_exclude_str = updateEntity.AllocationExcludeString.ToDatabaseValue(),
                        @close_guilds = 0,
                        @pobligation = updateEntity.UpdateProductDetailEntity.ResObligation,
                        @pprod_nbr = updateEntity.UpdateProductDetailEntity.ProductionNumber.ToDatabaseValue(),
                        @Pno_rearrange_run_ind = updateEntity.UpdateProductDetailEntity.NoRearrangeRunIndicator == true ? 1 : 0,
                        @Pfree_win_override_cd = updateEntity.UpdateProductDetailEntity.FreeWindowOverrideCode,
                        @Pauto_calc_priority_ind = updateEntity.UpdateProductDetailEntity.AutoCalcPriorityIndicator == true ? 1 : 0,
                        @Prpt_group_cd = updateEntity.UpdateProductDetailEntity.ReportGroupCode.ToDatabaseValue(),
                        @Prevenue_allocation_ind = updateEntity.UpdateProductDetailEntity.RevenueAllocationIndicator == true ? 1 : 0,
                        @Pnew_media_production_cd = updateEntity.UpdateProductDetailEntity.NewMediaProductionCode,
                    }, true, message);
                    ModelData = ProductDetailUpdateEntity.EntityList != null ? ProductDetailUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "StreamingDate":
                    MainViewModel<ProductDetailEntity> ProductDetailStreamingDateUpdateEntity = _ProductDetailStreamingDateAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @PProduct_id = updateEntity.ProductId,
                        @Pfree_streaming_win_dt = updateEntity.FreeStreamingWinDate.ToDatabaseValue(),
                        @Pfirst_win_start_dt = updateEntity.FirstWinStartDate.ToDatabaseValue(),
                        @Psec_win_start_dt = updateEntity.SecWinStartDate.ToDatabaseValue(),
                    }, true, message);
                    ModelData = ProductDetailStreamingDateUpdateEntity.EntityList != null ? ProductDetailStreamingDateUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }
    }
    #endregion

    #region Revenue Allocation
    public class BLSetupProductDetailRevAllocation : IBLSetupProductDetailRevAllocation
    {
        private readonly ISetupProductDetailRevAllocationListRepository _ProductDetailRevAllocationListRepo;
        private readonly ISetupProductDetailRevAllocationAUDRepository _ProductDetailRevAllocationAUDRepo;

        public BLSetupProductDetailRevAllocation(ISetupProductDetailRevAllocationListRepository ProductDetailRevAllocationListRepo, ISetupProductDetailRevAllocationAUDRepository ProductDetailRevAllocationAUDRepo)
        {
            _ProductDetailRevAllocationListRepo = ProductDetailRevAllocationListRepo;
            _ProductDetailRevAllocationAUDRepo = ProductDetailRevAllocationAUDRepo;
        }

        public List<SetupProductDetailRevAllocationEntity> GetRecordList(SetupProductDetailRevAllocationEntity searchContext, ExceptionMessage message)
        {
            return _ProductDetailRevAllocationListRepo.GetSPData(new { @PProduct_id = searchContext.ProductId }, false, message, false).EntityList;
        }

        public SetupProductDetailRevAllocationEntity Update(SetupProductDetailRevAllocationEntity updateEntity, ExceptionMessage message)
        {
            object objparamsTemp = null;
            DataTable dt = new DataTable();
            dt.Columns.Add("product_id", typeof(int));
            dt.Columns.Add("revenue_allocation_ind", typeof(int));
            foreach (SetupProductDetailRevAllocationBaseEntity record in updateEntity.SetupProductDetailRevAllocationEntityList)
            {
                dt.Rows.Add(record.ProductId, record.RevenueAllocationIndicator == true ? 1 : 0);
            }
            objparamsTemp = new { @dtRevenueAllocationIndicator = dt };
            return _ProductDetailRevAllocationAUDRepo.SaveUpdateDeleteSPData(objparamsTemp, false, SPParamType.Structured, message).Entity;
        }
    }

    #endregion

    #region Streaming Dates
    public class BLSetupProductDetailStreamingDates : IBLSetupProductDetailStreamingDates
    {
        private readonly ISetupProductDetailStreamingDatesListRepository _ProductDetailStreamingDatesListRepo;

        public BLSetupProductDetailStreamingDates(ISetupProductDetailStreamingDatesListRepository ProductDetailStreamingDatesListRepo)
        {
            _ProductDetailStreamingDatesListRepo = ProductDetailStreamingDatesListRepo;
        }

        public List<SetupProductDetailStreamingDatesEntity> GetRecordList(SetupProductDetailStreamingDatesEntity searchContext, ExceptionMessage message)
        {
            return _ProductDetailStreamingDatesListRepo.GetSPData(new
            {
                @Pguild_str = DBNull.Value,
                @Prpt_group_cd = DBNull.Value,
                @Pproduct_id = searchContext.ProductId,
                @Pres_preparer_userid = DBNull.Value,
                @Pcontract_version_id = DBNull.Value,
                @Pmfm_str = DBNull.Value,
                @Pr2m_group_str = DBNull.Value,
                @Pdate_from = DBNull.Value,
                @Pdate_to = DBNull.Value,
                @Pshow_type_cd = DBNull.Value
            }, false, message, false).EntityList;
        }
    }
    #endregion

    #region Guild/Contract Setup
    public class BLSetupProductGuildContractSetup : IBLSetupProductGuildContractSetup
    {
        private readonly IBLAutocomplete _BLAutocomplete;
        private readonly ISetupProductGuildContractSetupPercentageMgrRepository _SetupProductGuildContractSetupPercentageMgrRepo;
        private readonly ISetupProductGuildContractSetupPercentagePrepRepository _SetupProductGuildContractSetupPercentagePrepRepo;
        private readonly ISetupProductGuildContractSetupCalculationRepository _SetupProductGuildContractSetupCalculationRepo;
        private readonly ISetupProductGuildContractSetupGuildStatusRepository _SetupProductGuildContractSetupGuildStatusRepo;
        private readonly ISetupProductGuildContractSetupCalculationStatusRepository _SetupProductGuildContractSetupCalculationStatusRepo;
        private readonly ISetupProductGuildContractSetupR2MStatusRepository _SetupProductGuildContractSetupR2MStatusRepo;
        private readonly ISetupProductGuildContractSetupWorkingTableStatusRepository _SetupProductGuildContractSetupWorkingTableStatusRepo;
        private readonly ISetupProductGuildContractSetupUpdatePercentageMgrRepository _SetupProductGuildContractSetupUpdatePercentageMgrRepo;
        private readonly ISetupProductGuildContractSetupUpdatePercentagePrepRepository _SetupProductGuildContractSetupUpdatePercentagePrepRepo;
        private readonly ISetupTalentDetailGetWGARepository _SetupTalentDetailGetWGARepo;

        public BLSetupProductGuildContractSetup(IBLAutocomplete BLAutoComplete,
            ISetupProductGuildContractSetupPercentageMgrRepository SetupProductGuildContractSetupPercentageMgrRepo,
            ISetupProductGuildContractSetupPercentagePrepRepository SetupProductGuildContractSetupPercentagePrepRepo,
            ISetupProductGuildContractSetupCalculationRepository SetupProductGuildContractSetupCalculationRepo,
            ISetupProductGuildContractSetupGuildStatusRepository SetupProductGuildContractSetupGuildStatusRepo,
            ISetupProductGuildContractSetupCalculationStatusRepository SetupProductGuildContractSetupCalculationStatusRepo,
            ISetupProductGuildContractSetupR2MStatusRepository SetupProductGuildContractSetupR2MStatusRepo,
            ISetupProductGuildContractSetupWorkingTableStatusRepository SetupProductGuildContractSetupWorkingTableStatusRepo,
            ISetupProductGuildContractSetupUpdatePercentageMgrRepository SetupProductGuildContractSetupUpdatePercentageMgrRepo,
            ISetupProductGuildContractSetupUpdatePercentagePrepRepository SetupProductGuildContractSetupUpdatePercentagePrepRepo,
            ISetupTalentDetailGetWGARepository SetupTalentDetailGetWGARepo)
        {
            _BLAutocomplete = BLAutoComplete;
            _SetupProductGuildContractSetupPercentageMgrRepo = SetupProductGuildContractSetupPercentageMgrRepo;
            _SetupProductGuildContractSetupPercentagePrepRepo = SetupProductGuildContractSetupPercentagePrepRepo;
            _SetupProductGuildContractSetupCalculationRepo = SetupProductGuildContractSetupCalculationRepo;
            _SetupProductGuildContractSetupGuildStatusRepo = SetupProductGuildContractSetupGuildStatusRepo;
            _SetupProductGuildContractSetupCalculationStatusRepo = SetupProductGuildContractSetupCalculationStatusRepo;
            _SetupProductGuildContractSetupR2MStatusRepo = SetupProductGuildContractSetupR2MStatusRepo;
            _SetupProductGuildContractSetupWorkingTableStatusRepo = SetupProductGuildContractSetupWorkingTableStatusRepo;
            _SetupProductGuildContractSetupUpdatePercentageMgrRepo = SetupProductGuildContractSetupUpdatePercentageMgrRepo;
            _SetupProductGuildContractSetupUpdatePercentagePrepRepo = SetupProductGuildContractSetupUpdatePercentagePrepRepo;
            _SetupTalentDetailGetWGARepo = SetupTalentDetailGetWGARepo;
        }

        public SetupProductGuildContractSetupEntity GetRecordDetail(SetupProductGuildContractSetupEntity searchContext, ExceptionMessage message)
        {
            SetupProductGuildContractSetupEntity ModelData = new SetupProductGuildContractSetupEntity();
            switch (searchContext.ActionType)
            {
                case "Mgr":
                    MainViewModel<GuildContractSetupPercentageEntity> GuildPercentageMgrEntity = _SetupProductGuildContractSetupPercentageMgrRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.GuildPercentageEntity = GuildPercentageMgrEntity.EntityList;
                    break;
                case "Prep":
                    MainViewModel<GuildContractSetupPercentageEntity> GuildPercentagePrepEntity = _SetupProductGuildContractSetupPercentagePrepRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.GuildPercentageEntity = GuildPercentagePrepEntity.EntityList;
                    break;
                default:
                    break;
            }
            string guildStakeholderRoleIds = "";
            ModelData.GuildPercentageEntity.ForEach(item =>
            {
                guildStakeholderRoleIds = guildStakeholderRoleIds + "~" + item.StakeholderRoleId;
                AutoCompleteItem autocompleteParameter = new AutoCompleteItem();
                autocompleteParameter.ItemValue = searchContext.ProductId;
                autocompleteParameter.ItemData = item.StakeholderRoleId;
                item.ContractList = _BLAutocomplete.GetContractGuildContractList(autocompleteParameter, message);
                bool checkNoObligation = false;
                if (item.ContractList.Count > 0)
                {
                    for (int j = 0; j < item.ContractList.Count; j++)
                    {
                        if (item.ContractList[j].ItemValue == item.ContractVersionId)
                        {
                            checkNoObligation = false;
                            break;
                        }
                        else
                            //checkNoObligation = !ModelData.GuildPercentageEntity[j].NoObligationIndicator ? false : true;
                            checkNoObligation = item.NoObligationIndicator  ? true : false;
                    }
                }
                item.NoObligationIndicator = (!item.NoObligationIndicator && checkNoObligation) ? checkNoObligation : item.NoObligationIndicator;
                if (item.LockIncludeIndicator != "Y" || item.NoObligationIndicator)
                    item.ContractList.Insert(0, new AutoCompleteItem { ItemValue = null, ItemData = "None" });
                AutoCompleteItem selectedItem = item.ContractList.Find(x => x.ItemValue == item.ContractVersionId);
                if (selectedItem != null)
                    item.SelectedContract = selectedItem.ItemData;
            });
            MainViewModel<GuildContractSetupCalculationEntity> GuildPercentageCalculationEntity = _SetupProductGuildContractSetupCalculationRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pguild_stk_role_id_str = searchContext.Mode == "Refresh" ? searchContext.GuildStakeholderRoleIds : guildStakeholderRoleIds }, message);
            ModelData.CalulationOptionsEntity = GuildPercentageCalculationEntity.EntityList;
            return ModelData;
        }

        public SetupProductGuildContractSetupEntity Update(SetupProductGuildContractSetupEntity updateEntity, ExceptionMessage message)
        {
            SetupProductGuildContractSetupEntity ModelData = new SetupProductGuildContractSetupEntity();
            if (updateEntity.Mode == "Refresh")
            {
                if (updateEntity.ActionType == "Mgr")
                    _SetupProductGuildContractSetupUpdatePercentageMgrRepo.SaveUpdateDeleteSPData(new { @Pproduct_id = updateEntity.ProductId, @pmin_rows_str = updateEntity.GuildRowString.ToDatabaseValue(), @Pcontract_market_id_str = updateEntity.ContractMarketIds.ToDatabaseValue() }, false, message);
                else
                    _SetupProductGuildContractSetupUpdatePercentagePrepRepo.SaveUpdateDeleteSPData(new { @Pproduct_id = updateEntity.ProductId, @pmin_rows_str = updateEntity.GuildRowString.ToDatabaseValue(), @Pcontract_market_id_str = updateEntity.ContractMarketIds.ToDatabaseValue() }, false, message);
                message.OutParam = GetRecordDetail(updateEntity, message);
            }
            else
                ValidateAndSaveRecords(updateEntity, message);
            return ModelData;
        }

        public void ValidateAndSaveRecords(SetupProductGuildContractSetupEntity updateEntity, ExceptionMessage message)
        {
            string finalStatus = "Y";
            int? GuildStatus = 1;
            string Error = "";
            string errorGuild = "";
            string GuildName = "";
            List<GuildContractSetupPercentageEntity> GuildPercentageMgrEntity = _SetupProductGuildContractSetupPercentageMgrRepo.GetSPData(new { @Pproduct_id = updateEntity.ProductId }, message).EntityList;
            if (GuildPercentageMgrEntity.Count > 0 && updateEntity.ActionType == "Mgr")
            {
                for (int i = 0; i < GuildPercentageMgrEntity.Count; i++)
                {
                    if (finalStatus == "Y")
                    {
                        if (!updateEntity.GuildPercentageEntity[i].CompleteIndicator)
                        {
                            string Status = "";
                            MainViewModel<SetupProductGuildContractSetupEntity> CalculationStatusEntity = _SetupProductGuildContractSetupCalculationStatusRepo.GetSPData(new { @product_id = updateEntity.ProductId, @guild = GuildPercentageMgrEntity[i].StakeholderRoleId.ToDatabaseValue() }, new { @Status = updateEntity.Status }, message);
                            List<object> outParamList = (List<object>)CalculationStatusEntity.Message.OutParam;
                            if (outParamList != null && outParamList.Count > 0)
                                Status = outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString();
                            if (Status == "Y")
                            {
                                message.UserMessages.Add("Error : Guild cannot be opened because of related calculations.");
                                finalStatus = "N";
                                goto done;
                            }
                        }
                        if (updateEntity.GuildPercentageEntity[i].CompleteIndicator && GuildStatus != 2)
                        {
                            int? Status = null;
                            MainViewModel<SetupProductGuildContractSetupEntity> R2MStatusEntity = _SetupProductGuildContractSetupR2MStatusRepo.GetSPData(new { @PProduct_id = updateEntity.ProductId, @PGuild = GuildPercentageMgrEntity[i].StakeholderRoleId.ToDatabaseValue() }, new { @status = updateEntity.Status, @GuildName = updateEntity.GuildName }, message);
                            List<object> outParamList = (List<object>)R2MStatusEntity.Message.OutParam;
                            if (outParamList != null && outParamList.Count > 0)
                            {
                                Status = Convert.ToInt32(outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString());
                                GuildName = outParamList[1].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[1]).ToString();
                            }
                            if (Status == 1)
                            {
                                errorGuild = errorGuild == "" ? GuildName : errorGuild + ", " + GuildName;
                                GuildStatus = Status;
                                Error = "R2M Error";
                            }
                            else if (Status == 2)
                            {
                                GuildStatus = Status;
                                Error = "Talent Error";
                                finalStatus = "N";
                                goto done;
                            }
                        }
                        if (GuildPercentageMgrEntity[i].GuildName.Trim() == "WGA")
                        {
                            ExceptionMessage exceptionMessage = new ExceptionMessage();
                            exceptionMessage.UserIdentity = message.UserIdentity;
                            if (updateEntity.GuildPercentageEntity[i].CompleteIndicator)
                            {
                                try
                                {
                                    _SetupTalentDetailGetWGARepo.GetSPDataSet(new { @Pproduct_id = updateEntity.ProductId }, false, exceptionMessage);
                                }
                                catch
                                {
                                    for (int j = 0; j < exceptionMessage.UserMessages.Count - 1; j++)
                                        message.UserMessages.Add("Error : " + exceptionMessage.UserMessages[j]);
                                    finalStatus = "N";
                                    goto done;
                                }
                            }
                        }
                        if (updateEntity.GuildPercentageEntity[i].CompleteIndicator)
                        {
                            string Status = "";
                            MainViewModel<SetupProductGuildContractSetupEntity> WorkingTableStatusEntity = _SetupProductGuildContractSetupWorkingTableStatusRepo.GetSPData(new { @product_id = updateEntity.ProductId, @guild_stk_role_id = GuildPercentageMgrEntity[i].StakeholderRoleId.ToDatabaseValue() }, new { @Status = updateEntity.Status }, message);
                            List<object> outParamList = (List<object>)WorkingTableStatusEntity.Message.OutParam;
                            if (outParamList != null && outParamList.Count > 0)
                                Status = outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString();
                            if (Status == "Y")
                            {
                                string guildName = (!string.IsNullOrEmpty(GuildPercentageMgrEntity[i].GuildName.ToString())) ? GuildPercentageMgrEntity[i].GuildName.ToString().Trim() : string.Empty;
                                message.UserMessages.Add("Error : " + guildName + " can not be completed because the talents exist in working table for the guild.");
                                finalStatus = "N";
                                goto done;
                            }
                        }
                    }
                }
            }
        done:
            if (finalStatus == "Y")
            {
                if (updateEntity.ActionType == "Mgr")
                    _SetupProductGuildContractSetupUpdatePercentageMgrRepo.SaveUpdateDeleteSPData(new { @Pproduct_id = updateEntity.ProductId, @pmin_rows_str = updateEntity.GuildRowString.ToDatabaseValue(), @Pcontract_market_id_str = updateEntity.ContractMarketIds.ToDatabaseValue() }, false, message);
                else
                    _SetupProductGuildContractSetupUpdatePercentagePrepRepo.SaveUpdateDeleteSPData(new { @Pproduct_id = updateEntity.ProductId, @pmin_rows_str = updateEntity.GuildRowString.ToDatabaseValue(), @Pcontract_market_id_str = updateEntity.ContractMarketIds.ToDatabaseValue() }, false, message);
            }
            if (GuildStatus == 1)
            {
                if (Error == "R2M Error")
                    message.UserMessages.Add("WARNING : Total R2M Allocation Percentages for " + errorGuild + " are outside the Threshhold Percentages.");
            }
            if (GuildStatus == 2)
            {
                if (Error == "Talent Error")
                    message.UserMessages.Add("Error : " + GuildName + " cannot be COMPLETED due to no talents. Please add talents and retry.");
            }
            if (message.UserMessages.Count == 1 && message.UserMessages[0].Contains("WARNING") && message.Status)
                message.UserMessages.Add(BusinessUtilities.msgRecordUpdatedSuccessfully);
            else if (message.UserMessages.Count > 0)
                message.Fail();
        }
    }
    #endregion

    #region Copy Setup
    public class BLSetupProductCopySetup : IBLSetupProductCopySetup
    {
        private readonly ISetupProductCopySetupGuildListRepository _SetupProductCopySetupGuildListRepo;
        private readonly ISetupProductCopySetupEpisodeListRepository _SetupProductCopySetupEpisodeListRepo;
        private readonly ISetupProductCopySetupAUDRepository _SetupProductCopySetupAUDRepo;

        public BLSetupProductCopySetup(ISetupProductCopySetupGuildListRepository SetupProductCopySetupGuildListRepo,
            ISetupProductCopySetupEpisodeListRepository SetupProductCopySetupEpisodeListRepo,
            ISetupProductCopySetupAUDRepository SetupProductCopySetupAUDRepo
           )
        {
            _SetupProductCopySetupGuildListRepo = SetupProductCopySetupGuildListRepo;
            _SetupProductCopySetupEpisodeListRepo = SetupProductCopySetupEpisodeListRepo;
            _SetupProductCopySetupAUDRepo = SetupProductCopySetupAUDRepo;
        }

        public SetupProductCopySetupEntity GetRecordDetail(SetupProductCopySetupEntity searchContext, ExceptionMessage message)
        {
            SetupProductCopySetupEntity ModelData = new SetupProductCopySetupEntity();
            MainViewModel<SetupProductCopySetupGuildEntity> GuildEntity = _SetupProductCopySetupGuildListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
            ModelData.SetupProductCopySetupGuildList = GuildEntity.EntityList;
            MainViewModel<SetupProductCopySetupEpisodeEntity> EpisodeEntity = _SetupProductCopySetupEpisodeListRepo.GetSPData(new { @product_id = searchContext.ProductId }, message);
            ModelData.SetupProductCopySetupEpisodeList = EpisodeEntity.EntityList;
            return ModelData;
        }

        public List<SetupProductCopySetupEntity> GetRecordList(SetupProductCopySetupEntity searchContext, ExceptionMessage message)
        {
            return _SetupProductCopySetupAUDRepo.GetSPData(new
            {
                @Pfrom_product_id = searchContext.ProductId,
                @Pproduct_str = searchContext.ProductString,
                @Pguild_str = searchContext.GuildString
            }, false, message).EntityList;
        }
    }
    #endregion

    #region Season
    public class BLSetupProductSeason : IBLSetupProductSeason
    {
        private readonly ISetupProductViewEpisodeListRepository _SetupProductViewEpisodeListRepository;
        private readonly ISetupProductSeasonCompleteRepository _SetupProductSeasonCompleteRepository;

        public BLSetupProductSeason(ISetupProductViewEpisodeListRepository SetupProductViewEpisodeListRepository, ISetupProductSeasonCompleteRepository SetupProductSeasonCompleteRepository)
        {
            _SetupProductViewEpisodeListRepository = SetupProductViewEpisodeListRepository;
            _SetupProductSeasonCompleteRepository = SetupProductSeasonCompleteRepository;
        }

        public List<SetupProductViewEpisodeEntity> GetRecordList(SetupProductSeasonEntity searchContext, ExceptionMessage message)
        {
            return _SetupProductViewEpisodeListRepository.GetSPData(new { @pproduct_id = searchContext.ProductId, @plevel_ind = searchContext.LevelIndicator }, false, message, false).EntityList;
        }

        public SetupProductSeasonEntity Update(SetupProductSeasonEntity updateEntity, ExceptionMessage message)
        {
            return _SetupProductSeasonCompleteRepository.SaveUpdateDeleteSPData(new { @PProduct_id = updateEntity.ProductId, @close_guilds = 1, @pguild_role_id = DBNull.Value }, true, message).Entity;
        }
    }
    #endregion
}

