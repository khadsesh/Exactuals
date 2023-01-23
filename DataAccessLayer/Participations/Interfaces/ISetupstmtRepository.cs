using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    #region Setup Stmt Main
    public interface ISetupStmtHierarchyRepository : IGenericSPRepository<SetupStmtHierarchyTreeModel, npc_sp_par_getset_stmtlst_Result> { }
    public interface ISetupStmtSearchRepository : IGenericSPRepository<SetupStmtSearchEntity, npc_sp_par_getset_stmtsrch_Result> { }
    public interface ISetupStmtProductDetailRepository : IGenericSPRepository<ContractProductEntity, npc_sp_par_getset_stmtproddetail_Result> { }
    public interface ISetupStmtProductUpdateDeleteRepository : IGenericSPRepository<ContractProductEntity, npc_sp_par_updset_stmtproddetail_Result> { }
    public interface IStmtDocumentAssignDetailRepository : IGenericSPRepository<DocumentBaseEntity, npc_sp_par_getset_stmtassigneddocuments_Result> { }
    public interface IStmtDocumentUnAssignDetailRepository : IGenericSPRepository<DocumentBaseEntity, npc_sp_par_getset_stmtunassigneddocuments_Result> { }
    public interface IStmtDocumentAssignRemoveUpdateRepository : IGenericSPRepository<DocumentBaseEntity, npc_sp_par_updset_conprdassign_Result> { }
    public interface ISetupStmtSelectionRangeDetailsRepository : IGenericSPRepository<SetupStmtSelectionRangeEntity, npc_sp_par_getset_stmtseldetail_Result> { }
    public interface ISetupStmtSelectionRangeAUDRepository : IGenericSPRepository<SetupStmtSelectionRangeEntity, npc_sp_par_updset_stmtseldetail_Result> { }
    public interface ISetupStmtIncludeExcludeDetailsRepository : IGenericSPRepository<SetupStmtIncludeExcludeEntity, npc_sp_par_getset_stmtincexcdetail_Result> { }
    public interface ISetupStmtIncludeExcludeAUDRepository : IGenericSPRepository<SetupStmtIncludeExcludeEntity, npc_sp_par_updset_stmtincexcdetail_Result> { }
    #endregion

    #region Setup Stmt Format
    public interface IFormatRepository : IGenericSPRepository<FormatEntity, npc_sp_par_getset_stmtformatlst_Result> { }

    public interface IAddRowDetailRepository : IGenericSPRepository<AddRowEntity, npc_sp_par_getset_stmtrowdetail_Result> { }
    public interface IAddRowAUDRepository : IGenericSPRepository<AddRowEntity, npc_sp_par_updset_stmtrowdetail_Result> { }

    public interface IAddColumnDetailRepository : IGenericSPRepository<AddColumnEntity, npc_sp_par_getset_stmtcoldetail_Result> { }
    public interface IAddColumnAUDRepository : IGenericSPRepository<AddColumnEntity, npc_sp_par_updset_stmtcoldetail_Result> { }

    public interface IAddFormatDetailRepository : IGenericSPRepository<AddFormatEntity, npc_sp_par_getset_stmtcellformatdetail_Result> { }
    public interface IAddFormatAUDRepository : IGenericSPRepository<AddFormatEntity, npc_sp_par_updset_stmtcellformatdetail_Result> { }

    public interface IAssignItemDetailRepository : IGenericSPRepository<AssignItemEntity, npc_sp_par_getset_stmtassignitmlst_Result> { }
    public interface IAssignItemAUDRepository : IGenericSPRepository<AssignItemEntity, npc_sp_par_updset_stmtassignitmlst_Result> { }

    public interface IPreviewHeaderRepository : IGenericSPRepository<PreviewHeaderEntity, npc_sp_par_getset_stmtprevhdr_Result> { }
    public interface IPreviewListRepository : IGenericSPRepository<PreviewListEntity, npc_sp_par_getset_stmtformatprev_Result> { }

    public interface IExcludesListRepository : IGenericSPRepository<ExcludesEntity, npc_sp_par_getset_stmtcolexcludelst_Result> { }

    public interface IFormatResequenceRepository : IGenericSPRepository<FormatEntity, npc_sp_par_updset_stmtcellformatreseq_Result> { }

    public interface IItemRefRepository : IGenericSPRepository<ItemRefEntity, npc_sp_par_getset_stmtitmreftlst_Result> { }
    public interface IItemRefApplyRemoveRepository : IGenericSPRepository<ItemRefEntity, npc_sp_par_updset_stmtitmreflst_Result> { }
    public interface IItemRefStmtIdRepository : IGenericSPRepository<ItemRefEntity, npc_sp_par_getset_refstmt_Result> { }
    #endregion

    #region Stmt item hierarchy
    public interface ISetupStmtItemHierarchyDetailRepository : IGenericSPRepository<SetupStmtItemHierarchyTreeModel, npc_sp_par_getset_stmtitmlst_Result> { }
    public interface ISetupStmtItemHierContractDetailRepository : IGenericSPRepository<ItemHierarchyContractEntity, npc_sp_par_getset_stmtitmdetail_Result> { }
    public interface ISetupStmtItemHierContractAUDRepository : IGenericSPRepository<ItemHierarchyContractEntity, npc_sp_par_updset_stmtitmdetail_Result> { }

    public interface ISetupStmtItemHierCalcGrossPartDetailRepository : IGenericSPRepository<CalcGrossParticipationEntity, npc_sp_par_getset_stmtitmgrspartdetail_Result> { }
    public interface ISetupStmtItemHierCalcGrossPartAUDRepository : IGenericSPRepository<CalcGrossParticipationEntity, npc_sp_par_updset_stmtitmgrspartdetail_Result> { }

    public interface ISetupStmtItemHierBonusDetailRepository : IGenericSPRepository<ItemHierarchyBonusEntity, npc_sp_par_getset_stmtitmbondetail_Result> { }
    public interface ISetupStmtItemHierBonusAUDRepository : IGenericSPRepository<ItemHierarchyBonusEntity, npc_sp_par_updset_stmtitmbondetail_Result> { }

    public interface ISetupStmtItemHierHomeVideoRoyaltyDetailRepository : IGenericSPRepository<ItemHierarchyHomeVideoRoyaltyEntity, npc_sp_par_getset_stmtitmhvrdetail_Result> { }
    public interface ISetupStmtItemHierHomeVideoRoyaltyAUDRepository : IGenericSPRepository<ItemHierarchyHomeVideoRoyaltyEntity, npc_sp_par_updset_stmtitmhvrdetail_Result> { }
    public interface ISetupStmtItemHierHomeVideoRoyaltyItemListRepository : IGenericSPRepository<ItemHierHomeVideoGridEntity, npc_sp_par_getset_itmhvrlist_Result> { }

    public interface ISetupStmtItemHierAssignItemRepository : IGenericSPRepository<ItemHierAssignItemEntity, npc_sp_par_updset_stmtitemassign_Result> { }

    public interface ISetupStmtItemHierCalculateResidualsDetailRepository : IGenericSPRepository<ItemHierCalculateResidualsEntity, npc_sp_par_getset_stmtitmresdetail_Result> { }
    public interface ISetupStmtItemHierCalculateResidualsAUDRepository : IGenericSPRepository<ItemHierCalculateResidualsEntity, npc_sp_par_updset_stmtitmresdetail_Result> { }

    public interface ISetupStmtItemHierGetCellDetailRepository : IGenericSPRepository<ItemHierarchyGetCellEntity, npc_sp_par_getset_stmtitmcelldetail_Result> { }
    public interface ISetupStmtItemHierGetCellAUDRepository : IGenericSPRepository<ItemHierarchyGetCellEntity, npc_sp_par_updset_stmtitmcelldetail_Result> { }

    public interface ISetupStmtItemHierExpressionDetailRepository : IGenericSPRepository<ItemHierExpressionEntity, sp_par_expression_Result> { }
    public interface ISetupStmtItemHierExpressionValidateRepository : IGenericSPRepository<ItemHierExpressionEntity, npc_sp_par_getSet_stmtitmexpression_validate_Result> { }
    public interface ISetupStmtItemHierExpressionAUDRepository : IGenericSPRepository<ItemHierExpressionEntity, npc_sp_par_updSet_stmtitmexpression_Result> { }

    public interface ISetupStmtItemHierCalculateTermsDealShareDetailRepository : IGenericSPRepository<ItemHierCalculateTermDealShareEntity, npc_sp_par_getset_stmtitmtermdealdetail_Result> { }
    public interface ISetupStmtItemHierCalculateTermsDealShareAUDRepository : IGenericSPRepository<ItemHierCalculateTermDealShareEntity, npc_sp_par_updset_stmtitmtermdealdetail_Result> { }

    public interface ISetupStmtItemHierRoyaltyRateListRepository : IGenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_getset_stmtitmhvrratelst_Result> { }
    public interface ISetupStmtItemHierRoyaltyRateDetailRepository : IGenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_getset_stmtitmhvrratedetail_Result> { }
    public interface ISetupStmtItemHierRoyaltyRateAUDRepository : IGenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_updset_stmtitmhvrratedetail_Result> { }

    public interface ISetupStmtItemHierDueDetailRepository : IGenericSPRepository<ItemHierarchyDueEntity, npc_sp_par_getset_stmtitmduedetail_Result> { }
    public interface ISetupStmtItemHierDueAUDRepository : IGenericSPRepository<ItemHierarchyDueEntity, npc_sp_par_updset_stmtitmduedetail_Result> { }

    public interface ISetupStmtItemHierCalcFeeDetailRepository : IGenericSPRepository<ItemHierarchyCalcFeeEntity, npc_sp_par_getset_stmtitmcalcfeedetail_Result> { }
    public interface ISetupStmtItemHierCalcFeeAUDRepository : IGenericSPRepository<ItemHierarchyCalcFeeEntity, npc_sp_par_updset_stmtitmcalcfeedetail_Result> { }

    public interface ISetupStmtItemHierFeesListRepository : IGenericSPRepository<ItemHierarchyFeesListEntity, npc_sp_par_getset_stmtfeelst_Result> { }
    public interface ISetupStmtItemHierFeesDetailRepository : IGenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_getset_stmtfeedetail_Result> { }
    public interface ISetupStmtItemHierFeesHeaderRepository : IGenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_getset_stmtfeehdr_Result> { }
    public interface ISetupStmtItemHierFeesAUDRepository : IGenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_updset_stmtfeedetail_Result> { }
    public interface ISetupStmtItemHierFeesReplaceRepository : IGenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_updset_stmtfeereplace_Result> { }

    public interface ISetupStmtItemHierCopyItemGetStmtListRepository : IGenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_getset_stmtitm_updateseldet_Result> { }
    public interface ISetupStmtItemHierCopyAttributeUpdateRepository : IGenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_copy_attr_Result> { }
    public interface ISetupStmtItemHierCopyItemRepository : IGenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_Item_copy_Result> { }
    public interface ISetupStmtItemHierCopyItemUpdateRepository : IGenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_Item_copy_update_Result> { }

    public interface ISetupStmtItemHierDrillDownHeaderRepository : IGenericSPRepository<ItemHierDrillDownEntity, npc_sp_par_getset_stmtdrilldownheader_Result> { }
    public interface ISetupStmtItemHierDrillDownDetailRepository : IGenericSPRepository<ItemHierDrillDownEntity, npc_sp_par_getset_stmtdrilldowndetail_Result> { }
    public interface ISetupStmtItemHierDrillDownExtractRepository : IGenericSPRepository<ItemHierDrillDownExtractEntity, npc_sp_par_getset_stmtsumtabledetail_Result> { }
    public interface ISetupStmtItemHierDrillDownExtractDetailRepository : IGenericSPRepository<ItemHierDrillDownExtractEntity, npc_sp_par_getset_stmtsumtableitemdetail_Result> { }

    public interface ISetupStmtItemHierCalculateProductionCostInterestDetailRepository : IGenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_getset_stmtItemIntdetail_Result> { }
    public interface ISetupStmtItemHierCalculateProductionCostInterestDetailAddRepository : IGenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_getset_stmtItemIntdetail_Result> { }
    public interface ISetupStmtItemHierCalculateProductionCostInterestAUDRepository : IGenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_updset_stmtitemintdetail_Result> { }

    public interface ISetupStmtItemHierMinMaxDetailRepository : IGenericSPRepository<ItemHierarchyMinMaxEntity, npc_sp_par_getset_stmtitmminmaxdetail_Result> { }
    public interface ISetupStmtItemHierMinMaxAUDRepository : IGenericSPRepository<ItemHierarchyMinMaxEntity, npc_sp_par_updset_stmtitmminmaxdetail_Result> { }

    public interface ISetupStmtItemHierEventDetailRepository : IGenericSPRepository<ItemHierEventEntity, npc_sp_par_getset_stmtitmeventdetail_Result> { }
    public interface ISetupStmtItemHierEventAUDRepository : IGenericSPRepository<ItemHierEventEntity, npc_sp_par_updset_stmtitmeventdetail_Result> { }

    public interface ISetupStmtItemHierAdjustmentItemDetailRepository : IGenericSPRepository<ItemHierAdjustmentItemDetailEntity, npc_sp_par_getstmt_adjitmdetail_Result> { }
    public interface ISetupStmtItemHierAdjustmentItemDetailAUDRepository : IGenericSPRepository<ItemHierAdjustmentItemDetailEntity, npc_sp_par_updstmt_adjitmdetail_Result> { }

    public interface ISetupStmtItemHierAdjustmentHistoryListRepository : IGenericSPRepository<ItemHierAdjustmentHistoryEntity, npc_sp_par_getstmt_adjitmhistlst_Result> { }
    public interface ISetupStmtItemHierAdjustmentCopyToListRepository : IGenericSPRepository<ItemHierAdjustmentCopyToEntity, npc_sp_par_getstmt_adjitmmasslst_Result> { }
    public interface ISetupStmtItemHierAdjustmentCopyToUpdateRepository : IGenericSPRepository<ItemHierAdjustmentCopyToEntity, npc_sp_par_updstmt_adjitmmasslst_Result> { }
    public interface ISetupStmtItemHierAdjustmentPermanentRepository : IGenericSPRepository<ItemHierAdjustmentHistoryEntity, npc_sp_par_updstmt_adjitmhistmakeperm_Result> { }

    public interface IEventCodeRepository : IGenericSPRepository<EventCodeEntity, npc_sp_com_getmkt_itemeventlist_Result> { }

    public interface ISetupStmtItemHierMinMaxAllocationsDetailRepository : IGenericSPRepository<ItemHierMinMaxAllocationsEntity, npc_sp_par_getset_stmtitmallocdetail_Result> { }
    public interface ISetupStmtItemHierMinMaxAllocationsAUDRepository : IGenericSPRepository<ItemHierMinMaxAllocationsEntity, npc_sp_par_updset_stmtitmallocdetail_Result> { }

    public interface ISetupStmtItemHierAdvanceDetailRepository : IGenericSPRepository<ItemHierAdvanceEntity, npc_sp_par_getset_stmtitmadvdetail_Result> { }
    public interface ISetupStmtItemHierAdvanceAUDRepository : IGenericSPRepository<ItemHierAdvanceEntity, npc_sp_par_updset_stmtitmadvdetail_Result> { }    

    public interface ISetupStmtItemHierTotalAUDRepository : IGenericSPRepository<ItemHierTotalEntity, npc_sp_par_updset_stmtitmtotaldetail_Result> { }
    public interface ISetupStmtItemHierTotalDetailRepository : IGenericSPRepository<ItemHierTotalEntity, npc_sp_par_getset_stmtitmtotaldetail_Result> { }
    public interface ISetupStmtItemHierTotalAvailableRepository : IGenericSPRepository<ItemHierTotalEntity, npc_sp_par_getset_stmtitmtotaldetail_Result> { }

    public interface ISetupStmtItemHierRecoupableStmtAssignRepository : IGenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_updset_stmtitmrecoupassign_Result> { }
    public interface ISetupStmtItemHierRecoupableStmtDetailRepository : IGenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_getset_stmtitmrecoupdetail_Result> { }
    public interface ISetupStmtItemHierRecoupableStmtAUDRepository : IGenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_updset_stmtitmrecoupdetail_Result> { }
    public interface ISetupStmtItemHierRecoupableStmtListRepository : IGenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_getset_stmtitmreftlst_Result> { }

    public interface ISetupStmtItemHierItemDeletionListRepository : IGenericSPRepository<ItemHierDeletionDependencyEntity, npc_sp_par_getstmt_itmdellst_Result> { }

    public interface ISetupStmtItemHierRoyaltyItemsDetailRepository : IGenericSPRepository<ItemHierRoyaltyItemsEntity, npc_sp_par_getset_itmhvrdetail_Result> { }
    public interface ISetupStmtItemHierRoyaltyItemsAUDRepository : IGenericSPRepository<ItemHierRoyaltyItemsEntity, npc_sp_par_updset_itmhvrdetail_Result> { }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public interface ISetupStmtSchdAHierarchyRepository : IGenericSPRepository<SetupStmtScheduleAHierarchyTreeModel, npc_sp_par_getset_schA_tree_Result> { }
    public interface ISetupStmtSchdAHierarchyDetailRepository : IGenericSPRepository<SetupStmtScheduleAHierarchyEntity, npc_sp_par_getset_schacoldetail_Result> { }
    public interface ISetupStmtSchdAHierarchyAUDRepository : IGenericSPRepository<SetupStmtScheduleAHierarchyEntity, npc_sp_par_updset_schacoldetail_Result> { }

    public interface ISetupStmtSchdAHierarchyColumnOrderRepository : IGenericSPRepository<ScheduleAHierarchyColumnOrderEntity, npc_sp_par_getset_schAlst_Result> { }
    public interface ISetupStmtSchdAHierarchyResequenceRepository : IGenericSPRepository<ScheduleAHierarchyColumnOrderEntity, npc_sp_par_updset_schareseq_Result> { }

    public interface ISetupStmtSchdAHierarchyRowOrderRepository : IGenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_getset_scha_rptlvl_Result> { }
    public interface ISetupStmtSchdAHierarchyRowOrderDetailRepository : IGenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_getset_scha_rowdetail_Result> { }
    public interface ISetupStmtSchdAHierarchyRowOrderAUDRepository : IGenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_updset_scharowdetail_Result> { }
    #endregion

    #region Setup Adjustment Report Document Selection
    public interface ISetupAdjustmenDocumentSelectionOverriddenRepository : IGenericSPRepository<SetupDocumentSelectionEntity, npc_sp_par_getset_stmtassigneddocuments_ovridind_Result> { }
    public interface ISetupAdjustmentDocumentSelectionStmtDocumentRepository : IGenericSPRepository<SetupDocumentSelectionEntity, npc_sp_par_updset_stmtdocumentperiod_Result> { }
    #endregion

    #region Territory List Flyoff
    public interface ITerritoryListRepository : IGenericSPRepository<TerritoryListEntity, npc_sp_par_getcont_terrlst_Result> { }
    #endregion

    #region Setup Stmt 3rd Party Participation
    public interface ISetupStmtThirdPartyParticipationDetailRepository : IGenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Getstmt_3rdpartDetail_Result> { }
    public interface ISetupStmtThirdPartyParticipationAUDRepository : IGenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Updstmt_3rdpartDetail_Result> { }
    public interface ISetupStmtThirdPartyParticipationListRepository : IGenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Getstmt_3rdpartlst_Result> { }
    #endregion
}