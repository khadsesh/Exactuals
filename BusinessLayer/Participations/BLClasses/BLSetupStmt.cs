using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    #region Setup Stmt Main
    public class BLSetupStmt : IBLSetupStmt
    {
        private readonly ISetupStmtSelectionRangeDetailsRepository _SetupStmtSelectionRangeDetailsRepo;
        private readonly ISetupStmtSelectionRangeAUDRepository _SetupStmtSelectionRangeAUDRepo;
        private readonly ISetupStmtIncludeExcludeDetailsRepository _SetupStmtIncludeExcludeDetailsRepo;
        private readonly ISetupStmtIncludeExcludeAUDRepository _SetupStmtIncludeExcludeAUDRepo;
        private IStmtDocumentAssignDetailRepository _StmtDocumentAssignDetailRepo;
        private IStmtDocumentUnAssignDetailRepository _StmtDocumentUnAssignDetailRepo;
        private IStmtDocumentAssignRemoveUpdateRepository _StmtDocumentAssignRemoveUpdateRepo;
        private readonly ISetupAdjustmenDocumentSelectionOverriddenRepository _SetupAdjustmenDocumentSelectionOverriddenRepo;
        private readonly ISetupAdjustmentDocumentSelectionStmtDocumentRepository _SetupAdjustmentDocumentSelectionStmtDocumentRepo;
        public BLSetupStmt(ISetupStmtSelectionRangeDetailsRepository SetupStmtSelectionRangeDetailsRepo,
            ISetupStmtSelectionRangeAUDRepository SetupStmtSelectionRangeAUDRepo,
            ISetupStmtIncludeExcludeDetailsRepository SetupStmtIncludeExcludeDetailsRepo,
            ISetupStmtIncludeExcludeAUDRepository SetupStmtIncludeExcludeAUDRepo, IStmtDocumentAssignDetailRepository StmtDocumentAssignDetailRepo
            , IStmtDocumentUnAssignDetailRepository StmtDocumentUnAssignDetailRepo
            , IStmtDocumentAssignRemoveUpdateRepository StmtDocumentAssignRemoveUpdateRepo,
            ISetupAdjustmenDocumentSelectionOverriddenRepository SetupAdjustmenDocumentSelectionOverriddenRepo,
            ISetupAdjustmentDocumentSelectionStmtDocumentRepository SetupAdjustmentDocumentSelectionStmtDocumentRepo)
        {
            _SetupStmtSelectionRangeDetailsRepo = SetupStmtSelectionRangeDetailsRepo;
            _SetupStmtSelectionRangeAUDRepo = SetupStmtSelectionRangeAUDRepo;
            _SetupStmtIncludeExcludeDetailsRepo = SetupStmtIncludeExcludeDetailsRepo;
            _SetupStmtIncludeExcludeAUDRepo = SetupStmtIncludeExcludeAUDRepo;
            _StmtDocumentAssignDetailRepo = StmtDocumentAssignDetailRepo;
            _StmtDocumentUnAssignDetailRepo = StmtDocumentUnAssignDetailRepo;
            _StmtDocumentAssignRemoveUpdateRepo = StmtDocumentAssignRemoveUpdateRepo;
            _SetupAdjustmenDocumentSelectionOverriddenRepo = SetupAdjustmenDocumentSelectionOverriddenRepo;
            _SetupAdjustmentDocumentSelectionStmtDocumentRepo = SetupAdjustmentDocumentSelectionStmtDocumentRepo;
        }

        public SetupStmtEntity GetRecordDetail(SetupStmtEntity searchContext, ExceptionMessage message)
        {
            SetupStmtEntity ModelData = new SetupStmtEntity();
            switch (searchContext.NodeType)
            {
                case "PROD":
                    break;
                case "SEL":
                    break;
                case "STMT":
                    break;
                case "STMTDET":
                    break;
                case "PROSEARCH":
                    break;
                case "SELDET":
                    break;
                case "EXC":
                    MainViewModel<SetupStmtIncludeExcludeEntity> SetupStmtIncludeExcludeEntity = _SetupStmtIncludeExcludeDetailsRepo.GetSPData(new { @Pexclude_id = searchContext.NodeId1, @Pversion_id = searchContext.NodeParentId1 }, true, message, true);
                    ModelData.SetupStmtIncludeExcludeEntity = SetupStmtIncludeExcludeEntity.EntityList != null ? SetupStmtIncludeExcludeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXECDET":
                    break;
                case "EXECHV":
                    break;
                case "SELE":
                    MainViewModel<SetupStmtSelectionRangeEntity> SetupStmtSelectionRangeEntity = _SetupStmtSelectionRangeDetailsRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Prange_id = searchContext.NodeId1 }, true, message, true);
                    ModelData.SetupStmtSelectionRangeEntity = SetupStmtSelectionRangeEntity.EntityList != null ? SetupStmtSelectionRangeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "SDOC":
                    MainViewModel<DocumentBaseEntity> AssignedDoclst = _StmtDocumentAssignDetailRepo.GetSPData(new { @Pstmt_id = searchContext.NodeParentId1, @Pday_id = searchContext.DayId }, false, message, true);
                    MainViewModel<DocumentBaseEntity> UnAssignedDoclst = _StmtDocumentUnAssignDetailRepo.GetSPData(new { @Pstmt_id = searchContext.NodeParentId1, @Pday_id = searchContext.DayId }, false, message, true);
                    ModelData.StmtDocumentEntity = new StmtDocumentEntity();
                    ModelData.StmtDocumentEntity.AssignedDocList = AssignedDoclst.EntityList;
                    ModelData.StmtDocumentEntity.UnAssignedDocList = UnAssignedDoclst.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(SetupStmtEntity newEntity, ExceptionMessage message)
        {
            switch (newEntity.NodeType)
            {
                case "PROD":
                    break;
                case "SEL":
                    break;
                case "STMT":
                    break;
                case "STMTDET":
                    break;
                case "PROSEARCH":
                    break;
                case "SELDET":
                    break;
                case "EXC":
                    _SetupStmtIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "EXECDET":
                    break;
                case "EXECHV":
                    break;
                case "SELE":
                    _SetupStmtSelectionRangeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "SDOC":
                    HandleStmtDocumentAssignRemove(newEntity, message);
                    break;
                default:
                    break;
            }
        }

        public SetupStmtEntity Update(SetupStmtEntity updateEntity, ExceptionMessage message)
        {
            SetupStmtEntity ModelData = new SetupStmtEntity();
            switch (updateEntity.NodeType)
            {
                case "PROD":
                    break;
                case "SEL":
                    break;
                case "STMT":
                    break;
                case "STMTDET":
                    break;
                case "PROSEARCH":
                    break;
                case "SELDET":
                    break;
                case "EXC":
                    MainViewModel<SetupStmtIncludeExcludeEntity> SetupStmtIncludeExcludeEntity = _SetupStmtIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.SetupStmtIncludeExcludeEntity = SetupStmtIncludeExcludeEntity.EntityList != null ? SetupStmtIncludeExcludeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXECDET":
                    break;
                case "EXECHV":
                    break;
                case "SELE":
                    MainViewModel<SetupStmtSelectionRangeEntity> SetupStmtSelectionRangeEntity = _SetupStmtSelectionRangeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.SetupStmtSelectionRangeEntity = SetupStmtSelectionRangeEntity.EntityList != null ? SetupStmtSelectionRangeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "SDOC":
                    HandleStmtDocumentAssignRemove(updateEntity, message);
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public SetupStmtEntity Delete(SetupStmtEntity updateEntity, ExceptionMessage message)
        {
            SetupStmtEntity ModelData = new SetupStmtEntity();
            switch (updateEntity.NodeType)
            {
                case "PROD":
                    break;
                case "SEL":
                    break;
                case "STMT":
                    break;
                case "STMTDET":
                    break;
                case "PROSEARCH":
                    break;
                case "SELDET":
                    break;
                case "EXC":
                    MainViewModel<SetupStmtIncludeExcludeEntity> SetupStmtIncludeExcludeEntity = _SetupStmtIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.SetupStmtIncludeExcludeEntity = SetupStmtIncludeExcludeEntity.EntityList != null ? SetupStmtIncludeExcludeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXECDET":
                    break;
                case "EXECHV":
                    break;
                case "SELE":
                    MainViewModel<SetupStmtSelectionRangeEntity> SetupStmtSelectionRangeEntity = _SetupStmtSelectionRangeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.SetupStmtSelectionRangeEntity = SetupStmtSelectionRangeEntity.EntityList != null ? SetupStmtSelectionRangeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "SDOC":
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(SetupStmtEntity newEntity, char v)
        {
            object objparams = new object();
            switch (newEntity.NodeType)
            {
                case "PROD":
                    break;
                case "SEL":
                    break;
                case "STMT":
                    break;
                case "STMTDET":
                    break;
                case "PROSEARCH":
                    break;
                case "SELDET":
                    break;
                case "EXC":
                    objparams = new
                    {
                        @Pexclude_id = newEntity.NodeId1,
                        @PCall_type = newEntity.SetupStmtIncludeExcludeEntity.CalledFrom,
                        @Pexclude_desc = newEntity.SetupStmtIncludeExcludeEntity.ExcludeDescription,
                        @Pstmt_id = newEntity.StatementId,
                        @Prow_nbr = newEntity.SetupStmtIncludeExcludeEntity.RowNumber,
                        @Pcolumn_nbr = newEntity.SetupStmtIncludeExcludeEntity.ColumnNumber,
                        @Pversion_id = newEntity.SetupStmtIncludeExcludeEntity.VersionId,
                        @Pproduct_id = newEntity.SetupStmtIncludeExcludeEntity.ProductId,
                        @Psource_cd = newEntity.SetupStmtIncludeExcludeEntity.SourceCode,
                        @Pterr_cd = newEntity.SetupStmtIncludeExcludeEntity.TerritoryCode,
                        @Pr2m_group_cd = newEntity.SetupStmtIncludeExcludeEntity.R2mGroupCode,
                        @contract_id = newEntity.ContractId,
                        @Pinclude_ind = newEntity.SetupStmtIncludeExcludeEntity.IncludeIndicator,
                        @Pperiod_from_dt = newEntity.SetupStmtIncludeExcludeEntity.PeriodfromDate,
                        @Pperiod_to_date = newEntity.SetupStmtIncludeExcludeEntity.PeriodtoDate,
                        @Pvideo_ind = newEntity.SetupStmtIncludeExcludeEntity.VideoIndicator,
                        @Pstg_label_cd = newEntity.SetupStmtIncludeExcludeEntity.StgLabelCode,
                        @Pdata_origin_source_cd = newEntity.SetupStmtIncludeExcludeEntity.DataOriginSourceCode,
                        @Pcoll_type_cd = newEntity.SetupStmtIncludeExcludeEntity.CollectionTypeCode,
                        @Prev_type_cd = newEntity.SetupStmtIncludeExcludeEntity.RevenueTypeCode,
                        @Pdist_channel_id = newEntity.SetupStmtIncludeExcludeEntity.DistChannelId,
                        @Pselection_id = newEntity.SetupStmtIncludeExcludeEntity.SelectionId,
                        @Plabel_cd = newEntity.SetupStmtIncludeExcludeEntity.LabelCode,
                        @Pdata_origin_cd = newEntity.SetupStmtIncludeExcludeEntity.DataOriginCode,
                        @Paction = v
                    };
                    break;
                case "EXECDET":
                    break;
                case "EXECHV":
                    break;
                case "SELE":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StatementId,
                        @Prange_id = newEntity.NodeId1,
                        @Pprod_nbr_type = newEntity.SetupStmtSelectionRangeEntity.ProductNumberType,
                        @Pfrom_product_nbr = newEntity.SetupStmtSelectionRangeEntity.FromProductNumber,
                        @Pto_product_nbr = newEntity.SetupStmtSelectionRangeEntity.ToProductNumber,
                        @PAction = v
                    };
                    break;
                case "SDOC":
                    break;
                default:
                    break;
            }
            return objparams;
        }

        private void HandleStmtDocumentAssignRemove(SetupStmtEntity newEntity, ExceptionMessage message)
        {
            int MaxLength = newEntity.StmtDocumentEntity.AssignedDocList.Count > newEntity.StmtDocumentEntity.UnAssignedDocList.Count ? newEntity.StmtDocumentEntity.AssignedDocList.Count : newEntity.StmtDocumentEntity.UnAssignedDocList.Count;
            object objparams;
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Pstmt_id = newEntity.NodeParentId1,
                    @Pday_id = newEntity.DayId,
                    @Preset_ind = newEntity.StmtDocumentEntity.ResetIndicator ? 1 : 0,
                    @Pstmt_document_cd_AS = (newEntity.StmtDocumentEntity.AssignedDocList.Count - 1) >= i ? newEntity.StmtDocumentEntity.AssignedDocList[i].DocumentId.ToString() : null,
                    @Pstmt_document_cd_UA = (newEntity.StmtDocumentEntity.UnAssignedDocList.Count - 1) >= i ? newEntity.StmtDocumentEntity.UnAssignedDocList[i].DocumentId.ToString() : null,
                };
                _StmtDocumentAssignRemoveUpdateRepo.SaveUpdateDeleteSPData(objparams, false, message);
            }
        }

        public SetupDocumentSelectionEntity GetDocumentSelectionOverridden(SetupDocumentSelectionEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupDocumentSelectionEntity> ModelData = _SetupAdjustmenDocumentSelectionOverriddenRepo.GetSPData(new
            {
                @Pstmt_id = searchContext.StmtId,
                @Pday_id = searchContext.DayId,
            }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public SetupDocumentSelectionEntity UpdateStmtDocumentPeriod(SetupDocumentSelectionEntity updateEntity, ExceptionMessage message)
        {
            return _SetupAdjustmentDocumentSelectionStmtDocumentRepo.SaveUpdateDeleteSPData(new
            {
                @Pstmt_id = updateEntity.StmtId,
                @Pday_id = updateEntity.DayId,
                @Preset_ind = updateEntity.ResetIndicator,
            }, false, message).Entity;
        }
    }

    public class BLSetupStmtSearch : IBLSetupStmtSearch
    {
        private readonly ISetupStmtSearchRepository _SetupStmtSearchRepo;

        public BLSetupStmtSearch(ISetupStmtSearchRepository SetupStmtSearchRepo)
        {
            _SetupStmtSearchRepo = SetupStmtSearchRepo;
        }
        public List<SetupStmtSearchEntity> GetRecordList(SetupStmtSearchEntity searchContext, ExceptionMessage message)
        {
            return _SetupStmtSearchRepo.GetSPData(new
            {
                @part_dept_cd = searchContext.ParticipantDepartmentCode,
                @cont_group_desc = searchContext.ContractGroupDescription,
                @stk_role_id = searchContext.StakeholderRoleId,
                @job_category_cd = searchContext.JobCategoryCode,
                @deal_type_cd = searchContext.DealTypeCode,
                @stmt_type_cd = searchContext.StatementmtTypeCode,
                @cont_number_desc = searchContext.ContractNumberDescription
            }, true, message).EntityList;
        }
    }

    public class BLSetupStmtHierarchy : IBLSetupStmtHierarchy
    {
        private readonly ISetupStmtHierarchyRepository _SetupStmtHierarchyRepo;

        public BLSetupStmtHierarchy(ISetupStmtHierarchyRepository SetupStmtHierarchyRepo)
        {
            _SetupStmtHierarchyRepo = SetupStmtHierarchyRepo;
        }

        public List<SetupStmtHierarchyTreeModel> GetRecordList(SetupStmtHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            return _SetupStmtHierarchyRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Pstmt_id = searchContext.StatementId }, true, message).EntityList;
        }
    }
    #endregion

    #region Stmt Item Hierarchy 
    public class BLSetupStmtItemHierarchy : IBLSetupStmtItemHierarchy
    {
        private readonly ISetupStmtItemHierContractDetailRepository _SetupStmtItemHierContractDetailRepo;
        private readonly ISetupStmtItemHierContractAUDRepository _SetupStmtItemHierContractAUDRepo;
        private readonly ISetupStmtItemHierCalcGrossPartDetailRepository _SetupStmtItemHierCalcGrossPartDetailRepo;
        private readonly ISetupStmtItemHierCalcGrossPartAUDRepository _SetupStmtItemHierCalcGrossPartAUDRepo;
        private readonly ISetupStmtItemHierBonusDetailRepository _SetupStmtItemHierBonusDetailRepo;
        private readonly ISetupStmtItemHierBonusAUDRepository _SetupStmtItemHierBonusAUDRepo;
        private readonly ISetupStmtItemHierHomeVideoRoyaltyDetailRepository _SetupStmtItemHierHomeVideoRoyaltyDetailRepo;
        private readonly ISetupStmtItemHierHomeVideoRoyaltyAUDRepository _SetupStmtItemHierHomeVideoRoyaltyAUDRepo;
        private readonly ISetupStmtItemHierHomeVideoRoyaltyItemListRepository _SetupStmtItemHierHomeVideoRoyaltyItemListRepo;
        private readonly ISetupStmtItemHierAssignItemRepository _SetupStmtItemHierAssignItemRepo;
        private readonly ISetupStmtItemHierCalculateResidualsDetailRepository _SetupStmtItemHierCalculateResidualsDetailRepo;
        private readonly ISetupStmtItemHierCalculateResidualsAUDRepository _SetupStmtItemHierCalculateResidualsAUDRepo;
        private readonly ISetupStmtItemHierGetCellDetailRepository _SetupStmtItemHierGetCellDetailRepo;
        private readonly ISetupStmtItemHierGetCellAUDRepository _SetupStmtItemHierGetCellAUDRepo;
        private readonly ISetupStmtItemHierExpressionDetailRepository _SetupStmtItemHierExpressionDetailRepo;
        private readonly ISetupStmtItemHierExpressionValidateRepository _SetupStmtItemHierExpressionValidateRepo;
        private readonly ISetupStmtItemHierExpressionAUDRepository _SetupStmtItemHierExpressionAUDRepository;
        private readonly ISetupStmtItemHierCalculateTermsDealShareDetailRepository _SetupStmtItemHierCalculateTermsDealShareDetailRepo;
        private readonly ISetupStmtItemHierCalculateTermsDealShareAUDRepository _SetupStmtItemHierCalculateTermsDealShareAUDRepo;
        private readonly ISetupStmtItemHierDueDetailRepository _SetupStmtItemHierDueDetailRepo;
        private readonly ISetupStmtItemHierDueAUDRepository _SetupStmtItemHierDueAUDRepo;
        private readonly ISetupStmtItemHierCalcFeeDetailRepository _SetupStmtItemHierCalcFeeDetailRepo;
        private readonly ISetupStmtItemHierCalcFeeAUDRepository _SetupStmtItemHierCalcFeeAUDRepo;
        private readonly ISetupStmtItemHierFeesListRepository _SetupStmtItemHierFeesListRepo;
        private readonly ISetupStmtItemHierFeesDetailRepository _SetupStmtItemHierFeesDetailRepo;
        private readonly ISetupStmtItemHierFeesHeaderRepository _SetupStmtItemHierFeesHeaderRepo;
        private readonly ISetupStmtItemHierFeesAUDRepository _SetupStmtItemHierFeesAUDRepo;
        private readonly ISetupStmtItemHierFeesReplaceRepository _SetupStmtItemHierFeesReplaceRepo;
        private readonly ISetupStmtItemHierCopyItemGetStmtListRepository _SetupStmtItemHierCopyItemGetStmtListRepo;
        private readonly ISetupStmtItemHierCopyAttributeUpdateRepository _SetupStmtItemHierCopyAttributeUpdateRepo;
        private readonly ISetupStmtItemHierCopyItemRepository _SetupStmtItemHierCopyItemRepository;
        private readonly ISetupStmtItemHierCopyItemUpdateRepository _SetupStmtItemHierCopyItemUpdateRepository;
        private readonly ISetupStmtItemHierDrillDownHeaderRepository _SetupStmtItemHierDrillDownHeaderRepo;
        private readonly ISetupStmtItemHierDrillDownDetailRepository _SetupStmtItemHierDrillDownDetailRepo;
        private readonly ISetupStmtItemHierDrillDownExtractRepository _SetupStmtItemHierDrillDownExtractRepo;
        private readonly ISetupStmtItemHierDrillDownExtractDetailRepository _SetupStmtItemHierDrillDownExtractDetailRepo;
        private readonly ISetupStmtItemHierCalculateProductionCostInterestDetailRepository _SetupStmtItemHierCalculateProductionCostInterestDetailRepo;
        private readonly ISetupStmtItemHierCalculateProductionCostInterestAUDRepository _SetupStmtItemHierCalculateProductionCostInterestAUDRepo;
        private readonly ISetupStmtItemHierCalculateProductionCostInterestDetailAddRepository _SetupStmtItemHierCalculateProductionCostInterestDetailAddRepo;
        private readonly ISetupStmtItemHierMinMaxDetailRepository _SetupStmtItemHierMinMaxDetailRepo;
        private readonly ISetupStmtItemHierMinMaxAUDRepository _SetupStmtItemHierMinMaxAUDRepo;
        private readonly ISetupStmtItemHierAdjustmentItemDetailRepository _SetupStmtItemHierAdjustmentItemDetailRepo;
        private readonly ISetupStmtItemHierAdjustmentItemDetailAUDRepository _SetupStmtItemHierAdjustmentItemDetailAUDRepo;
        private readonly ISetupStmtItemHierEventDetailRepository _SetupStmtItemHierEventDetailRepo;
        private readonly ISetupStmtItemHierEventAUDRepository _SetupStmtItemHierEventAUDRepo;
        private readonly ISetupStmtItemHierMinMaxAllocationsAUDRepository _SetupStmtItemHierMinMaxAllocationsAUDRepo;
        private readonly ISetupStmtItemHierMinMaxAllocationsDetailRepository _SetupStmtItemHierMinMaxAllocationsDetailRepo;
        private readonly ISetupStmtItemHierAdvanceDetailRepository _SetupStmtItemHierAdvanceDetailRepo;
        private readonly ISetupStmtItemHierAdvanceAUDRepository _SetupStmtItemHierAdvanceAUDRepo;
        private readonly ISetupStmtItemHierTotalAUDRepository _SetupStmtItemHierTotalAUDRepo;
        private readonly ISetupStmtItemHierTotalDetailRepository _SetupStmtItemHierTotalDetailRepo;
        private readonly ISetupStmtItemHierTotalAvailableRepository _SetupStmtItemHierTotalAvailableRepo;
        private readonly ISetupStmtItemHierRecoupableStmtAssignRepository _SetupStmtItemHierRecoupableStmtAssignRepo;
        private readonly ISetupStmtItemHierRecoupableStmtDetailRepository _SetupStmtItemHierRecoupableStmtDetailRepo;
        private readonly ISetupStmtItemHierRecoupableStmtAUDRepository _SetupStmtItemHierRecoupableStmtAUDRepo;
        private readonly ISetupStmtItemHierRecoupableStmtListRepository _SetupStmtItemHierRecoupableStmtListRepo;
        private readonly ISetupStmtItemHierItemDeletionListRepository _SetupStmtItemHierItemDeletionListRepo;
        private readonly ISetupStmtItemHierRoyaltyItemsDetailRepository _SetupStmtItemHierRoyaltyItemsDetailRepo;
        private readonly ISetupStmtItemHierRoyaltyItemsAUDRepository _SetupStmtItemHierRoyaltyItemsAUDRepo;

        public BLSetupStmtItemHierarchy(ISetupStmtItemHierContractDetailRepository SetupStmtItemHierContractDetailRepo, ISetupStmtItemHierContractAUDRepository SetupStmtItemHierContractAUDRepo,
        ISetupStmtItemHierCalcGrossPartDetailRepository SetupStmtItemHierCalcGrossPartDetailRepo, ISetupStmtItemHierCalcGrossPartAUDRepository SetupStmtItemHierCalcGrossPartAUDRepo,
        ISetupStmtItemHierHomeVideoRoyaltyDetailRepository SetupStmtItemHierHomeVideoRoyaltyDetailRepo, ISetupStmtItemHierHomeVideoRoyaltyAUDRepository SetupStmtItemHierHomeVideoRoyaltyAUDRepo,
        ISetupStmtItemHierHomeVideoRoyaltyItemListRepository SetupStmtItemHierHomeVideoRoyaltyItemListRepo,
        ISetupStmtItemHierAssignItemRepository SetupStmtItemHierAssignItemRepo,
        ISetupStmtItemHierCalculateResidualsDetailRepository SetupStmtItemHierCalculateResidualsDetailRepo, ISetupStmtItemHierCalculateResidualsAUDRepository SetupStmtItemHierCalculateResidualsAUDRepo,
        ISetupStmtItemHierBonusDetailRepository SetupStmtItemHierBonusDetailRepo, ISetupStmtItemHierBonusAUDRepository SetupStmtItemHierBonusAUDRepo,
        ISetupStmtItemHierGetCellDetailRepository SetupStmtItemHierGetCellDetailRepo, ISetupStmtItemHierGetCellAUDRepository SetupStmtItemHierGetCellAUDRepo,
        ISetupStmtItemHierExpressionDetailRepository SetupStmtItemHierExpressionDetailRepo, ISetupStmtItemHierExpressionValidateRepository SetupStmtItemHierExpressionValidateRepo, ISetupStmtItemHierExpressionAUDRepository SetupStmtItemHierExpressionAUDRepo, ISetupStmtItemHierCalculateTermsDealShareDetailRepository SetupStmtItemHierCalculateTermsDealShareDetailRepo, ISetupStmtItemHierCalculateTermsDealShareAUDRepository SetupStmtItemHierCalculateTermsDealShareAUDRepo,
        ISetupStmtItemHierDueDetailRepository SetupStmtItemHierDueDetailRepo, ISetupStmtItemHierDueAUDRepository SetupStmtItemHierDueAUDRepo,
        ISetupStmtItemHierCalcFeeDetailRepository SetupStmtItemHierCalcFeeDetailRepo, ISetupStmtItemHierCalcFeeAUDRepository SetupStmtItemHierCalcFeeAUDRepo,
        ISetupStmtItemHierFeesListRepository SetupStmtItemHierFeesListRepo, ISetupStmtItemHierFeesDetailRepository SetupStmtItemHierFeesDetailRepo, ISetupStmtItemHierFeesHeaderRepository SetupStmtItemHierFeesHeaderRepo, ISetupStmtItemHierFeesAUDRepository SetupStmtItemHierFeesAUDRepo, ISetupStmtItemHierFeesReplaceRepository SetupStmtItemHierFeesReplaceRepo,
        ISetupStmtItemHierCopyItemGetStmtListRepository SetupStmtItemHierCopyItemGetStmtListRepo, ISetupStmtItemHierCopyAttributeUpdateRepository SetupStmtItemHierCopyAttributeUpdateRepo,
        ISetupStmtItemHierCopyItemRepository SetupStmtItemHierCopyItemRepository, ISetupStmtItemHierCopyItemUpdateRepository SetupStmtItemHierCopyItemUpdateRepository,
        ISetupStmtItemHierDrillDownHeaderRepository SetupStmtItemHierDrillDownHeaderRepo, ISetupStmtItemHierDrillDownDetailRepository SetupStmtItemHierDrillDownDetailRepo,
        ISetupStmtItemHierDrillDownExtractRepository SetupStmtItemHierDrillDownExtractRepo, ISetupStmtItemHierDrillDownExtractDetailRepository SetupStmtItemHierDrillDownExtractDetailRepo,
        ISetupStmtItemHierCalculateProductionCostInterestDetailRepository SetupStmtItemHierCalculateProductionCostInterestDetailRepo, ISetupStmtItemHierCalculateProductionCostInterestAUDRepository SetupStmtItemHierCalculateProductionCostInterestAUDRepo,
        ISetupStmtItemHierCalculateProductionCostInterestDetailAddRepository SetupStmtItemHierCalculateProductionCostInterestDetailAddRepo,
        ISetupStmtItemHierMinMaxDetailRepository SetupStmtItemHierMinMaxDetailRepo, ISetupStmtItemHierMinMaxAUDRepository SetupStmtItemHierMinMaxAUDRepo,
        ISetupStmtItemHierAdjustmentItemDetailRepository SetupStmtItemHierAdjustmentItemDetailRepo, ISetupStmtItemHierAdjustmentItemDetailAUDRepository SetupStmtItemHierAdjustmentItemDetailAUDRepo,
        ISetupStmtItemHierEventDetailRepository SetupStmtItemHierEventDetailRepo, ISetupStmtItemHierEventAUDRepository SetupStmtItemHierEventAUDRepo,
        ISetupStmtItemHierMinMaxAllocationsAUDRepository SetupStmtItemHierMinMaxAllocationsAUDRepo, ISetupStmtItemHierMinMaxAllocationsDetailRepository SetupStmtItemHierMinMaxAllocationsDetailRepo,
        ISetupStmtItemHierAdvanceDetailRepository SetupStmtItemHierAdvanceDetailRepo, ISetupStmtItemHierAdvanceAUDRepository SetupStmtItemHierAdvanceAUDRepo,
        ISetupStmtItemHierTotalAUDRepository SetupStmtItemHierTotalAUDRepo, ISetupStmtItemHierTotalDetailRepository SetupStmtItemHierTotalDetailRepo,
        ISetupStmtItemHierTotalAvailableRepository SetupStmtItemHierTotalAvailableRepo, ISetupStmtItemHierRecoupableStmtAssignRepository SetupStmtItemHierRecoupableStmtAssignRepo, ISetupStmtItemHierRecoupableStmtDetailRepository SetupStmtItemHierRecoupableStmtDetailRepo, ISetupStmtItemHierRecoupableStmtAUDRepository SetupStmtItemHierRecoupableStmtAUDRepo, ISetupStmtItemHierRecoupableStmtListRepository SetupStmtItemHierRecoupableStmtListRepo,
        ISetupStmtItemHierItemDeletionListRepository SetupStmtItemHierItemDeletionListRepo, ISetupStmtItemHierRoyaltyItemsDetailRepository SetupStmtItemHierRoyaltyItemsDetailRepo, ISetupStmtItemHierRoyaltyItemsAUDRepository SetupStmtItemHierRoyaltyItemsAUDRepo)
        {
            _SetupStmtItemHierContractDetailRepo = SetupStmtItemHierContractDetailRepo;
            _SetupStmtItemHierContractAUDRepo = SetupStmtItemHierContractAUDRepo;
            _SetupStmtItemHierCalcGrossPartDetailRepo = SetupStmtItemHierCalcGrossPartDetailRepo;
            _SetupStmtItemHierCalcGrossPartAUDRepo = SetupStmtItemHierCalcGrossPartAUDRepo;
            _SetupStmtItemHierBonusDetailRepo = SetupStmtItemHierBonusDetailRepo;
            _SetupStmtItemHierBonusAUDRepo = SetupStmtItemHierBonusAUDRepo;
            _SetupStmtItemHierHomeVideoRoyaltyDetailRepo = SetupStmtItemHierHomeVideoRoyaltyDetailRepo;
            _SetupStmtItemHierHomeVideoRoyaltyAUDRepo = SetupStmtItemHierHomeVideoRoyaltyAUDRepo;
            _SetupStmtItemHierHomeVideoRoyaltyItemListRepo = SetupStmtItemHierHomeVideoRoyaltyItemListRepo;
            _SetupStmtItemHierAssignItemRepo = SetupStmtItemHierAssignItemRepo;
            _SetupStmtItemHierCalculateResidualsDetailRepo = SetupStmtItemHierCalculateResidualsDetailRepo;
            _SetupStmtItemHierCalculateResidualsAUDRepo = SetupStmtItemHierCalculateResidualsAUDRepo;
            _SetupStmtItemHierGetCellDetailRepo = SetupStmtItemHierGetCellDetailRepo;
            _SetupStmtItemHierGetCellAUDRepo = SetupStmtItemHierGetCellAUDRepo;
            _SetupStmtItemHierExpressionDetailRepo = SetupStmtItemHierExpressionDetailRepo;
            _SetupStmtItemHierExpressionValidateRepo = SetupStmtItemHierExpressionValidateRepo;
            _SetupStmtItemHierExpressionAUDRepository = SetupStmtItemHierExpressionAUDRepo;
            _SetupStmtItemHierCalculateTermsDealShareDetailRepo = SetupStmtItemHierCalculateTermsDealShareDetailRepo;
            _SetupStmtItemHierCalculateTermsDealShareAUDRepo = SetupStmtItemHierCalculateTermsDealShareAUDRepo;
            _SetupStmtItemHierDueDetailRepo = SetupStmtItemHierDueDetailRepo;
            _SetupStmtItemHierDueAUDRepo = SetupStmtItemHierDueAUDRepo;
            _SetupStmtItemHierCalcFeeDetailRepo = SetupStmtItemHierCalcFeeDetailRepo;
            _SetupStmtItemHierCalcFeeAUDRepo = SetupStmtItemHierCalcFeeAUDRepo;
            _SetupStmtItemHierFeesListRepo = SetupStmtItemHierFeesListRepo;
            _SetupStmtItemHierFeesDetailRepo = SetupStmtItemHierFeesDetailRepo;
            _SetupStmtItemHierFeesHeaderRepo = SetupStmtItemHierFeesHeaderRepo;
            _SetupStmtItemHierFeesAUDRepo = SetupStmtItemHierFeesAUDRepo;
            _SetupStmtItemHierFeesReplaceRepo = SetupStmtItemHierFeesReplaceRepo;
            _SetupStmtItemHierCopyItemGetStmtListRepo = SetupStmtItemHierCopyItemGetStmtListRepo;
            _SetupStmtItemHierCopyAttributeUpdateRepo = SetupStmtItemHierCopyAttributeUpdateRepo;
            _SetupStmtItemHierCopyItemRepository = SetupStmtItemHierCopyItemRepository;
            _SetupStmtItemHierCopyItemUpdateRepository = SetupStmtItemHierCopyItemUpdateRepository;
            _SetupStmtItemHierDrillDownDetailRepo = SetupStmtItemHierDrillDownDetailRepo;
            _SetupStmtItemHierDrillDownHeaderRepo = SetupStmtItemHierDrillDownHeaderRepo;
            _SetupStmtItemHierDrillDownExtractRepo = SetupStmtItemHierDrillDownExtractRepo;
            _SetupStmtItemHierDrillDownExtractDetailRepo = SetupStmtItemHierDrillDownExtractDetailRepo;
            _SetupStmtItemHierCalculateProductionCostInterestDetailRepo = SetupStmtItemHierCalculateProductionCostInterestDetailRepo;
            _SetupStmtItemHierCalculateProductionCostInterestAUDRepo = SetupStmtItemHierCalculateProductionCostInterestAUDRepo;
            _SetupStmtItemHierCalculateProductionCostInterestDetailAddRepo = SetupStmtItemHierCalculateProductionCostInterestDetailAddRepo;
            _SetupStmtItemHierMinMaxDetailRepo = SetupStmtItemHierMinMaxDetailRepo;
            _SetupStmtItemHierMinMaxAUDRepo = SetupStmtItemHierMinMaxAUDRepo;
            _SetupStmtItemHierAdjustmentItemDetailRepo = SetupStmtItemHierAdjustmentItemDetailRepo;
            _SetupStmtItemHierAdjustmentItemDetailAUDRepo = SetupStmtItemHierAdjustmentItemDetailAUDRepo;
            _SetupStmtItemHierEventDetailRepo = SetupStmtItemHierEventDetailRepo;
            _SetupStmtItemHierEventAUDRepo = SetupStmtItemHierEventAUDRepo;
            _SetupStmtItemHierMinMaxAllocationsAUDRepo = SetupStmtItemHierMinMaxAllocationsAUDRepo;
            _SetupStmtItemHierMinMaxAllocationsDetailRepo = SetupStmtItemHierMinMaxAllocationsDetailRepo;
            _SetupStmtItemHierAdvanceDetailRepo = SetupStmtItemHierAdvanceDetailRepo;
            _SetupStmtItemHierAdvanceAUDRepo = SetupStmtItemHierAdvanceAUDRepo;
            _SetupStmtItemHierTotalAUDRepo = SetupStmtItemHierTotalAUDRepo;
            _SetupStmtItemHierTotalDetailRepo = SetupStmtItemHierTotalDetailRepo;
            _SetupStmtItemHierTotalAvailableRepo = SetupStmtItemHierTotalAvailableRepo;
            _SetupStmtItemHierRecoupableStmtAssignRepo = SetupStmtItemHierRecoupableStmtAssignRepo;
            _SetupStmtItemHierRecoupableStmtDetailRepo = SetupStmtItemHierRecoupableStmtDetailRepo;
            _SetupStmtItemHierRecoupableStmtAUDRepo = SetupStmtItemHierRecoupableStmtAUDRepo;
            _SetupStmtItemHierRecoupableStmtListRepo = SetupStmtItemHierRecoupableStmtListRepo;
            _SetupStmtItemHierItemDeletionListRepo = SetupStmtItemHierItemDeletionListRepo;
            _SetupStmtItemHierRoyaltyItemsDetailRepo = SetupStmtItemHierRoyaltyItemsDetailRepo;
            _SetupStmtItemHierRoyaltyItemsAUDRepo = SetupStmtItemHierRoyaltyItemsAUDRepo;
        }

        public SetupStmtItemHierarchyEntity GetRecordDetail(SetupStmtItemHierarchyEntity searchContext, ExceptionMessage message)
        {
            SetupStmtItemHierarchyEntity ModelData = new SetupStmtItemHierarchyEntity();
            switch (searchContext.NodeType)
            {
                case "ADV":
                    MainViewModel<ItemHierAdvanceEntity> ItemHierAdvanceEntity = _SetupStmtItemHierAdvanceDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierAdvanceEntity = ItemHierAdvanceEntity.EntityList != null ? ItemHierAdvanceEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BON":
                    MainViewModel<ItemHierarchyBonusEntity> ItemHierarchyBonusEntity = _SetupStmtItemHierBonusDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierarchyBonusEntity = ItemHierarchyBonusEntity.EntityList != null ? ItemHierarchyBonusEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyContractEntity = _SetupStmtItemHierContractDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @Pitem_cd = searchContext.ItemCode }, true, message, true);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyContractEntity.EntityList != null ? ItemHierarchyContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONS":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyConstantEntity = _SetupStmtItemHierContractDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @Pitem_cd = searchContext.ItemCode }, true, message, true);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyConstantEntity.EntityList != null ? ItemHierarchyConstantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "INT":
                    if (searchContext.VersionId == null)
                    {
                        MainViewModel<ItemHierCalculateProductCostInterestEntity> ItemHierCalculateProductCostInterestEntity = _SetupStmtItemHierCalculateProductionCostInterestDetailAddRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @PAction = "a", @Pstmtid = searchContext.StatementId }, true, message, true);
                        ModelData.ItemHierCalculateProductCostInterestEntity = ItemHierCalculateProductCostInterestEntity.EntityList != null ? ItemHierCalculateProductCostInterestEntity.EntityList.FirstOrDefault() : null;
                    }
                    else
                    {
                        MainViewModel<ItemHierCalculateProductCostInterestEntity> ItemHierCalculateProductCostInterestEntity = _SetupStmtItemHierCalculateProductionCostInterestDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @PAction = "e", @Pstmtid = searchContext.StatementId }, true, message, true);
                        ModelData.ItemHierCalculateProductCostInterestEntity = ItemHierCalculateProductCostInterestEntity.EntityList != null ? ItemHierCalculateProductCostInterestEntity.EntityList.FirstOrDefault() : null;
                    }
                    break;
                case "ALL":
                    MainViewModel<ItemHierMinMaxAllocationsEntity> ItemHierMinMaxAllocationsEntity = _SetupStmtItemHierMinMaxAllocationsDetailRepo.GetSPData(new { @Pminmax_id = searchContext.MinMaxId, @Palloc_id = searchContext.NodeId1, @Plimit_ind = Convert.ToInt16(searchContext.Indicator), @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierMinMaxAllocationsEntity = ItemHierMinMaxAllocationsEntity.EntityList != null ? ItemHierMinMaxAllocationsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RCP":
                    MainViewModel<ItemHierRecoupableStmtEntity> ItemHierRecoupableStmtEntity = _SetupStmtItemHierRecoupableStmtDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pitem_cd = searchContext.ItemCode, @Precoup_stmt_id = searchContext.RecoupStmtId, @Precoup_item_cd = searchContext.RecoupItemCode }, true, message);
                    ModelData.ItemHierRecoupableStmtEntity = ItemHierRecoupableStmtEntity.EntityList != null ? ItemHierRecoupableStmtEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RCP_GridResult":
                    List<ItemHierRecoupableStmtEntity> objData = new List<ItemHierRecoupableStmtEntity>();
                    var dsData = _SetupStmtItemHierRecoupableStmtListRepo.GetSPDataSet(new { @Pstmt_id = searchContext.RefStmtId, @Pref_stmt_id = searchContext.StatementId, @Pref_row_nbr = searchContext.RowNumber, @Pref_column_nbr_seq = searchContext.ColumnSequenceNumber }, true, message);
                    if (dsData != null)
                    {
                        objData.Add(new ItemHierRecoupableStmtEntity());
                        objData[0].FormatDynamicData = PrepareGridData(dsData.Entity.Tables[0]);
                    }
                    ModelData.ItemHierRecoupableStmtEntityList = objData;
                    break;
                case "MMX":
                    MainViewModel<ItemHierarchyMinMaxEntity> ItemHierarchyMinMaxEntity = _SetupStmtItemHierMinMaxDetailRepo.GetSPData(new { @Pminmaxid = searchContext.NodeId1, @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierarchyMinMaxEntity = ItemHierarchyMinMaxEntity.EntityList != null ? ItemHierarchyMinMaxEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXC":
                    break;
                case "EXC-HV":
                    break;
                case "EVT":
                    MainViewModel<ItemHierEventEntity> ItemHierEventEntity = _SetupStmtItemHierEventDetailRepo.GetSPData(new { @Pevent_id = searchContext.NodeId1, @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierEventEntity = ItemHierEventEntity.EntityList != null ? ItemHierEventEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CELL":
                    MainViewModel<ItemHierarchyGetCellEntity> ItemHierarchyGetCellEntity = _SetupStmtItemHierGetCellDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierarchyGetCellEntity = ItemHierarchyGetCellEntity.EntityList != null ? ItemHierarchyGetCellEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TDS":
                    MainViewModel<ItemHierCalculateTermDealShareEntity> ItemHierCalculateTermDealShareEntity = _SetupStmtItemHierCalculateTermsDealShareDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @Pstmt_id = searchContext.StatementId, @Paction = (searchContext.VersionId == null ? "a" : "e") }, true, message, true);
                    ModelData.ItemHierCalculateTermDealShareEntity = ItemHierCalculateTermDealShareEntity.EntityList != null ? ItemHierCalculateTermDealShareEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RES":
                    MainViewModel<ItemHierCalculateResidualsEntity> ItemHierCalculateResidualsEntity = _SetupStmtItemHierCalculateResidualsDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierCalculateResidualsEntity = ItemHierCalculateResidualsEntity.EntityList != null ? ItemHierCalculateResidualsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GRS":
                    MainViewModel<CalcGrossParticipationEntity> CalcGrossParticipationEntity = _SetupStmtItemHierCalcGrossPartDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.CalcGrossParticipationEntity = CalcGrossParticipationEntity.EntityList != null ? CalcGrossParticipationEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "HV":
                    MainViewModel<ItemHierarchyHomeVideoRoyaltyEntity> ItemHierarchyHomeVideoRoyaltyEntity = _SetupStmtItemHierHomeVideoRoyaltyDetailRepo.GetSPData(new { @Pverid = searchContext.VersionId }, true, message);
                    ModelData.ItemHierarchyHomeVideoRoyaltyEntity = ItemHierarchyHomeVideoRoyaltyEntity.EntityList != null ? ItemHierarchyHomeVideoRoyaltyEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "HV_GridResult":
                    MainViewModel<ItemHierHomeVideoGridEntity> ItemHierHomeVideoGridEntityList = _SetupStmtItemHierHomeVideoRoyaltyItemListRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @Pmode = (searchContext.VersionId == null ? "a" : "e") }, true, message);
                    ModelData.ItemHierarchyHomeVideoRoyaltyEntity = new ItemHierarchyHomeVideoRoyaltyEntity();
                    ModelData.ItemHierarchyHomeVideoRoyaltyEntity.ItemHierHomeVideoGridEntityList = ItemHierHomeVideoGridEntityList.EntityList;
                    break;
                case "FEE":
                    MainViewModel<ItemHierarchyCalcFeeEntity> ItemHierarchyCalcFeeEntity = _SetupStmtItemHierCalcFeeDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierarchyCalcFeeEntity = ItemHierarchyCalcFeeEntity.EntityList != null ? ItemHierarchyCalcFeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "DUE":
                    MainViewModel<ItemHierarchyDueEntity> ItemHierarchyDueEntity = _SetupStmtItemHierDueDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId }, true, message, true);
                    ModelData.ItemHierarchyDueEntity = ItemHierarchyDueEntity.EntityList != null ? ItemHierarchyDueEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TOT":
                    MainViewModel<ItemHierTotalEntity> ItemHierTotalDetailEntity = _SetupStmtItemHierTotalDetailRepo.GetSPData(new { @Pverid = searchContext.VersionId, @Prow_ind = searchContext.Indicator }, true, message, true);
                    ModelData.ItemHierTotalEntity = ItemHierTotalDetailEntity.EntityList != null ? ItemHierTotalDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TOT_Assigned":
                    MainViewModel<ItemHierTotalEntity> ItemHierTotalEntity = _SetupStmtItemHierTotalDetailRepo.GetSPData(new { @Pverid = searchContext.VersionId, @Prow_ind = 1 }, true, message);
                    ModelData.ItemHierTotalEntityList = new List<ItemHierTotalEntity>();
                    ModelData.ItemHierTotalEntityList = ItemHierTotalEntity.EntityList;
                    break;
                case "TOT_Available":
                    MainViewModel<ItemHierTotalEntity> ItemHierTotalUnAssignedEntity = _SetupStmtItemHierTotalAvailableRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pverid = searchContext.VersionId }, true, message);
                    ModelData.ItemHierTotalEntityList = new List<ItemHierTotalEntity>();
                    ModelData.ItemHierTotalEntityList = ItemHierTotalUnAssignedEntity.EntityList;
                    break;
                case "ADJ":
                    MainViewModel<ItemHierAdjustmentItemDetailEntity> ItemHierAdjustmentItemDetailEntity = _SetupStmtItemHierAdjustmentItemDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pitem_cd = searchContext.ItemCode, @Pday_dt = searchContext.DayId, @PAdjustment_id = searchContext.VersionId, @Paction = searchContext.ItemPath }, true, message, true);
                    ModelData.ItemHierAdjustmentItemDetailEntity = ItemHierAdjustmentItemDetailEntity.EntityList != null ? ItemHierAdjustmentItemDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ROY":
                    MainViewModel<ItemHierRoyaltyItemsEntity> ItemHierRoyaltyItemsEntity = _SetupStmtItemHierRoyaltyItemsDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @Pstmt_id = searchContext.StatementId, @Pitem_cd = searchContext.ItemCode }, true, message);
                    ModelData.ItemHierRoyaltyItemsEntity = ItemHierRoyaltyItemsEntity.EntityList != null ? ItemHierRoyaltyItemsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "AssignItem":
                    MainViewModel<ItemHierAssignItemEntity> ItemHierAssignItemEntityList = _SetupStmtItemHierAssignItemRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pitem_str = searchContext.NodeId, @Plvl = searchContext.NodeId1 }, true, message);
                    ModelData.ItemHierAssignItemEntity = ItemHierAssignItemEntityList.EntityList;
                    break;
                case "NewVersion":
                    break;
                case "Expression":
                    if (searchContext.StatementId > 0)
                    {
                        MainViewModel<ItemHierExpressionEntity> ItemHierExpressionEntity = _SetupStmtItemHierExpressionValidateRepo.GetSPData(new { @pstmt_id = searchContext.StatementId, @Pitem_string = searchContext.Expression != null ? searchContext.Expression.Replace("%252b", "+") : null }, false, message, true);
                        ModelData.ItemHierExpressionEntity = ItemHierExpressionEntity.EntityList != null ? ItemHierExpressionEntity.EntityList.FirstOrDefault() : null;
                    }
                    else
                    {
                        MainViewModel<ItemHierExpressionEntity> ItemHierExpressionEntity = _SetupStmtItemHierExpressionDetailRepo.GetSPData(new { @Pversion_id = searchContext.VersionId, @pdispexpr = searchContext.DisplayExpression, @pminmax_id = searchContext.MinMaxId, @expression = searchContext.Expression }, false, message, true);
                        ModelData.ItemHierExpressionEntity = ItemHierExpressionEntity.EntityList != null ? ItemHierExpressionEntity.EntityList.FirstOrDefault() : null;
                    }
                    break;
                case "RoyaltyRates":
                    break;
                case "Fees_Detail":
                    ModelData.ItemHierarchyFeesEntity = new ItemHierarchyFeesEntity();
                    MainViewModel<ItemHierarchyFeesEntity> ItemHierarchyFeesDetailEntity = _SetupStmtItemHierFeesDetailRepo.GetSPData(new { @Pfee_id = searchContext.FeeId, @Pindicator = searchContext.Indicator }, true, message);
                    ModelData.ItemHierarchyFeesEntity = ItemHierarchyFeesDetailEntity.EntityList != null ? ItemHierarchyFeesDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Fees_Header":
                    ModelData.ItemHierarchyFeesEntity = new ItemHierarchyFeesEntity();
                    MainViewModel<ItemHierarchyFeesEntity> ItemHierarchyFeesHeaderEntity = _SetupStmtItemHierFeesHeaderRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Prow_nbr = searchContext.RowNumber, @Pcolumn_seq_nbr = searchContext.ColumnSequenceNumber }, true, message);
                    ModelData.ItemHierarchyFeesEntity = ItemHierarchyFeesHeaderEntity.EntityList != null ? ItemHierarchyFeesHeaderEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Fees_GridResult":
                    MainViewModel<ItemHierarchyFeesListEntity> ItemHierFeesListEntity = _SetupStmtItemHierFeesListRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Prow_nbr = searchContext.RowNumber, @Pcolumn_seq_nbr = searchContext.ColumnSequenceNumber, @item_cd = searchContext.ItemCode }, true, message);
                    ModelData.ItemHierarchyFeesEntity = new ItemHierarchyFeesEntity();
                    ModelData.ItemHierarchyFeesEntity.ItemHierFeesListEntity = ItemHierFeesListEntity.EntityList;
                    break;
                case "DrillDownHeader":
                    MainViewModel<ItemHierDrillDownEntity> ItemHierDrillDownHeaderEntity = _SetupStmtItemHierDrillDownHeaderRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pitem_Cd = searchContext.ItemCode, @Pday_id = searchContext.DayId }, message);
                    ModelData.ItemHierDrillDownHeaderEntity = ItemHierDrillDownHeaderEntity.EntityList;
                    break;
                case "DrillDownDetail":
                    MainViewModel<ItemHierDrillDownEntity> ItemHierDrillDownDetailEntity = _SetupStmtItemHierDrillDownDetailRepo.GetSPData(new { @stmt_id = searchContext.StatementId, @item_cd = searchContext.ItemCode, @day_id = searchContext.DayId }, message);
                    if (ItemHierDrillDownDetailEntity != null)
                        for (int i = 0; i < ItemHierDrillDownDetailEntity.EntityList.Count; i++)
                            ItemHierDrillDownDetailEntity.EntityList[i].MyIndex = i;
                    ModelData.ItemHierDrillDownDetailEntity = ItemHierDrillDownDetailEntity.EntityList;
                    break;
                case "DrillDownExtract":
                    MainViewModel<ItemHierDrillDownExtractEntity> ItemHierDrillDownExtractEntity = _SetupStmtItemHierDrillDownExtractRepo.GetSPData(new { @stmt_id = searchContext.StatementId, @item_path = searchContext.ItemPath, @item_cd = searchContext.ItemCode, @day_id = searchContext.DayId, @Pextract_ind = searchContext.ExtractIndicator }, message);
                    if (ItemHierDrillDownExtractEntity != null)
                        for (int i = 0; i < ItemHierDrillDownExtractEntity.EntityList.Count; i++)
                            ItemHierDrillDownExtractEntity.EntityList[i].MyIndex = i;
                    ModelData.ItemHierDrillDownExtractEntity = ItemHierDrillDownExtractEntity.EntityList;
                    break;
                case "DrillDownExtractDetail":
                    MainViewModel<ItemHierDrillDownExtractEntity> ItemHierDrillDownExtractDetailEntity = _SetupStmtItemHierDrillDownExtractDetailRepo.GetSPData(new { @stmt_id = searchContext.StatementId, @item_path = searchContext.ItemPath, @item_cd = searchContext.ItemCode, @day_id = searchContext.DayId }, message);
                    ModelData.ItemHierDrillDownExtractDetailEntity = ItemHierDrillDownExtractDetailEntity.EntityList;
                    break;
                case "CopyAttributes":
                    MainViewModel<ItemHierCopyItemEntity> ItemHierCopyItemAttEntity = _SetupStmtItemHierCopyItemGetStmtListRepo.GetSPData(new { @Psrc_stmt_id = searchContext.StatementId, @Pcontract_str = searchContext.NodeId }, true, message);
                    ModelData.ItemHierCopyItemEntity = ItemHierCopyItemAttEntity.EntityList;
                    break;
                case "CopyItem":
                    MainViewModel<ItemHierCopyItemEntity> ItemHierCopyItemEntity = _SetupStmtItemHierCopyItemGetStmtListRepo.GetSPData(new { @Psrc_stmt_id = searchContext.StatementId, @Pcontract_str = searchContext.NodeId }, true, message);
                    ModelData.ItemHierCopyItemEntity = ItemHierCopyItemEntity.EntityList;
                    break;
                case "ItemDeletion":
                    MainViewModel<ItemHierDeletionDependencyEntity> ItemHierDeletionDependencyEntityList = _SetupStmtItemHierItemDeletionListRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pitem_cd = searchContext.ItemCode, @Pind = searchContext.Indicator }, true, message);
                    ModelData.ItemHierDeletionDependencyEntity = ItemHierDeletionDependencyEntityList.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(SetupStmtItemHierarchyEntity newEntity, ExceptionMessage message)
        {
            switch (newEntity.NodeType)
            {
                case "ADV":
                    MainViewModel<ItemHierAdvanceEntity> AdvanceData = _SetupStmtItemHierAdvanceAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "BON":
                    MainViewModel<ItemHierarchyBonusEntity> BonusData = _SetupStmtItemHierBonusAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "CONT":
                    MainViewModel<ItemHierarchyContractEntity> ContractData = _SetupStmtItemHierContractAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "CONS":
                    MainViewModel<ItemHierarchyContractEntity> ConstantData = _SetupStmtItemHierContractAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "INT":
                    MainViewModel<ItemHierCalculateProductCostInterestEntity> ProductCostInterestData = _SetupStmtItemHierCalculateProductionCostInterestAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "ALL":
                    MainViewModel<ItemHierMinMaxAllocationsEntity> AlocationsData = _SetupStmtItemHierMinMaxAllocationsAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "RCP":
                    MainViewModel<ItemHierRecoupableStmtEntity> RecoupableStmtData = _SetupStmtItemHierRecoupableStmtAssignRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "MMX":
                    MainViewModel<ItemHierarchyMinMaxEntity> MinMaxData = _SetupStmtItemHierMinMaxAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "EXC":
                    break;
                case "EXC-HV":
                    break;
                case "EVT":
                    MainViewModel<ItemHierEventEntity> EventData = _SetupStmtItemHierEventAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "CELL":
                    MainViewModel<ItemHierarchyGetCellEntity> GetCellData = _SetupStmtItemHierGetCellAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "TDS":
                    MainViewModel<ItemHierCalculateTermDealShareEntity> DealShareData = _SetupStmtItemHierCalculateTermsDealShareAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "RES":
                    MainViewModel<ItemHierCalculateResidualsEntity> ResidualsData = _SetupStmtItemHierCalculateResidualsAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "GRS":
                    MainViewModel<CalcGrossParticipationEntity> GroupModelData = _SetupStmtItemHierCalcGrossPartAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "HV":
                    MainViewModel<ItemHierarchyHomeVideoRoyaltyEntity> HomeVideoRoyaltyData = _SetupStmtItemHierHomeVideoRoyaltyAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "FEE":
                    MainViewModel<ItemHierarchyCalcFeeEntity> CalcFeeData = _SetupStmtItemHierCalcFeeAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "DUE":
                    MainViewModel<ItemHierarchyDueEntity> DueData = _SetupStmtItemHierDueAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "TOT":
                    MainViewModel<ItemHierTotalEntity> TotalData = _SetupStmtItemHierTotalAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "ADJ":
                    MainViewModel<ItemHierAdjustmentItemDetailEntity> ItemHierAdjustmentItemDetailEntity = _SetupStmtItemHierAdjustmentItemDetailAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "ROY":
                    MainViewModel<ItemHierRoyaltyItemsEntity> ItemHierRoyaltyItemsEntity = _SetupStmtItemHierRoyaltyItemsAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "AssignItem":
                    break;
                case "NewVersion":
                    break;
                case "Expression":
                    _SetupStmtItemHierExpressionAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "RoyaltyRates":
                    break;
                case "Fees":
                    MainViewModel<ItemHierarchyFeesEntity> FeesData = _SetupStmtItemHierFeesAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "DrillDown":
                    break;
                case "CopyAttributes":
                    break;
                case "CopyItem":
                    break;
                default:
                    break;
            }
        }

        public SetupStmtItemHierarchyEntity Update(SetupStmtItemHierarchyEntity updateEntity, ExceptionMessage message)
        {
            SetupStmtItemHierarchyEntity ModelData = new SetupStmtItemHierarchyEntity();
            switch (updateEntity.NodeType)
            {
                case "ADV":
                    MainViewModel<ItemHierAdvanceEntity> ItemHierAdvanceEntity = _SetupStmtItemHierAdvanceAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierAdvanceEntity = ItemHierAdvanceEntity.EntityList != null ? ItemHierAdvanceEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BON":
                    MainViewModel<ItemHierarchyBonusEntity> ItemHierarchyBonusEntity = _SetupStmtItemHierBonusAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyBonusEntity = ItemHierarchyBonusEntity.EntityList != null ? ItemHierarchyBonusEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyContractEntity = _SetupStmtItemHierContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyContractEntity.EntityList != null ? ItemHierarchyContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONS":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyConstantEntity = _SetupStmtItemHierContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyConstantEntity.EntityList != null ? ItemHierarchyConstantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "INT":
                    MainViewModel<ItemHierCalculateProductCostInterestEntity> ItemHierCalculateProductCostInterestEntity = _SetupStmtItemHierCalculateProductionCostInterestAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierCalculateProductCostInterestEntity = ItemHierCalculateProductCostInterestEntity.EntityList != null ? ItemHierCalculateProductCostInterestEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ALL":
                    MainViewModel<ItemHierMinMaxAllocationsEntity> ItemHierMinMaxAllocationsEntity = _SetupStmtItemHierMinMaxAllocationsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierMinMaxAllocationsEntity = ItemHierMinMaxAllocationsEntity.EntityList != null ? ItemHierMinMaxAllocationsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RCP":
                    MainViewModel<ItemHierRecoupableStmtEntity> ItemHierRecoupableStmtEntity = _SetupStmtItemHierRecoupableStmtAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    break;
                case "MMX":
                    MainViewModel<ItemHierarchyMinMaxEntity> ItemHierarchyMinMaxEntity = _SetupStmtItemHierMinMaxAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyMinMaxEntity = ItemHierarchyMinMaxEntity.EntityList != null ? ItemHierarchyMinMaxEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXC":
                    break;
                case "EXC-HV":
                    break;
                case "EVT":
                    MainViewModel<ItemHierEventEntity> ItemHierEventEntity = _SetupStmtItemHierEventAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierEventEntity = ItemHierEventEntity.EntityList != null ? ItemHierEventEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CELL":
                    MainViewModel<ItemHierarchyGetCellEntity> ItemHierarchyGetCellEntity = _SetupStmtItemHierGetCellAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyGetCellEntity = ItemHierarchyGetCellEntity.EntityList != null ? ItemHierarchyGetCellEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TDS":
                    MainViewModel<ItemHierCalculateTermDealShareEntity> ItemHierCalculateTermDealShareEntity = _SetupStmtItemHierCalculateTermsDealShareAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierCalculateTermDealShareEntity = ItemHierCalculateTermDealShareEntity.EntityList != null ? ItemHierCalculateTermDealShareEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RES":
                    MainViewModel<ItemHierCalculateResidualsEntity> ItemHierCalculateResidualsEntity = _SetupStmtItemHierCalculateResidualsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierCalculateResidualsEntity = ItemHierCalculateResidualsEntity.EntityList != null ? ItemHierCalculateResidualsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GRS":
                    MainViewModel<CalcGrossParticipationEntity> CalcGrossParticipationEntity = _SetupStmtItemHierCalcGrossPartAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.CalcGrossParticipationEntity = CalcGrossParticipationEntity.EntityList != null ? CalcGrossParticipationEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "HV":
                    MainViewModel<ItemHierarchyHomeVideoRoyaltyEntity> ItemHierarchyHomeVideoRoyaltyEntity = _SetupStmtItemHierHomeVideoRoyaltyAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyHomeVideoRoyaltyEntity = ItemHierarchyHomeVideoRoyaltyEntity.EntityList != null ? ItemHierarchyHomeVideoRoyaltyEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FEE":
                    MainViewModel<ItemHierarchyCalcFeeEntity> ItemHierarchyCalcFeeEntity = _SetupStmtItemHierCalcFeeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyCalcFeeEntity = ItemHierarchyCalcFeeEntity.EntityList != null ? ItemHierarchyCalcFeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "DUE":
                    MainViewModel<ItemHierarchyDueEntity> ItemHierarchyDueEntity = _SetupStmtItemHierDueAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyDueEntity = ItemHierarchyDueEntity.EntityList != null ? ItemHierarchyDueEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TOT":
                    MainViewModel<ItemHierTotalEntity> ItemHierTotalEntity = _SetupStmtItemHierTotalAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierTotalEntity = ItemHierTotalEntity.EntityList != null ? ItemHierTotalEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ADJ":
                    break;
                case "ROY":
                    MainViewModel<ItemHierRoyaltyItemsEntity> ItemHierRoyaltyItemsEntity = _SetupStmtItemHierRoyaltyItemsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierRoyaltyItemsEntity = ItemHierRoyaltyItemsEntity.EntityList != null ? ItemHierRoyaltyItemsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "AssignItem":
                    MainViewModel<ItemHierAssignItemEntity> ItemHierAssignItemEntity = _SetupStmtItemHierAssignItemRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierAssignItemEntity = ItemHierAssignItemEntity.EntityList;
                    break;
                case "NewVersion":
                    message.UserMessages.Add("Subscript out of range");
                    message.UserMessages.Add("Related Storeprocedure not found in Database (npc_sp_com_winsp_getxref 413,2)");
                    message.LastUserMessage = "Subscript out of range";
                    message.Fail();
                    ModelData.ItemHierNewVersionEntity = null;
                    break;
                case "Expression":
                    MainViewModel<ItemHierExpressionEntity> ItemHierExpressionEntity = _SetupStmtItemHierExpressionAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierExpressionEntity = ItemHierExpressionEntity.EntityList != null ? ItemHierExpressionEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RoyaltyRates":
                    break;
                case "Fees":
                    MainViewModel<ItemHierarchyFeesEntity> ItemHierarchyFeesEntity = _SetupStmtItemHierFeesAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyFeesEntity = ItemHierarchyFeesEntity.EntityList != null ? ItemHierarchyFeesEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Fees_Replace":
                    MainViewModel<ItemHierarchyFeesEntity> ItemHierarchyFeesReplaceEntity = _SetupStmtItemHierFeesReplaceRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ItemHierarchyFeesEntity = ItemHierarchyFeesReplaceEntity.EntityList != null ? ItemHierarchyFeesReplaceEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "DrillDown":
                    break;
                case "CopyAttributes":
                    MainViewModel<ItemHierCopyItemEntity> ItemHierCopyItemAttEntity = _SetupStmtItemHierCopyAttributeUpdateRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message, true);
                    message.OutParam = ItemHierCopyItemAttEntity.EntityList;
                    break;
                case "CopyItem":
                    MainViewModel<ItemHierCopyItemEntity> ItemHierCopyItemEntity = _SetupStmtItemHierCopyItemRepository.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), false, message, true);
                    message.OutParam = ItemHierCopyItemEntity.EntityList;
                    break;
                case "CopyItemUpdate":
                    MainViewModel<ItemHierCopyItemEntity> ItemHierCopyItemUpdateEntity = _SetupStmtItemHierCopyItemUpdateRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public SetupStmtItemHierarchyEntity Delete(SetupStmtItemHierarchyEntity updateEntity, ExceptionMessage message)
        {
            SetupStmtItemHierarchyEntity ModelData = new SetupStmtItemHierarchyEntity();
            switch (updateEntity.NodeType)
            {
                case "ADV":
                    MainViewModel<ItemHierAdvanceEntity> ItemHierAdvanceEntity = _SetupStmtItemHierAdvanceAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierAdvanceEntity = ItemHierAdvanceEntity.EntityList != null ? ItemHierAdvanceEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BON":
                    MainViewModel<ItemHierarchyBonusEntity> ItemHierarchyBonusEntity = _SetupStmtItemHierBonusAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyBonusEntity = ItemHierarchyBonusEntity.EntityList != null ? ItemHierarchyBonusEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyContractEntity = _SetupStmtItemHierContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyContractEntity.EntityList != null ? ItemHierarchyContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONS":
                    MainViewModel<ItemHierarchyContractEntity> ItemHierarchyConstantEntity = _SetupStmtItemHierContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyContractEntity = ItemHierarchyConstantEntity.EntityList != null ? ItemHierarchyConstantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "INT":
                    MainViewModel<ItemHierCalculateProductCostInterestEntity> ItemHierCalculateProductCostInterestEntity = _SetupStmtItemHierCalculateProductionCostInterestAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierCalculateProductCostInterestEntity = ItemHierCalculateProductCostInterestEntity.EntityList != null ? ItemHierCalculateProductCostInterestEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ALL":
                    MainViewModel<ItemHierMinMaxAllocationsEntity> ItemHierMinMaxAllocationsEntity = _SetupStmtItemHierMinMaxAllocationsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierMinMaxAllocationsEntity = ItemHierMinMaxAllocationsEntity.EntityList != null ? ItemHierMinMaxAllocationsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RCP":
                    MainViewModel<ItemHierRecoupableStmtEntity> ItemHierRecoupableStmtEntity = _SetupStmtItemHierRecoupableStmtAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierRecoupableStmtEntity = ItemHierRecoupableStmtEntity.EntityList != null ? ItemHierRecoupableStmtEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "MMX":
                    MainViewModel<ItemHierarchyMinMaxEntity> ItemHierarchyMinMaxEntity = _SetupStmtItemHierMinMaxAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyMinMaxEntity = ItemHierarchyMinMaxEntity.EntityList != null ? ItemHierarchyMinMaxEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "EXC":
                    break;
                case "EXC-HV":
                    break;
                case "EVT":
                    MainViewModel<ItemHierEventEntity> ItemHierEventEntity = _SetupStmtItemHierEventAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierEventEntity = ItemHierEventEntity.EntityList != null ? ItemHierEventEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CELL":
                    MainViewModel<ItemHierarchyGetCellEntity> ItemHierarchyGetCellEntity = _SetupStmtItemHierGetCellAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyGetCellEntity = ItemHierarchyGetCellEntity.EntityList != null ? ItemHierarchyGetCellEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TDS":
                    MainViewModel<ItemHierCalculateTermDealShareEntity> ItemHierCalculateTermDealShareEntity = _SetupStmtItemHierCalculateTermsDealShareAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierCalculateTermDealShareEntity = ItemHierCalculateTermDealShareEntity.EntityList != null ? ItemHierCalculateTermDealShareEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RES":
                    MainViewModel<ItemHierCalculateResidualsEntity> ItemHierCalculateResidualsEntity = _SetupStmtItemHierCalculateResidualsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierCalculateResidualsEntity = ItemHierCalculateResidualsEntity.EntityList != null ? ItemHierCalculateResidualsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GRS":
                    MainViewModel<CalcGrossParticipationEntity> CalcGrossParticipationEntity = _SetupStmtItemHierCalcGrossPartAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.CalcGrossParticipationEntity = CalcGrossParticipationEntity.EntityList != null ? CalcGrossParticipationEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "HV":
                    MainViewModel<ItemHierarchyHomeVideoRoyaltyEntity> ItemHierarchyHomeVideoRoyaltyEntity = _SetupStmtItemHierHomeVideoRoyaltyAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyHomeVideoRoyaltyEntity = ItemHierarchyHomeVideoRoyaltyEntity.EntityList != null ? ItemHierarchyHomeVideoRoyaltyEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FEE":
                    MainViewModel<ItemHierarchyCalcFeeEntity> ItemHierarchyCalcFeeEntity = _SetupStmtItemHierCalcFeeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyCalcFeeEntity = ItemHierarchyCalcFeeEntity.EntityList != null ? ItemHierarchyCalcFeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "DUE":
                    MainViewModel<ItemHierarchyDueEntity> ItemHierarchyDueEntity = _SetupStmtItemHierDueAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyDueEntity = ItemHierarchyDueEntity.EntityList != null ? ItemHierarchyDueEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TOT":
                    MainViewModel<ItemHierTotalEntity> ItemHierTotalEntity = _SetupStmtItemHierTotalAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierTotalEntity = ItemHierTotalEntity.EntityList != null ? ItemHierTotalEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ADJ":
                    break;
                case "ROY":
                    MainViewModel<ItemHierRoyaltyItemsEntity> ItemHierRoyaltyItemsEntity = _SetupStmtItemHierRoyaltyItemsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierRoyaltyItemsEntity = ItemHierRoyaltyItemsEntity.EntityList != null ? ItemHierRoyaltyItemsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "AssignItem":
                    break;
                case "NewVersion":
                    break;
                case "Expression":
                    MainViewModel<ItemHierExpressionEntity> ItemHierExpressionEntity = _SetupStmtItemHierExpressionAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierExpressionEntity = ItemHierExpressionEntity.EntityList != null ? ItemHierExpressionEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RoyaltyRates":
                    break;
                case "Fees":
                    MainViewModel<ItemHierarchyFeesEntity> ItemHierarchyFeesEntity = _SetupStmtItemHierFeesAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ItemHierarchyFeesEntity = ItemHierarchyFeesEntity.EntityList != null ? ItemHierarchyFeesEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "DrillDown":
                    break;
                case "CopyAttributes":
                    break;
                case "CopyItem":
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(SetupStmtItemHierarchyEntity newEntity, char v)
        {
            object objparams = new object();
            switch (newEntity.NodeType)
            {
                case "ADV":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierAdvanceEntity.StmtItemCode,
                        @Pitem_desc = newEntity.ItemHierAdvanceEntity.StmtItemDescription1,
                        @Peff_dt = newEntity.ItemHierAdvanceEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierAdvanceEntity.ExpirationDateFormatted,
                        @Padv_type_cd = newEntity.ItemHierAdvanceEntity.AdvanceTypeCode,
                        @Padv_amt = newEntity.ItemHierAdvanceEntity.AdvanceAmount,
                        @Ppart_stk_role_id = newEntity.ItemHierAdvanceEntity.ParticipantStkRoleId,
                        @Pcheck_dt = newEntity.ItemHierAdvanceEntity.CheckDateFormatted,
                        @Ppart_share_item_cd = newEntity.ItemHierAdvanceEntity.StmtItemDescription2,
                        @Pdays_to_pay_nbr = newEntity.ItemHierAdvanceEntity.DaysToPayNumber,
                        @Padmin_fee_ind = newEntity.ItemHierAdvanceEntity.AdminFeeIndicator,
                        @Precoup_interest_ind = newEntity.ItemHierAdvanceEntity.RecoupInterestIndicator,
                        @Ppymt_action_cd = newEntity.ItemHierAdvanceEntity.PaymentActionCode,
                        @Pstatic_rate = newEntity.ItemHierAdvanceEntity.StaticRate,
                        @Pfin_index_cd = newEntity.ItemHierAdvanceEntity.FinancialIndexCode,
                        @Pindex_rate_src_cd = newEntity.ItemHierAdvanceEntity.IndexRateSourceCode,
                        @Pmargin_op1 = newEntity.ItemHierAdvanceEntity.MarginOperator1,
                        @Pmargin_r1 = newEntity.ItemHierAdvanceEntity.MarginRate1,
                        @Pmargin_op2 = newEntity.ItemHierAdvanceEntity.MarginOperator2,
                        @Pmargin_r2 = newEntity.ItemHierAdvanceEntity.MarginRate2,
                        @Preport_text = newEntity.ItemHierAdvanceEntity.ReportText,
                        @Pdays_in_yr_nbr = newEntity.ItemHierAdvanceEntity.DaysInYearNumber,
                        @Pcontact_stk_role_id = newEntity.ItemHierAdvanceEntity.ContactStkRoleId,
                        @Pclick = newEntity.ItemHierAdvanceEntity.ForgiveInterestIndicator == true ? "f" : null,
                        @PAction = v,
                        @PNew_Version_id = DBNull.Value
                    };
                    break;
                case "BON":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierarchyBonusEntity.StatementItemCode,
                        @Pitem_desc = newEntity.ItemHierarchyBonusEntity.StatementItemDescription1,
                        @Peff_dt = newEntity.ItemHierarchyBonusEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyBonusEntity.ExpirationDateFormatted,
                        @Padv_amt = newEntity.ItemHierarchyBonusEntity.AdvanceAmount,
                        @Ppart_stk_role_id = newEntity.ItemHierarchyBonusEntity.ParticipantStkRoleId,
                        @Pcheck_dt = newEntity.ItemHierarchyBonusEntity.CheckDateFormatted,
                        @Pdays_to_pay_nbr = newEntity.ItemHierarchyBonusEntity.DaystoPayNumber,
                        @Padmin_fee_ind = newEntity.ItemHierarchyBonusEntity.AdminFeeIndicator ? 1 : 0,
                        @Ppymt_action_cd = newEntity.ItemHierarchyBonusEntity.PaymentActionCode,
                        @Pbonus_type_cd = newEntity.ItemHierarchyBonusEntity.AdvanceTypeCode,
                        @PAction = v
                    };
                    break;
                case "CONT":
                    objparams = new
                    {
                        @Pfrom_item_cd = newEntity.ItemCode,
                        @Pstmt_id = newEntity.StatementId,
                        @Pversion_id = newEntity.VersionId,
                        @Pitem_cd = newEntity.ItemHierarchyContractEntity.StatementItemCode,
                        @Pitem_categ_cd = newEntity.ItemHierarchyContractEntity.ItemCategoryCode,
                        @Pitem_desc = newEntity.ItemHierarchyContractEntity.StatementItemDesc,
                        @Pdb_location_cd = newEntity.ItemHierarchyContractEntity.DbLocationCode,
                        @Peff_dt = newEntity.ItemHierarchyContractEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyContractEntity.ExpirationDateFormatted,
                        @Pvalue = newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "DCONSTANT" ? (newEntity.ItemHierarchyContractEntity.ConstantDateFormatted != null && newEntity.ItemHierarchyContractEntity.ConstantDateFormatted.Trim() != "" ? newEntity.ItemHierarchyContractEntity.ConstantDateFormatted : null) : (newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "NCONSTANT" ? newEntity.ItemHierarchyContractEntity.ConstantAmount : (newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "SCONSTANT" ? newEntity.ItemHierarchyContractEntity.ConstantString : null)),
                        @SchA = newEntity.ItemHierarchyContractEntity.ReportAsSchAColumn,
                        @Pexlcalc = newEntity.ItemHierarchyContractEntity.ExcludeFromCalcInd == true ? 1 : 0,
                        @Ptotlind = newEntity.ItemHierarchyContractEntity.TotalOnlyInd,
                        @Pwizind = newEntity.ItemHierarchyContractEntity.WizardInd,
                        @PAction = v
                    };
                    break;
                case "CONS":
                    objparams = new
                    {
                        @Pfrom_item_cd = newEntity.ItemCode,
                        @Pstmt_id = newEntity.StatementId,
                        @Pversion_id = newEntity.VersionId,
                        @Pitem_cd = newEntity.ItemHierarchyContractEntity.StatementItemCode,
                        @Pitem_categ_cd = newEntity.ItemHierarchyContractEntity.ItemCategoryCode,
                        @Pitem_desc = newEntity.ItemHierarchyContractEntity.StatementItemDesc,
                        @Pdb_location_cd = newEntity.ItemHierarchyContractEntity.DbLocationCode,
                        @Peff_dt = newEntity.ItemHierarchyContractEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyContractEntity.ExpirationDateFormatted,
                        @Pvalue = newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "DCONSTANT" ? (newEntity.ItemHierarchyContractEntity.ConstantDateFormatted != null && newEntity.ItemHierarchyContractEntity.ConstantDateFormatted.Trim() != "" ? newEntity.ItemHierarchyContractEntity.ConstantDateFormatted : null) : (newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "NCONSTANT" ? newEntity.ItemHierarchyContractEntity.ConstantAmount : (newEntity.ItemHierarchyContractEntity.ItemCategoryDesc == "SCONSTANT" ? newEntity.ItemHierarchyContractEntity.ConstantString : null)),
                        @SchA = newEntity.ItemHierarchyContractEntity.ReportAsSchAColumn,
                        @Pexlcalc = newEntity.ItemHierarchyContractEntity.ExcludeFromCalcInd.GetValueOrDefault() ? 1 : 0,
                        @Ptotlind = newEntity.ItemHierarchyContractEntity.TotalOnlyInd,
                        @Pwizind = newEntity.ItemHierarchyContractEntity.WizardInd ? 1 : 0,
                        @PAction = v,
                        @PNew_Version_id = DBNull.Value
                    };
                    break;
                case "INT":
                    objparams = new
                    {
                        @pversion_id = newEntity.VersionId,
                        @pstmt_id = newEntity.StatementId,
                        @pitem_cd = newEntity.ItemHierCalculateProductCostInterestEntity.ItemCode,
                        @pstmt_item_desc = newEntity.ItemHierCalculateProductCostInterestEntity.StmtItemDescription,
                        @pitem_Category_cd = Convert.ToInt64(newEntity.ItemHierCalculateProductCostInterestEntity.ItemCategoryCode),
                        @peff_dt = newEntity.ItemHierCalculateProductCostInterestEntity.EffectiveDateFormatted,
                        @pexp_dt = newEntity.ItemHierCalculateProductCostInterestEntity.ExpirationDateFormatted,
                        @pcompany_stk_role_id = DBNull.Value,
                        @preport_format_cd = newEntity.ItemHierCalculateProductCostInterestEntity.ReportFormatCode,
                        @pinterest_formula_cd = newEntity.ItemHierCalculateProductCostInterestEntity.InterestFormulaMidIndicator,
                        @pdays_in_year = newEntity.ItemHierCalculateProductCostInterestEntity.DaysInYear360Indicator,
                        @pfinancial_index_cd = newEntity.ItemHierCalculateProductCostInterestEntity.FinancialIndexCode,
                        @pindex_rate_freq_cd = newEntity.ItemHierCalculateProductCostInterestEntity.IndexRateFreqCode,
                        @pindex_rate_source_cd = newEntity.ItemHierCalculateProductCostInterestEntity.IndexRateSourceCode,
                        @pflat_rate = newEntity.ItemHierCalculateProductCostInterestEntity.FlatRate,
                        @pmargin_operator1 = newEntity.ItemHierCalculateProductCostInterestEntity.MarginOperator1,
                        @pmargin_rate1 = newEntity.ItemHierCalculateProductCostInterestEntity.MarginRate1,
                        @pmargin_operator2 = newEntity.ItemHierCalculateProductCostInterestEntity.MarginOperator2,
                        @pmargin_rate2 = newEntity.ItemHierCalculateProductCostInterestEntity.MarginRate2,
                        @padjrate = DBNull.Value,
                        @pdircost = newEntity.ItemHierCalculateProductCostInterestEntity.DirectCost,
                        @pdircostadj = DBNull.Value,
                        @pdircostadmfee = newEntity.ItemHierCalculateProductCostInterestEntity.DirectCostAdministrativeFee,
                        @pgrspart = newEntity.ItemHierCalculateProductCostInterestEntity.GrossPart,
                        @pinclude_grosspart_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeGrossPartIndicator,
                        @pgrspartadmfee = newEntity.ItemHierCalculateProductCostInterestEntity.GrossPartAdministrativeFee,
                        @pproducershr = newEntity.ItemHierCalculateProductCostInterestEntity.ProducerShare,
                        @pproducershradj = newEntity.ItemHierCalculateProductCostInterestEntity.ProducerShareAdj,
                        @ptermdealcostsnoint = newEntity.ItemHierCalculateProductCostInterestEntity.TermDealCosts,
                        @poverbudcostnoint = newEntity.ItemHierCalculateProductCostInterestEntity.OverBudgetCostNoInt,
                        @pexclude_from_calc_ind = newEntity.ItemHierCalculateProductCostInterestEntity.ExcludeFromCalcIndicator,
                        @ptotal_only_ind = newEntity.ItemHierCalculateProductCostInterestEntity.TotalOnlyIndicator,
                        @pdircostadm_rate = newEntity.ItemHierCalculateProductCostInterestEntity.DirectCostAdministrativeRate,
                        @pgrosspartadm_rate = newEntity.ItemHierCalculateProductCostInterestEntity.GrossPartAdministrativeRate,
                        @ptermdealcosts = newEntity.ItemHierCalculateProductCostInterestEntity.TermDealCosts,
                        @ptermdealadmfee = newEntity.ItemHierCalculateProductCostInterestEntity.TermDealAdministrativeFee,
                        @ptermdealadm_rate = newEntity.ItemHierCalculateProductCostInterestEntity.TermDealAdministrativeRate,
                        @pinclude_dircost_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeDirectCostIndicator,
                        @pinclude_dircostfee_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeDirectCostFeeIndicator,
                        @pinclude_grosspartfee_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeGrossPartFeeIndicator,
                        @pinclude_termdeal_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeTermDealIndicator,
                        @pinclude_termdealfee_ind = newEntity.ItemHierCalculateProductCostInterestEntity.IncludeTermDealFeeIndicator,
                        @pminimum_rate = newEntity.ItemHierCalculateProductCostInterestEntity.MinimumRate,
                        @pmaximum_rate = newEntity.ItemHierCalculateProductCostInterestEntity.MaximumRate,
                        @precouped_ind = newEntity.ItemHierCalculateProductCostInterestEntity.RecoupedIndOfBoolType,
                        @precouped_Dt = newEntity.ItemHierCalculateProductCostInterestEntity.RecoupedDateFormatted,
                        @pmax_rate1 = newEntity.ItemHierCalculateProductCostInterestEntity.MaxRate1,
                        @pmax_rate2 = newEntity.ItemHierCalculateProductCostInterestEntity.MaxRate2,
                        @pmax_operator1 = newEntity.ItemHierCalculateProductCostInterestEntity.Maxoperator1,
                        @pmax_operator2 = newEntity.ItemHierCalculateProductCostInterestEntity.Maxoperator2,
                        @pint_Start_Date = newEntity.ItemHierCalculateProductCostInterestEntity.IntStartDateFormatted,
                        @PAction = v
                    };
                    break;
                case "ALL":
                    objparams = new
                    {
                        @Pproduct_id = newEntity.ItemHierMinMaxAllocationsEntity.TitleId,
                        @Pr2m_group_cd = newEntity.ItemHierMinMaxAllocationsEntity.ReleaseCode,
                        @Pterr_cd = newEntity.ItemHierMinMaxAllocationsEntity.TerritoryCode,
                        @Peff_dt = newEntity.ItemHierMinMaxAllocationsEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierMinMaxAllocationsEntity.ExpirationDateFormatted,
                        @Palloc_pct = newEntity.ItemHierMinMaxAllocationsEntity.AllocationPercentage,
                        @Palloc_amt = newEntity.ItemHierMinMaxAllocationsEntity.AllocationAmount,
                        @Pminmax_id = newEntity.MinMaxId,
                        @Palloc_id = newEntity.NodeId1,
                        @Pstmt_id = newEntity.StatementId,
                        @Pversion_id = newEntity.VersionId,
                        @PAction = v
                    };
                    break;
                case "RCP":
                    if (v == BusinessUtilities.Edit)
                        objparams = new
                        {
                            @Pstmt_id = newEntity.StatementId,
                            @Pitem_cd = newEntity.ItemCode,
                            @Precoup_stmt_id = newEntity.RecoupStmtId,
                            @Precoup_item_cd = newEntity.RecoupItemCode,
                            @Precoup_seq_nbr = newEntity.ItemHierRecoupableStmtEntity.RecoupSequenceNumber,
                            @Precoup_pct = newEntity.ItemHierRecoupableStmtEntity.RecoupPercent,
                            @PAction = v
                        };
                    else
                        objparams = new
                        {
                            @Pstmt_id = newEntity.StatementId,
                            @Pitem_cd = newEntity.ItemCode,
                            @Precoup_stmt_id = newEntity.RefStmtId,
                            @Precoup_seq_nbr = newEntity.ItemHierRecoupableStmtEntity.RecoupSequenceNumber,
                            @Precoup_item_cd = newEntity.ItemHierRecoupableStmtEntity.RecoupItemCode,
                        };
                    break;
                case "MMX":
                    objparams = new
                    {
                        @Pminmax_id = newEntity.NodeId1,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierarchyMinMaxEntity.ItemCode,
                        @Pversion_id = newEntity.VersionId,
                        @Pminmax_ind = newEntity.ItemHierarchyMinMaxEntity.MinIndicator,
                        @Pminmax_desc = newEntity.ItemHierarchyMinMaxEntity.MinMaxDescription,
                        @Palloc_ind = newEntity.ItemHierarchyMinMaxEntity.AllocationTypeCode,
                        @PFaltAmt = newEntity.ItemHierarchyMinMaxEntity.MinMaxFlatAmount,
                        @PAction = v
                    };
                    break;
                case "EXC":
                    break;
                case "EXC-HV":
                    break;
                case "EVT":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pevent_id = newEntity.NodeId1,
                        @Pevent_cd = newEntity.ItemHierEventEntity.EventCode,
                        @Pevent_desc = newEntity.ItemHierEventEntity.EventDescription,
                        @Pevent_type_cd = newEntity.ItemHierEventEntity.EventTypeCode,
                        @Pevent_freq_cd = newEntity.ItemHierEventEntity.EventFrequencyCode,
                        @Pinput_req_ind = 0,
                        @pevery_nbr = newEntity.ItemHierEventEntity.EveryNumber,
                        @PAction = v
                    };
                    break;
                case "CELL":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierarchyGetCellEntity.StatementItemCode,
                        @Pitem_desc = newEntity.ItemHierarchyGetCellEntity.StatementItemDescription,
                        @Peff_dt = newEntity.ItemHierarchyGetCellEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyGetCellEntity.ExpirationDateFormatted,
                        @Pcell_item_cd = newEntity.ItemHierarchyGetCellEntity.CellItemCode,
                        @Pcell_col_nbr = newEntity.ItemHierarchyGetCellEntity.CellColumnContentCode,
                        @Pexclude = newEntity.ItemHierarchyGetCellEntity.ExcludeFromCalcIndicator ? 1 : 0,
                        @Presults = newEntity.ItemHierarchyGetCellEntity.TotalOnlyIndicator ? 1 : 0,
                        @Pwizard = newEntity.ItemHierarchyGetCellEntity.WizardIndicator ? 1 : 0,
                        @PscheduleA = newEntity.ItemHierarchyGetCellEntity.ReportAsSchdAColumn,
                        @Pcell_stmtid = newEntity.ItemHierarchyGetCellEntity.CellStatementId,
                        @pasof_month = newEntity.ItemHierarchyGetCellEntity.AsofMonth,
                        @PAction = v
                    };
                    break;
                case "TDS":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierCalculateTermDealShareEntity.StmtItemCode,
                        @Pitem_desc = newEntity.ItemHierCalculateTermDealShareEntity.StmtItemDescription,
                        @Peff_dt = newEntity.ItemHierCalculateTermDealShareEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierCalculateTermDealShareEntity.ExpirationDateFormatted,
                        @Ptd_share_item_cd = newEntity.ItemHierCalculateTermDealShareEntity.TermDealShareItemCode,
                        @Pdb_location_cd = newEntity.ItemHierCalculateTermDealShareEntity.DbLocationCode,
                        @Pexclude = newEntity.ItemHierCalculateTermDealShareEntity.ExcludeFromCalcIndicator,
                        @Presults = newEntity.ItemHierCalculateTermDealShareEntity.TotalOnlyIndicator,
                        @Pwizard = newEntity.ItemHierCalculateTermDealShareEntity.WizardIndicator,
                        @PscheduleA = newEntity.ItemHierCalculateTermDealShareEntity.ReportAsSchAColumn,
                        @PAction = v
                    };
                    break;
                case "RES":
                    objparams = new
                    {
                        @Pitem_cd = newEntity.ItemHierCalculateResidualsEntity.StmtItemCode,
                        @Pstmt_id = newEntity.StatementId,
                        @Pversion_id = newEntity.VersionId,
                        @Pitem_desc = newEntity.ItemHierCalculateResidualsEntity.StmtItemDescription,
                        @Pdb_location_cd = newEntity.ItemHierCalculateResidualsEntity.DbLocationCode,
                        @Peff_dt = newEntity.ItemHierCalculateResidualsEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierCalculateResidualsEntity.ExpirationDateFormatted,
                        @PResAmtTypeCd = newEntity.ItemHierCalculateResidualsEntity.ResidualsAmountTypeCode,
                        @PResPaidInd = newEntity.ItemHierCalculateResidualsEntity.ResidualsPaidIndicator,
                        @PResGldStkId = newEntity.ItemHierCalculateResidualsEntity.ResidualsGuildStkRoleId,
                        @PResPartId = newEntity.ItemHierCalculateResidualsEntity.ParticipantIndicator,
                        @Pexclude = newEntity.ItemHierCalculateResidualsEntity.ExcludeFromCalcIndicator,
                        @Presults = newEntity.ItemHierCalculateResidualsEntity.TotalOnlyIndicator,
                        @Pwizard = newEntity.ItemHierCalculateResidualsEntity.WizardIndicator,
                        @PscheduleA = newEntity.ItemHierCalculateResidualsEntity.ReportAsSchAColumn,
                        @PAction = v
                    };
                    break;
                case "GRS":
                    objparams = new
                    {
                        @Pitem_cd = newEntity.CalcGrossParticipationEntity.StmtItemCode,
                        @Pstmt_id = newEntity.StatementId,
                        @Pversion_id = newEntity.VersionId,
                        @Pitem_desc = newEntity.CalcGrossParticipationEntity.StmtItemDescription,
                        @Pdb_location_cd = DBNull.Value,
                        @Peff_dt = newEntity.CalcGrossParticipationEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.CalcGrossParticipationEntity.ExpirationDateFormatted,
                        @PThrdPrtyInd = newEntity.CalcGrossParticipationEntity.ThirdPartyIndicator,
                        @PPartBaseAmt = newEntity.CalcGrossParticipationEntity.DeemedPartBaseAmount,
                        @PPreBrkItem = newEntity.CalcGrossParticipationEntity.GrsPartPre,
                        @Pexclude = newEntity.CalcGrossParticipationEntity.ExcludeFromCalcIndicator,
                        @Presults = newEntity.CalcGrossParticipationEntity.TotalOnlyIndicator,
                        @Pwizard = newEntity.CalcGrossParticipationEntity.WizardIndicator,
                        @PscheduleA = newEntity.CalcGrossParticipationEntity.ReportAsSchdAColumn,
                        @PAction = v
                    };
                    break;
                case "HV":
                    objparams = new
                    {
                        @PStmtID = newEntity.StatementId,
                        @Pverid = newEntity.VersionId,
                        @Pitemcd = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.StmtItemCode,
                        @Pitemdesc = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.StmtItemDescription,
                        @Peff_dt = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.ExpirationDateFormatted,
                        @Phvformatcd = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.HvFormatCode,
                        @Pdedresind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.DeductReservesIndicator == false ? 0 : 1,
                        @Ptaxesind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.TaxesIndicator == false ? 0 : 1,
                        @Pdutiesind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.DutiesIndicator == false ? 0 : 1,
                        @Padverind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.AdvertisingIndicator == false ? 0 : 1,
                        @Prevaldevalind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.HvRevaldevalIndicator == false ? 0 : 1,
                        @Phvmfgpkg = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.HvMfgpkg == false ? 0 : 1,
                        @Phvmasind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.HvMasteringIndicator == false ? 0 : 1,
                        @Phvfreightind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.HvFreightshipIndicator == false ? 0 : 1,
                        @Plegalind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.LegalIndicator == false ? 0 : 1,
                        @Proyalind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.RoyalGuildIndicator == false ? 0 : 1,
                        @Potherind = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.OtherIndicator == false ? 0 : 1,
                        @Pitem_str = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.itemStr,
                        @Phv_categ_str = newEntity.ItemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr,
                        @PAction = v
                    };
                    break;
                case "FEE":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierarchyCalcFeeEntity.StatementItemCode,
                        @Pitem_desc = newEntity.ItemHierarchyCalcFeeEntity.StatementItemDescription,
                        @Peff_dt = newEntity.ItemHierarchyCalcFeeEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyCalcFeeEntity.ExpirationDateFormatted,
                        @PdbLoc = newEntity.ItemHierarchyCalcFeeEntity.DblocationCode,
                        @Pexclude = newEntity.ItemHierarchyCalcFeeEntity.ExcludefromcalcIndicator,
                        @Presults = newEntity.ItemHierarchyCalcFeeEntity.TotalonlyIndicator,
                        @Pwizard = newEntity.ItemHierarchyCalcFeeEntity.WizardIndicator,
                        @PscheduleA = newEntity.ItemHierarchyCalcFeeEntity.Rptasschacolumn,
                        @PAction = v
                    };
                    break;
                case "DUE":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierarchyDueEntity.StatementItemCode,
                        @Pitem_desc = newEntity.ItemHierarchyDueEntity.StatementItemDescription,
                        @Peff_dt = newEntity.ItemHierarchyDueEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierarchyDueEntity.ExpirationDateFormatted,
                        @PdbLoc = newEntity.ItemHierarchyDueEntity.DblocationCode,
                        @Pitem_cat = newEntity.ItemHierarchyDueEntity.ItemCategoryCode,
                        @Padvance_bonus = newEntity.ItemHierarchyDueEntity.AdvbonusIndicator,
                        @Padvance_type = newEntity.ItemHierarchyDueEntity.AdvancetypeCode,
                        @Pexclude = newEntity.ItemHierarchyDueEntity.ExcludefromcalcIndicator,
                        @Presults = newEntity.ItemHierarchyDueEntity.TotalonlyIndicator,
                        @Pwizard = newEntity.ItemHierarchyDueEntity.WizardIndicator,
                        @PscheduleA = newEntity.ItemHierarchyDueEntity.Rptasschacolumn,
                        @PAction = v
                    };
                    break;
                case "TOT":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemHierTotalEntity.StatementItemCode,
                        @Pitem_categ_cd = newEntity.ItemHierTotalEntity.ItemCategoryCode,
                        @Pitem_desc = newEntity.ItemHierTotalEntity.StatementItemDescription,
                        @Peff_dt = newEntity.ItemHierTotalEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.ItemHierTotalEntity.ExpirationDateFormatted,
                        @SchA = newEntity.ItemHierTotalEntity.RptAsSchaColumn,
                        @Pexlcalc = newEntity.ItemHierTotalEntity.ExcludefromCalcIndicator == true ? 1 : 0,
                        @Ptotlind = newEntity.ItemHierTotalEntity.TotalOnlyIndicator,
                        @Pwizind = newEntity.ItemHierTotalEntity.WizardIndicator == true ? 1 : 0,
                        @str_list = newEntity.ItemHierTotalEntity.StringList,
                        @PAction = v
                    };
                    break;
                case "ADJ":
                    objparams = new
                    {
                        @Padjust_id = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustId,
                        @Pstmt_id = newEntity.StatementId,
                        @Padjust_item_cd = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustItemCode,
                        @Pcal_source_cd = newEntity.ItemHierAdjustmentItemDetailEntity.CalSourceCode,
                        @Padjust_eff_day_id = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustEffDayId,
                        @Padjust_exp_day_id = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustExpDayId,
                        @Pprocess_eff_day_id = newEntity.ItemHierAdjustmentItemDetailEntity.ProcessEffDayId,
                        @Pcontract_id = newEntity.ItemHierAdjustmentItemDetailEntity.ContractId,
                        @Pproduct_id = newEntity.ItemHierAdjustmentItemDetailEntity.ProductId,
                        @Pterr_cd = newEntity.ItemHierAdjustmentItemDetailEntity.TerrCode,
                        @Pr2m_cd = newEntity.ItemHierAdjustmentItemDetailEntity.R2MCode,
                        @Psource_cd = newEntity.ItemHierAdjustmentItemDetailEntity.SourceCode,
                        @Padjust_reason_cd = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustReasonCode,
                        @Padjust_amt = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustAmount,
                        @Padjust_units = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustUnits,
                        @Padjust_comment = newEntity.ItemHierAdjustmentItemDetailEntity.AdjustComment,
                        @Ptemp_ind = newEntity.ItemHierAdjustmentItemDetailEntity.TempIndicator == false ? 1 : 0,
                        @Pvideo_ind = (newEntity.ItemHierAdjustmentItemDetailEntity.VideoIndicator == false || newEntity.ItemHierAdjustmentItemDetailEntity.VideoIndicator == null) ? 0 : 1,
                        @Pselection_id = newEntity.ItemHierAdjustmentItemDetailEntity.SelectionId,
                        @Plabel_cd = newEntity.ItemHierAdjustmentItemDetailEntity.LabelCode,
                        @Pdata_origin_source_cd = newEntity.ItemHierAdjustmentItemDetailEntity.DataOriginSourceCode,
                        @Pcoll_type_cd = newEntity.ItemHierAdjustmentItemDetailEntity.CollTypeCode,
                        @Prev_type_cd = newEntity.ItemHierAdjustmentItemDetailEntity.RevTypeCode,
                        @Pdist_channel_id = newEntity.ItemHierAdjustmentItemDetailEntity.DistChannelId,
                        @Pdata_origin_cd = newEntity.ItemHierAdjustmentItemDetailEntity.DataOriginCode,
                        @PAction = v
                    };
                    break;
                case "ROY":
                    objparams = new
                    {
                        @Pversion_id = newEntity.VersionId,
                        @Pstmt_id = newEntity.StatementId,
                        @PContract_item_cd = newEntity.ItemHierRoyaltyItemsEntity.ContractItemCode,
                        @Pgl_item_cd = newEntity.ItemHierRoyaltyItemsEntity.GLItemCode,
                        @Pcateg_cd = newEntity.ItemHierRoyaltyItemsEntity.HvCategoryCode,
                        @Preplace_item_cd = newEntity.ItemHierRoyaltyItemsEntity.ReplacesItemCode,
                        @PAction = v
                    };
                    break;
                case "AssignItem":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_str = newEntity.ItemHierAssignItemEntity[0].ItemDescription,
                        @Plvl = newEntity.ItemHierAssignItemEntity[0].ParentLevelNumber
                    };
                    break;
                case "NewVersion":
                    break;
                case "Expression":
                    objparams = new
                    {
                        @PId = newEntity.VersionId,
                        @Ptype = newEntity.ItemHierExpressionEntity.Type,
                        @Pexpression_id = newEntity.ItemHierExpressionEntity.ExpressionId,
                        @Pexpression_string = newEntity.ItemHierExpressionEntity.Expression,
                        @Pexpritem_string = newEntity.ItemHierExpressionEntity.ExpressionItem,
                        @Pcurstmt_id = newEntity.StatementId,
                        @PAction = v,
                        @create_expression_ind = newEntity.ItemHierExpressionEntity.CreateExpressionIndicator,
                    };
                    break;
                case "RoyaltyRates":
                    break;
                case "Fees":
                    objparams = new
                    {
                        @Pfee_item_cd = newEntity.ItemHierarchyFeesEntity.FeeItemCode,
                        @Pterr_cd = newEntity.ItemHierarchyFeesEntity.TerrCode,
                        @Pmfm_cd = newEntity.ItemHierarchyFeesEntity.MFMCode,
                        @Pr2m_group_cd = newEntity.ItemHierarchyFeesEntity.R2MGroupCode,
                        @Pfee_pct = newEntity.ItemHierarchyFeesEntity.FeePercent,
                        @Pfee_numerator = newEntity.ItemHierarchyFeesEntity.FeeNumerator,
                        @Pfee_denominator = newEntity.ItemHierarchyFeesEntity.FeeDenominator,
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemCode,
                        @Pindicator = newEntity.ItemHierarchyFeesEntity.Indicator,
                        @Pstmt_fee_id = newEntity.ItemHierarchyFeesEntity.StmtFeeId,
                        @Pperiod_end_dt = newEntity.ItemHierarchyFeesEntity.PeriodEndDate,
                        @Pperiod_end_amt = newEntity.ItemHierarchyFeesEntity.PeriodEndAmount == null ? 0 : newEntity.ItemHierarchyFeesEntity.PeriodEndAmount,
                        @Pfee_period_id = newEntity.ItemHierarchyFeesEntity.FeePeriodId,
                        @PAction = newEntity.ItemHierarchyFeesEntity.Action
                    };
                    break;
                case "Fees_Replace":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StatementId,
                        @Pitem_cd = newEntity.ItemCode,
                        @Pfrom_fee_pct = newEntity.ItemHierarchyFeesEntity.FromFeePercent,
                        @Pto_fee_pct = newEntity.ItemHierarchyFeesEntity.ToFeePercent
                    };
                    break;
                case "DrillDown":
                    break;
                case "CopyAttributes":
                    objparams = new
                    {
                        @psrc_stmt_id = newEntity.StatementId,
                        @psrc_version_id = newEntity.VersionId,
                        @pdest_stmt_ids = newEntity.ItemHierCopyItemEntity[0].StatementDescription,
                        @pcopy_event_ind = newEntity.ItemHierCopyItemEntity[0].CopyEventIndicator == false ? 0 : 1,
                        @pcopy_inclexcl_ind = newEntity.ItemHierCopyItemEntity[0].CopyInclexclIndicator == false ? 0 : 1,
                        @pcopy_minmax_ind = newEntity.ItemHierCopyItemEntity[0].CopyMinMaxIndicator == false ? 0 : 1,
                        @pcopy_adj_ind = newEntity.ItemHierCopyItemEntity[0].CopyAdjIndicator == false ? 0 : 1,
                        @pexpression_ind = newEntity.ItemHierCopyItemEntity[0].CopyExpressionIndicator == false ? 0 : 1
                    };
                    break;
                case "CopyItem":
                    objparams = new
                    {
                        @psrc_stmt_id = newEntity.StatementId,
                        @psrc_version_id = newEntity.VersionId,
                        @pdest_stmt_ids = newEntity.ItemHierCopyItemEntity[0].StatementDescription,
                        @pcopy_event_ind = newEntity.ItemHierCopyItemEntity[0].CopyEventIndicator == false ? 0 : 1,
                        @pcopy_inclexcl_ind = newEntity.ItemHierCopyItemEntity[0].CopyInclexclIndicator == false ? 0 : 1,
                        @pcopy_minmax_ind = newEntity.ItemHierCopyItemEntity[0].CopyMinMaxIndicator == false ? 0 : 1,
                        @pcopy_adj_ind = newEntity.ItemHierCopyItemEntity[0].CopyAdjIndicator == false ? 0 : 1,
                        @pexpression_ind = newEntity.ItemHierCopyItemEntity[0].CopyExpressionIndicator == false ? 0 : 1
                    };
                    break;
                case "CopyItemUpdate":
                    objparams = new
                    {
                        @psrc_stmt_id = newEntity.StatementId,
                        @psrc_version_id = newEntity.VersionId,
                        @pdest_stmt_ids = newEntity.ItemHierCopyItemEntity[0].StatementDescription,
                        @pcopy_event_ind = newEntity.ItemHierCopyItemEntity[0].CopyEventIndicator == false ? 0 : 1,
                        @pcopy_inclexcl_ind = newEntity.ItemHierCopyItemEntity[0].CopyInclexclIndicator == false ? 0 : 1,
                        @pcopy_minmax_ind = newEntity.ItemHierCopyItemEntity[0].CopyMinMaxIndicator == false ? 0 : 1,
                        @pcopy_adj_ind = newEntity.ItemHierCopyItemEntity[0].CopyAdjIndicator == false ? 0 : 1,
                        @pexpression_ind = newEntity.ItemHierCopyItemEntity[0].CopyExpressionIndicator == false ? 0 : 1
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }

        private DataTable PrepareGridData(DataTable ds)
        {
            DataTable outputTable = new DataTable();
            List<string> columnName = new List<string>();
            int no_of_cols = 0;
            string oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                    no_of_cols = no_of_cols + 1;
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }

            int row_loops = ((ds.Rows.Count + 1) / no_of_cols) - 1;
            int col_loops = (ds.Columns.Count) + (no_of_cols - 2);

            int unique_row = 0;
            int next_row;
            oldRow = "nothingatall";
            for (int i = 0; i <= row_loops + 1; i++)
            {
                outputTable.Rows.Add();
            }
            for (int i = 0; i <= 4; i++)
            {
                columnName.Add("");
                if (i == 0)
                    outputTable.Columns.Add("Description");
                else if (i == 1)
                    outputTable.Columns.Add("RowNbr");
                else
                    outputTable.Columns.Add("");
            }
            oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                {
                    outputTable.Columns.Add(row[5].ToString().Trim().Replace(" ", ""));
                    columnName.Add(row[5].ToString().Trim());
                }
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }
            oldRow = "nothingatall";
            int iRow = 0;
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) && unique_row > 0)
                    unique_row = unique_row - 1;
                if ((row[1] == DBNull.Value ? oldRow != null : row[1].ToString().Trim() != oldRow))
                {
                    for (int iCol = 0; iCol < 3; iCol++)
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow][iCol].ToString().Trim();

                    for (int ctr = 1; ctr <= no_of_cols; ctr++)
                        outputTable.Rows[unique_row][4] = outputTable.Rows[unique_row][4].ToString().Trim() + ds.Rows[iRow + ctr - 1][4].ToString().Trim();
                    next_row = 0;
                    for (int iCol = 5; iCol < col_loops; iCol++)
                    {
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow + next_row][6] == DBNull.Value ? null : ds.Rows[iRow + next_row][6].ToString().Trim();
                        next_row = next_row + 1;
                    }
                }
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
                unique_row = unique_row + 1;
                iRow++;
            }
            for (int iCol = 5; iCol < col_loops; iCol++)
                outputTable.Rows[row_loops + 1][iCol] = columnName[iCol];
            return outputTable;
        }
    }

    public class BLSetupStmtItemHierarchyDetail : IBLSetupStmtItemHierarchyDetail
    {
        private readonly ISetupStmtItemHierarchyDetailRepository _SetupStmtItemHierarchyDetailRepo;

        public BLSetupStmtItemHierarchyDetail(ISetupStmtItemHierarchyDetailRepository SetupStmtItemHierarchyDetailRepo)
        {
            _SetupStmtItemHierarchyDetailRepo = SetupStmtItemHierarchyDetailRepo;
        }

        public List<SetupStmtItemHierarchyTreeModel> GetRecordList(SetupStmtItemHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            List<SetupStmtItemHierarchyTreeModel> objResultData = _SetupStmtItemHierarchyDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pversion_id = searchContext.VersionId, @Pitem_cd = searchContext.ItemCode, }, true, message).EntityList;
            objResultData.Where(o => o.NodeId == o.NodeParentId && o.NodeId1 == null).ToList().ForEach(d => d.NodeLevelNumber = 1);
            return objResultData;
        }
    }

    public class BLSetupStmtItemHierAdjustmentHistory : IBLSetupStmtItemHierAdjustmentHistory
    {
        private readonly ISetupStmtItemHierAdjustmentHistoryListRepository _SetupStmtItemHierAdjustmentHistoryListRepo;
        private readonly ISetupStmtItemHierAdjustmentCopyToListRepository _SetupStmtItemHierAdjustmentCopyToListRepo;
        private readonly ISetupStmtItemHierAdjustmentCopyToUpdateRepository _SetupStmtItemHierAdjustmentCopyToUpdateRepo;
        private readonly ISetupStmtItemHierAdjustmentPermanentRepository _SetupStmtItemHierAdjustmentPermanentRepo;

        public BLSetupStmtItemHierAdjustmentHistory(ISetupStmtItemHierAdjustmentHistoryListRepository SetupStmtItemHierAdjustmentHistoryListRepo, ISetupStmtItemHierAdjustmentCopyToListRepository SetupStmtItemHierAdjustmentCopyToListRepo,
            ISetupStmtItemHierAdjustmentCopyToUpdateRepository SetupStmtItemHierAdjustmentCopyToUpdateRepo, ISetupStmtItemHierAdjustmentPermanentRepository SetupStmtItemHierAdjustmentPermanentRepo)
        {
            _SetupStmtItemHierAdjustmentHistoryListRepo = SetupStmtItemHierAdjustmentHistoryListRepo;
            _SetupStmtItemHierAdjustmentCopyToListRepo = SetupStmtItemHierAdjustmentCopyToListRepo;
            _SetupStmtItemHierAdjustmentCopyToUpdateRepo = SetupStmtItemHierAdjustmentCopyToUpdateRepo;
            _SetupStmtItemHierAdjustmentPermanentRepo = SetupStmtItemHierAdjustmentPermanentRepo;
        }

        public List<ItemHierAdjustmentHistoryEntity> GetRecordList(ItemHierAdjustmentHistoryEntity searchContext, ExceptionMessage message)
        {
            return _SetupStmtItemHierAdjustmentHistoryListRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pitem_cd = searchContext.ItemCode, @Pday_dt = searchContext.DayDate }, true, message, true).EntityList;
        }

        public List<ItemHierAdjustmentCopyToEntity> GetCopyToList(ItemHierAdjustmentCopyToEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ItemHierAdjustmentCopyToEntity> ModelData = _SetupStmtItemHierAdjustmentCopyToListRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pitem_cd = searchContext.ItemCode, @Pday_dt = searchContext.DayDate }, true, message);
            if (ModelData != null)
                for (int i = 0; i < ModelData.EntityList.Count; i++)
                    ModelData.EntityList[i].MyIndex = i;
            return ModelData.EntityList;
        }

        public ItemHierAdjustmentHistoryEntity Update(ItemHierAdjustmentHistoryEntity updateEntity, ExceptionMessage message)
        {
            ItemHierAdjustmentHistoryEntity ModelData = new ItemHierAdjustmentHistoryEntity();
            switch (updateEntity.ActionType)
            {
                case "CopyToUpdate":
                    MainViewModel<ItemHierAdjustmentCopyToEntity> ItemHierAdjustmentCopyToUpdateEntity = _SetupStmtItemHierAdjustmentCopyToUpdateRepo.SaveUpdateDeleteSPData(new { @Padjust_id_list = updateEntity.AdjustmentIdList, @Pstmt_id_list = updateEntity.StmtIdList, @Pday_id = updateEntity.DayDate }, true, message);
                    ModelData.ItemHierAdjustmentCopyToUpdateEntity = ItemHierAdjustmentCopyToUpdateEntity.EntityList != null ? ItemHierAdjustmentCopyToUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Permanent":
                    MainViewModel<ItemHierAdjustmentHistoryEntity> ItemHierAdjustmentPermanentEntity = _SetupStmtItemHierAdjustmentPermanentRepo.SaveUpdateDeleteSPData(new { @Padjust_id = updateEntity.AdjustId }, true, message);
                    ModelData.ItemHierAdjustmentPermanentEntity = ItemHierAdjustmentPermanentEntity.EntityList != null ? ItemHierAdjustmentPermanentEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }
    }

    public class BLEventCode : IBLEventCode
    {
        private readonly IEventCodeRepository _EventCodeRepo;

        public BLEventCode(IEventCodeRepository EventCodeRepo)
        {
            _EventCodeRepo = EventCodeRepo;
        }

        public List<EventCodeEntity> GetRecordList(EventCodeEntity searchContext, ExceptionMessage message)
        {
            return _EventCodeRepo.GetSPData(new { @Pevent_cd = searchContext.EventCode, @Pevent_desc = searchContext.EventDescription, @PInd = searchContext.Indicator, @PStmtID = searchContext.StmtId }, true, message).EntityList;
        }
    }
    #endregion

    #region Setup Stmt Format
    public class BLFormat : IBLFormat
    {
        private readonly IFormatRepository _FormatRepo;
        private readonly IAddRowDetailRepository _AddRowDetailRepo;
        private readonly IAddRowAUDRepository _AddRowAUDRepo;
        private readonly IAddColumnDetailRepository _AddColumnDetailRepo;
        private readonly IAddColumnAUDRepository _AddColumnAUDRepo;
        private readonly IAddFormatDetailRepository _AddFormatDetailRepo;
        private readonly IAddFormatAUDRepository _AddFormatAUDRepo;
        private readonly IAssignItemDetailRepository _AssignItemDetailRepo;
        private readonly IAssignItemAUDRepository _AssignItemAUDRepo;
        private readonly IPreviewHeaderRepository _PreviewHeaderRepo;
        private readonly IPreviewListRepository _PreviewListRepo;
        private readonly IFormatResequenceRepository _FormatResequenceRepo;
        private readonly IItemRefRepository _ItemRefRepo;
        private readonly IItemRefApplyRemoveRepository _ItemRefApplyRemoveRepo;
        private readonly IItemRefStmtIdRepository _ItemRefStmtIdRepo;

        public BLFormat(IFormatRepository FormatRepo, IAddRowDetailRepository AddRowDetailRepo, IAddRowAUDRepository AddRowAUDRepo,
            IAddColumnDetailRepository AddColumnDetailRepo, IAddColumnAUDRepository AddColumnAUDRepo, IAddFormatDetailRepository AddFormatDetailRepo,
            IAddFormatAUDRepository AddFormatAUDRepo, IAssignItemDetailRepository AssignItemDetailRepo,
            IAssignItemAUDRepository AssignItemAUDRepo, IPreviewHeaderRepository PreviewHeaderRepo, IPreviewListRepository PreviewListRepo,
            IFormatResequenceRepository FormatResequenceRepo,
            IItemRefRepository ItemRefRepo, IItemRefApplyRemoveRepository ItemRefApplyRemoveRepo, IItemRefStmtIdRepository ItemRefStmtIdRepo)
        {
            _FormatRepo = FormatRepo;
            _AddRowDetailRepo = AddRowDetailRepo;
            _AddRowAUDRepo = AddRowAUDRepo;
            _AddColumnDetailRepo = AddColumnDetailRepo;
            _AddColumnAUDRepo = AddColumnAUDRepo;
            _AddFormatDetailRepo = AddFormatDetailRepo;
            _AddFormatAUDRepo = AddFormatAUDRepo;
            _AssignItemDetailRepo = AssignItemDetailRepo;
            _AssignItemAUDRepo = AssignItemAUDRepo;
            _PreviewHeaderRepo = PreviewHeaderRepo;
            _PreviewListRepo = PreviewListRepo;
            _FormatResequenceRepo = FormatResequenceRepo;
            _ItemRefRepo = ItemRefRepo;
            _ItemRefApplyRemoveRepo = ItemRefApplyRemoveRepo;
            _ItemRefStmtIdRepo = ItemRefStmtIdRepo;
        }

        public List<FormatEntity> GetRecordList(FormatEntity searchContext, ExceptionMessage message)
        {
            List<FormatEntity> objData = new List<FormatEntity>();
            if (searchContext.WindoFlag == "ItemRef")
            {
                var dsData = _ItemRefRepo.GetSPDataSet(new { @Pstmt_id = searchContext.StmtId, @Pref_stmt_id = searchContext.RefStmtId, @Pref_row_nbr = searchContext.RowNumber, @Pref_column_nbr_seq = searchContext.ColumnSeqNbr }, true, message);
                if (dsData != null)
                {
                    objData.Add(new FormatEntity());
                    objData[0].FormatDynamicData = PrepareGridData(dsData.Entity.Tables[0]);
                }
            }
            else
            {
                var dsData = _FormatRepo.GetSPDataSet(new { @Pstmt_id = searchContext.StmtId }, true, message);
                if (dsData != null)
                {
                    objData.Add(new FormatEntity());
                    objData[0].FormatDynamicData = dsData.Entity.Tables[0];
                }
            }
            return objData;
        }

        public FormatEntity GetRecordDetail(FormatEntity searchContext, ExceptionMessage message)
        {
            FormatEntity ModelData = new FormatEntity();
            switch (searchContext.WindoFlag)
            {
                case "R":
                    MainViewModel<AddRowEntity> AddRowEntity = _AddRowDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Prow_nbr = searchContext.RowNumber }, true, message);
                    ModelData.AddRowEntity = AddRowEntity.EntityList != null ? AddRowEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "C":
                    MainViewModel<AddColumnEntity> AddColumnEntity = _AddColumnDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pcolumn_seq_nbr = searchContext.ColumnSeqNbr }, true, message);
                    ModelData.AddColumnEntity = AddColumnEntity.EntityList != null ? AddColumnEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FO":
                    MainViewModel<AddFormatEntity> AddFormatEntity = _AddFormatDetailRepo.GetSPData(new { @Plimit_ind = searchContext.LimitInd, @Pstmt_id = searchContext.StmtId, @Prow_nbr = searchContext.RowNumber, @Pcolumn_seq_nbr = searchContext.ColumnSeqNbr }, true, message);
                    ModelData.AddFormatEntity = AddFormatEntity.EntityList != null ? AddFormatEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "AI":
                    MainViewModel<AssignItemEntity> AssignItemEntity = _AssignItemDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId }, true, message);
                    if (AssignItemEntity.EntityList != null)
                        for (int i = 0; i < AssignItemEntity.EntityList.Count; i++)
                            AssignItemEntity.EntityList[i].MyIndex = i;
                    ModelData.AssignItemEntityList = AssignItemEntity.EntityList;
                    break;
                case "PH":
                    MainViewModel<PreviewHeaderEntity> PreviewHeaderEntity = _PreviewHeaderRepo.GetSPData(new { @stmt_id = searchContext.StmtId, @day_id = searchContext.DayId }, true, message);
                    ModelData.PreviewHeaderEntity = PreviewHeaderEntity.EntityList;
                    break;
                case "PL":
                    MainViewModel<PreviewListEntity> PreviewListEntity = _PreviewListRepo.GetSPData(new { @stmt_id = searchContext.StmtId, @format_ind = searchContext.FormatIndicator }, true, message);
                    ModelData.PreviewListEntity = PreviewListEntity.EntityList;
                    break;
                case "ItemRef":
                    MainViewModel<ItemRefEntity> ItemRefEntity = _ItemRefStmtIdRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Prow_nbr = searchContext.RowNumber, @Pcol_seq_nbr = searchContext.ColumnSeqNbr }, true, message);
                    ModelData.ItemRefEntity = ItemRefEntity.EntityList != null ? ItemRefEntity.EntityList.FirstOrDefault() : null;
                    break;
            }
            return ModelData;
        }

        public void Add(FormatEntity newEntity, ExceptionMessage message)
        {
            switch (newEntity.WindoFlag)
            {
                case "R":
                    MainViewModel<AddRowEntity> AddRowEntityData = _AddRowAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "C":
                    MainViewModel<AddColumnEntity> AddColumnEntityData = _AddColumnAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "FO":
                    MainViewModel<AddFormatEntity> AddFormatEntityData = _AddFormatAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "AI":
                    MainViewModel<AssignItemEntity> AssignItemEntityData = _AssignItemAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
            }
        }

        public FormatEntity Delete(FormatEntity deleteEntity, ExceptionMessage message)
        {
            FormatEntity ModelData = new FormatEntity();
            switch (deleteEntity.WindoFlag)
            {
                case "R":
                    MainViewModel<AddRowEntity> AddRowEntityData = _AddRowAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), true, message);
                    ModelData = null;
                    break;
                case "C":
                    MainViewModel<AddColumnEntity> AddColumnEntityData = _AddColumnAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), true, message);
                    ModelData = null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public FormatEntity Update(FormatEntity updateEntity, ExceptionMessage message)
        {
            FormatEntity ModelData = new FormatEntity();
            switch (updateEntity.WindoFlag)
            {
                case "R":
                    MainViewModel<AddRowEntity> AddRowEntityData = _AddRowAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData = null;
                    break;
                case "DI":
                    MainViewModel<AssignItemEntity> UnAssignItemEntity = _AssignItemAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.AssignItemEntity = null;
                    break;

                case "ReSeq":
                    MainViewModel<FormatEntity> formatEntity = _FormatResequenceRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData = null;
                    break;
                case "ItemRef":
                    MainViewModel<ItemRefEntity> ItemRefEntity = _ItemRefApplyRemoveRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData = null;
                    break;
                case "C":
                    MainViewModel<AddColumnEntity> AddColumnEntityData = _AddColumnAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData = null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(FormatEntity newEntity, char v)
        {
            object objparams = new object();
            switch (newEntity.WindoFlag)
            {
                case "R":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Prow_nbr = newEntity.RowNumber,
                        @Prow_seq_nbr = newEntity.AddRowEntity.RowSeqNbr,
                        @Pstmt_section_cd = newEntity.AddRowEntity.StmtSectionCd,
                        @Prow_label = newEntity.AddRowEntity.RowLabel,
                        @Pprint_ind = (string.IsNullOrEmpty(newEntity.AddRowEntity.PrintInd) ? newEntity.AddRowEntity.PrintInd : "0"),
                        @Pinsert_item_cd = newEntity.AddRowEntity.InsertItemCd,
                        @Pinsert_item_content_cd = newEntity.AddRowEntity.InsertItemContentCd,
                        @Ppage_break_ind = newEntity.AddRowEntity.PageBreakInd,
                        @Pcarry_forward_ind = newEntity.AddRowEntity.CarryForwardInd,
                        @Pstart_recalc_ind = newEntity.AddRowEntity.StartRecalcInd,
                        @PAction = v,
                        @Pnew_row_nbr = newEntity.AddRowEntity.NewRowNbr,
                    };
                    break;

                case "C":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Pcolumn_nbr = newEntity.AddColumnEntity.ColumnNbr,
                        @Pcolumn_seq_nbr = newEntity.ColumnSeqNbr,
                        @Pcolumn_label = newEntity.AddColumnEntity.ColumnLabel,
                        @Pcolumn_content_cd = newEntity.AddColumnEntity.ColumnContentCd,
                        @Pdatatype_cd = newEntity.AddColumnEntity.DatatypeCd,
                        @Pprint_ind = newEntity.AddColumnEntity.PrintInd,
                        @PAction = v
                    };
                    break;

                case "FO":
                    objparams = new
                    {
                        @Plimit_ind = newEntity.LimitInd,
                        @Pstmt_id = newEntity.StmtId,
                        @Prow_nbr = newEntity.RowNumber,
                        @Pcolumn_seq_nbr = newEntity.ColumnSeqNbr,
                        @Pto_row_nbr = newEntity.LimitInd == "1" ? null : newEntity.ToRowNumber,
                        @Pto_column_seq_nbr = newEntity.ToColumnSeqNbr,
                        @Pfont_cd = newEntity.AddFormatEntity.FontCd,
                        @Pfont_style_cd = newEntity.AddFormatEntity.FontStyleCd,
                        @Pfont_color_cd = newEntity.AddFormatEntity.FontColorCd,
                        @Phorizontal_alignment_cd = newEntity.AddFormatEntity.HorizontalAlignmentCd,
                        @Pvertical_alignment_cd = newEntity.AddFormatEntity.VerticalAlignmentCd,
                        @Pwrap_text_ind = newEntity.AddFormatEntity.WrapTextInd,
                        @Punderline_type_cd = newEntity.AddFormatEntity.UnderlineTypeCd,
                        @Pfont_size_cd = newEntity.AddFormatEntity.FontSizeCd,
                        @Pmask_cd = newEntity.AddFormatEntity.MaskCd,
                        @PAction = v == BusinessUtilities.Add ? (object)DBNull.Value : v
                    };
                    break;
                case "AI":
                case "DI":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Prow_nbr = newEntity.RowNumber,
                        @Pcolumn_seq_nbr = newEntity.ColumnSeqNbr,
                        @Pitem_cd = newEntity.AssignItemEntity.StmtItemCd,
                        @Plevel_ind = newEntity.AssignItemEntity.LevelInd,
                        @PAction = v
                    };
                    break;
                case "ReSeq":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Ptype_ind = newEntity.TypeIndex,
                        @PStr_Seq = newEntity.StringSequence
                    };
                    break;
                case "ItemRef":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Pcol_nbr_seq = newEntity.ColumnSeqNbr,
                        @Prow_nbr = newEntity.RowNumber,
                        @Pref_stmt_id = newEntity.RefStmtId,
                        @Pref_col_nbr_seq = newEntity.ItemRefEntity.RefColumnNbr,
                        @Pref_row_nbr = newEntity.ItemRefEntity.RefRowNbr,
                        @Action = newEntity.ItemRefEntity.Action
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }

        private DataTable PrepareGridData(DataTable ds)
        {
            DataTable outputTable = new DataTable();
            List<string> columnName = new List<string>();
            int no_of_cols = 0;
            string oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                    no_of_cols = no_of_cols + 1;
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }

            int row_loops = ((ds.Rows.Count + 1) / no_of_cols) - 1;
            int col_loops = (ds.Columns.Count) + (no_of_cols - 2);

            int unique_row = 0;
            int next_row;
            oldRow = "nothingatall";
            for (int i = 0; i <= row_loops + 1; i++)
            {
                outputTable.Rows.Add();
            }
            for (int i = 0; i <= 4; i++)
            {
                columnName.Add("");
                if (i == 0)
                    outputTable.Columns.Add("Description");
                else if (i == 1)
                    outputTable.Columns.Add("RowNbr");
                else
                    outputTable.Columns.Add("");
            }
            oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                {
                    outputTable.Columns.Add(row[5].ToString().Trim().Replace(" ", ""));
                    columnName.Add(row[5].ToString().Trim());
                }
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }
            oldRow = "nothingatall";
            int iRow = 0;
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) && unique_row > 0)
                    unique_row = unique_row - 1;
                if ((row[1] == DBNull.Value ? oldRow != null : row[1].ToString().Trim() != oldRow))
                {
                    for (int iCol = 0; iCol < 3; iCol++)
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow][iCol].ToString().Trim();

                    for (int ctr = 1; ctr <= no_of_cols; ctr++)
                        outputTable.Rows[unique_row][4] = outputTable.Rows[unique_row][4].ToString().Trim() + ds.Rows[iRow + ctr - 1][4].ToString().Trim();
                    next_row = 0;
                    for (int iCol = 5; iCol < col_loops; iCol++)
                    {
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow + next_row][6] == DBNull.Value ? null : ds.Rows[iRow + next_row][6].ToString().Trim();
                        next_row = next_row + 1;
                    }
                }
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
                unique_row = unique_row + 1;
                iRow++;
            }
            for (int iCol = 5; iCol < col_loops; iCol++)
                outputTable.Rows[row_loops + 1][iCol] = columnName[iCol];
            return outputTable;
        }
    }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public class BLSetupStmtSchdAHierarchy : IBLSetupStmtSchdAHierarchy
    {
        private readonly ISetupStmtSchdAHierarchyRepository _ScheduleAHierarchyRepo;
        private readonly ISetupStmtSchdAHierarchyDetailRepository _ScheduleAHierarchyDetailRepo;
        private readonly ISetupStmtSchdAHierarchyAUDRepository _ScheduleAHierarchyAUDRepo;


        public BLSetupStmtSchdAHierarchy(ISetupStmtSchdAHierarchyRepository ScheduleAHierarchyRepo, ISetupStmtSchdAHierarchyDetailRepository ScheduleAHierarchyDetailRepo, ISetupStmtSchdAHierarchyAUDRepository ScheduleAHierarchyAUDRepo)
        {
            _ScheduleAHierarchyRepo = ScheduleAHierarchyRepo;
            _ScheduleAHierarchyDetailRepo = ScheduleAHierarchyDetailRepo;
            _ScheduleAHierarchyAUDRepo = ScheduleAHierarchyAUDRepo;
        }

        public List<SetupStmtScheduleAHierarchyTreeModel> GetRecordList(SetupStmtScheduleAHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            return _ScheduleAHierarchyRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId }, true, message).EntityList;
        }

        public SetupStmtScheduleAHierarchyEntity GetRecordDetail(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupStmtScheduleAHierarchyEntity> ModelData = _ScheduleAHierarchyDetailRepo.GetSPData(new { @Pcol_id = searchContext.ColumnId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupStmtScheduleAHierarchyEntity addEntity, ExceptionMessage message)
        {
            _ScheduleAHierarchyAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public void Delete(SetupStmtScheduleAHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            _ScheduleAHierarchyAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
        }

        public SetupStmtScheduleAHierarchyEntity Update(SetupStmtScheduleAHierarchyEntity updateEntity, ExceptionMessage message)
        {
            return _ScheduleAHierarchyAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupStmtScheduleAHierarchyEntity entity, char action)
        {
            return new
            {
                @Pcolumn_id = entity.ColumnId,
                @Pcolumn_type_cd = entity.ColumnTypeCode,
                @Pcolumn_cd = entity.ColumnCode,
                @Pcolumn_heading_1 = entity.ColumnHeading1 == "" ? null : entity.ColumnHeading1,
                @Pcolumn_heading_2 = entity.ColumnHeading2 == "" ? null : entity.ColumnHeading2,
                @Pcolumn_heading_3 = entity.ColumnHeading3 == "" ? null : entity.ColumnHeading3,
                @Pstmt_id = entity.StatementId,
                @PAction = action
            };

        }
    }

    public class BLSetupStmtSchdAHierarchyColumnOrder : IBLSetupStmtSchdAHierarchyColumnOrder
    {
        private readonly ISetupStmtSchdAHierarchyColumnOrderRepository _ScheduleAHierarchyColumnOrderRepo;
        private readonly ISetupStmtSchdAHierarchyResequenceRepository _ScheduleAHierarchyResequenceRepo;

        public BLSetupStmtSchdAHierarchyColumnOrder(ISetupStmtSchdAHierarchyColumnOrderRepository ScheduleAHierarchyColumnOrderRepo, ISetupStmtSchdAHierarchyResequenceRepository ScheduleAHierarchyResequenceRepo)
        {
            _ScheduleAHierarchyColumnOrderRepo = ScheduleAHierarchyColumnOrderRepo;
            _ScheduleAHierarchyResequenceRepo = ScheduleAHierarchyResequenceRepo;
        }

        public List<ScheduleAHierarchyColumnOrderEntity> GetRecordList(ScheduleAHierarchyColumnOrderEntity searchContext, ExceptionMessage message)
        {
            return _ScheduleAHierarchyColumnOrderRepo.GetSPData(new { @pStmt_Id = searchContext.StatementId }, true, message).EntityList;
        }

        public ScheduleAHierarchyColumnOrderEntity Resequence(ScheduleAHierarchyColumnOrderEntity resequenceEntity, ExceptionMessage message)
        {
            return _ScheduleAHierarchyResequenceRepo.SaveUpdateDeleteSPData(new { @Pind = resequenceEntity.ResequenceEntity.Indicator, @PStr_Seq = resequenceEntity.ResequenceEntity.StringSequence, @Pstmt_id = resequenceEntity.StatementId }, true, message).Entity;
        }
    }

    public class BLSetupStmtSchdAHierarchyRowOrder : IBLSetupStmtSchdAHierarchyRowOrder
    {
        private readonly ISetupStmtSchdAHierarchyRowOrderRepository _ScheduleAHierarchyRowOrderRepo;
        private readonly ISetupStmtSchdAHierarchyRowOrderDetailRepository _ScheduleAHierarchyRowOrderDetailRepo;
        private readonly ISetupStmtSchdAHierarchyRowOrderAUDRepository _ScheduleAHierarchyRowOrderAUDRepo;
        private readonly ISetupStmtSchdAHierarchyResequenceRepository _ScheduleAHierarchyResequenceRepo;

        public BLSetupStmtSchdAHierarchyRowOrder(ISetupStmtSchdAHierarchyRowOrderRepository ScheduleAHierarchyRowOrderRepo, ISetupStmtSchdAHierarchyRowOrderDetailRepository ScheduleAHierarchyRowOrderDetailRepo, ISetupStmtSchdAHierarchyRowOrderAUDRepository ScheduleAHierarchyRowOrderAUDRepo, ISetupStmtSchdAHierarchyResequenceRepository ScheduleAHierarchyResequenceRepo)
        {
            _ScheduleAHierarchyRowOrderRepo = ScheduleAHierarchyRowOrderRepo;
            _ScheduleAHierarchyRowOrderDetailRepo = ScheduleAHierarchyRowOrderDetailRepo;
            _ScheduleAHierarchyRowOrderAUDRepo = ScheduleAHierarchyRowOrderAUDRepo;
            _ScheduleAHierarchyResequenceRepo = ScheduleAHierarchyResequenceRepo;
        }

        public List<ScheduleAHierarchyRowOrderEntity> GetRecordList(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message)
        {
            return _ScheduleAHierarchyRowOrderRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId }, true, message).EntityList;
        }

        public ScheduleAHierarchyRowOrderEntity GetRecordDetail(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ScheduleAHierarchyRowOrderEntity> ModelData = _ScheduleAHierarchyRowOrderDetailRepo.GetSPData(new { @Prow_id = searchContext.RowId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(ScheduleAHierarchyRowOrderEntity addEntity, ExceptionMessage message)
        {
            _ScheduleAHierarchyRowOrderAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public void Delete(ScheduleAHierarchyRowOrderEntity deleteEntity, ExceptionMessage message)
        {
            _ScheduleAHierarchyRowOrderAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
        }

        public ScheduleAHierarchyRowOrderEntity Update(ScheduleAHierarchyRowOrderEntity updateEntity, ExceptionMessage message)
        {
            return _ScheduleAHierarchyRowOrderAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(ScheduleAHierarchyRowOrderEntity entity, char action)
        {
            return new
            {
                @Prow_id = entity.RowId,
                @Pstmt_id = entity.StatementId,
                @Plvl1_r2m_group_cd = entity.Level1R2MGroupCode,
                @Plvl2_r2m_group_cd = entity.Level2R2MGroupCode,
                @Plvl3_r2m_group_cd = entity.Level3R2MGroupCode,
                @Plvl2_terr_cd = entity.Level1TerrCode,
                @Plvl3_terr_cd = entity.Level2TerrCode,
                @Pterr_detail_ind = entity.TerrDetailIndicator ? 1 : 0,
                @PAction = action
            };
        }
    }
    #endregion

    #region Setup Stmt Item Hierarchy Royalty Rate
    public class BLSetupStmtItemHierarchyRoyaltyRate : IBLSetupStmtItemHierarchyRoyaltyRate
    {
        private readonly ISetupStmtItemHierRoyaltyRateListRepository _SetupStmtItemHierRoyaltyRateListRepo;
        private readonly ISetupStmtItemHierRoyaltyRateDetailRepository _SetupStmtItemHierRoyaltyRateDetailRepo;
        private readonly ISetupStmtItemHierRoyaltyRateAUDRepository _SetupStmtItemHierRoyaltyRateAUDRepo;

        public BLSetupStmtItemHierarchyRoyaltyRate(ISetupStmtItemHierRoyaltyRateListRepository SetupStmtItemHierRoyaltyRateListRepo, ISetupStmtItemHierRoyaltyRateDetailRepository SetupStmtItemHierRoyaltyRateDetailRepo, ISetupStmtItemHierRoyaltyRateAUDRepository SetupStmtItemHierRoyaltyRateAUDRepo)
        {
            _SetupStmtItemHierRoyaltyRateListRepo = SetupStmtItemHierRoyaltyRateListRepo;
            _SetupStmtItemHierRoyaltyRateDetailRepo = SetupStmtItemHierRoyaltyRateDetailRepo;
            _SetupStmtItemHierRoyaltyRateAUDRepo = SetupStmtItemHierRoyaltyRateAUDRepo;
        }
        public ItemHierRoyaltyRateEntity GetRecordDetail(ItemHierRoyaltyRateEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ItemHierRoyaltyRateEntity> ModelData = _SetupStmtItemHierRoyaltyRateDetailRepo.GetSPData(new { @Pverid = searchContext.VersionId, @PContId = searchContext.ContractId, @Pterrcd = searchContext.TerritoryCode }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<ItemHierRoyaltyRateEntity> GetRecordList(ItemHierRoyaltyRateEntity searchContext, ExceptionMessage message)
        {
            return _SetupStmtItemHierRoyaltyRateListRepo.GetSPData(new { @Pverid = searchContext.VersionId, @PContId = searchContext.ContractId }, true, message).EntityList;
        }

        public ItemHierRoyaltyRateEntity Update(ItemHierRoyaltyRateEntity updateEntity, ExceptionMessage message)
        {
            return _SetupStmtItemHierRoyaltyRateAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(ItemHierRoyaltyRateEntity entity, char action)
        {
            return new
            {
                @Pverid = entity.VersionId,
                @PContId = entity.ContractId,
                @Pterrcd = entity.TerritoryCode,
                @Pterrind = entity.BreakoutbyTerritoryIndicator,
                @Plicbrkind = entity.BreakoutbyLicenseeIndicator,
                @Prate01 = entity.VHSSellThrough,
                @Prate02 = entity.VHSRental,
                @Prate03 = entity.VHSRentalRevenue,
                @Prate04 = entity.DVDDiscSellThrough,
                @Prate05 = entity.DVDDiscRental,
                @Prate06 = entity.NetLicensingReceiptsSellThrough,
                @Prate07 = entity.NetLicensingReceiptsRental,
                @Prate08 = entity.NetLicensingReceiptsUnalloc,
                @Prate09 = entity.NetLicensingReceiptsRentalRevenue,
                @Prate10 = entity.NoColumnName10,
                @Prate11 = entity.NoColumnName11,
                @Prate12 = entity.NoColumnName12,
                @Paction = action
            };
        }
    }
    #endregion

    #region Territory List Flyoff
    public class BLTerritoryList : IBLTerritoryList
    {
        private readonly ITerritoryListRepository _TerritoryListRepo;

        public BLTerritoryList(ITerritoryListRepository TerritoryListRepo)
        {
            _TerritoryListRepo = TerritoryListRepo;
        }

        public List<TerritoryListEntity> GetRecordList(TerritoryListEntity searchContext, ExceptionMessage message)
        {
            return _TerritoryListRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Pterr_nm = searchContext.TerrCode }, true, message).EntityList;
        }
    }
    #endregion

    #region Setup Stmt Format Excludes
    public class BLSetupStmtFormatExcludes : IBLSetupStmtFormatExcludes
    {
        private readonly IExcludesListRepository _ExcludesListRepo;
        public BLSetupStmtFormatExcludes(IExcludesListRepository ExcludesListRepo)
        {
            _ExcludesListRepo = ExcludesListRepo;
        }

        public List<ExcludesEntity> GetRecordList(ExcludesEntity searchContext, ExceptionMessage message)
        {
            return _ExcludesListRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pcolumn_seq_nbr = searchContext.ColumnSeqNumber }, true, message).EntityList;
        }
    }
    #endregion

    #region Setup Stmt 3rd Party Participations
    public class BLSetupStmtThirdPartyParticipation : IBLSetupStmtThirdPartyParticipation
    {
        private readonly ISetupStmtThirdPartyParticipationListRepository _SetupStmtThirdPartyParticipationListRepo;
        private readonly ISetupStmtThirdPartyParticipationDetailRepository _SetupStmtThirdPartyParticipationDetailRepo;
        private readonly ISetupStmtThirdPartyParticipationAUDRepository _SetupStmtThirdPartyParticipationAUDRepo;
        public BLSetupStmtThirdPartyParticipation(ISetupStmtThirdPartyParticipationListRepository SetupStmtThirdPartyParticipationListRepo, ISetupStmtThirdPartyParticipationDetailRepository SetupStmtThirdPartyParticipationDetailRepo, ISetupStmtThirdPartyParticipationAUDRepository SetupStmtThirdPartyParticipationAUDRepo)
        {
            _SetupStmtThirdPartyParticipationListRepo = SetupStmtThirdPartyParticipationListRepo;
            _SetupStmtThirdPartyParticipationDetailRepo = SetupStmtThirdPartyParticipationDetailRepo;
            _SetupStmtThirdPartyParticipationAUDRepo = SetupStmtThirdPartyParticipationAUDRepo;
        }

        public List<SetupStmtThirdPartyParticipationEntity> GetRecordList(SetupStmtThirdPartyParticipationEntity setupStmtThirdPartyParticipationEntity, ExceptionMessage message)
        {
            return _SetupStmtThirdPartyParticipationListRepo.GetSPData(new { @pgroup_id = setupStmtThirdPartyParticipationEntity.GroupId, @pstmt_id = setupStmtThirdPartyParticipationEntity.StatementId }, message).EntityList;
        }

        public SetupStmtThirdPartyParticipationEntity GetRecordDetail(SetupStmtThirdPartyParticipationEntity setupStmtThirdPartyParticipationEntity, ExceptionMessage message)
        {
            MainViewModel<SetupStmtThirdPartyParticipationEntity> ModelData = _SetupStmtThirdPartyParticipationDetailRepo.GetSPData(new
            {
                @pstmt_id = setupStmtThirdPartyParticipationEntity.StatementId,
                @pthirdparty_contract_id = setupStmtThirdPartyParticipationEntity.ContractId,
                @pthirdparty_stmt_id = setupStmtThirdPartyParticipationEntity.ProcessStmtId
            }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public SetupStmtThirdPartyParticipationEntity Update(SetupStmtThirdPartyParticipationEntity updateEntity, ExceptionMessage message)
        {
            return _SetupStmtThirdPartyParticipationAUDRepo.SaveUpdateDeleteSPData(new
            {

                @pstmt_id = updateEntity.StatementId,
                @pthirdparty_contract_id = updateEntity.ThirdPartyContractId,
                @pthirdparty_stmt_id = updateEntity.ThirdpartyStmtId,
                @pexclude_ind = updateEntity.ExcludeIndicator,
                @pbonus_only_ind = updateEntity.BonusOnlyIndicator,
                @pdeemed_ind = updateEntity.DeemedIndicator,
                @pdeemed_prebreak_pct = updateEntity.DeemedPreBreakPct,
                @pdeemed_postbreak_pct = updateEntity.DeemedPostBreakPct,
                @pdeemed_Stmt_id = updateEntity.DeemedStmtId == 0 ? null : updateEntity.DeemedStmtId,
                @pdeemed_item_CD = updateEntity.DeemedItemCode,
                @pdeemed_initial_comp = updateEntity.DeemedInitialComp,
                @pPart_shr_Stmt_id = updateEntity.PartShareStmtId,
                @ppart_shr_item_CD = updateEntity.PartShareItemCode,
                @pPart_shr_pct = updateEntity.PartSharePct == 0 ? null : updateEntity.PartSharePct,
                @pstmt_episodes_cnt = updateEntity.StmtEpisodesCount,
                @pstmt_episodes_item_cd = updateEntity.StmtEpisodesItemCode == "" ? null : updateEntity.StmtEpisodesItemCode,
                @pthirdparty_episodes_cnt = updateEntity.ThirdPartyEpisodesCount == 0 ? null : updateEntity.ThirdPartyEpisodesCount,
                @pthirdparty_episodes_item_cd = updateEntity.ThirdPartyEpisodesItemCode == "" ? null : updateEntity.ThirdPartyEpisodesItemCode,
                @paction = BusinessUtilities.Edit
            }, message).Entity;
        }
    }
    #endregion
}