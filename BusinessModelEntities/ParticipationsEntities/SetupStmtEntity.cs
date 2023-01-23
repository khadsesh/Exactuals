using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    #region Setup Stmt Main
    public class SetupStmtHierarchyEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public string Child { get; set; }
        public string Parent { get; set; }
        public string LevelDescription { get; set; }
        public int LevelNumber { get; set; }
        public int StatementId { get; set; }
        public int StatementSequenceNumber { get; set; }
    }

    public class SetupStmtHierarchyTreeModel : TreeNodeEntity
    {
        public SetupStmtHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int StatementId { get; set; }
        public int? GroupId { get; set; }
        public int? ContractId { get; set; }
        public int StmtSequenceNumber { get; set; }
    }

    public class SetupStmtEntity : BaseEntity
    {
        public string NodeType { get; set; }
        public string NodeId { get; set; }
        public int? NodeId1 { get; set; }
        public int? NodeParentId1 { get; set; }
        public int GroupId { get; set; }
        public int StatementId { get; set; }
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public StmtDocumentEntity StmtDocumentEntity { get; set; }
        public SetupStmtSelectionRangeEntity SetupStmtSelectionRangeEntity { get; set; }
        public SetupStmtIncludeExcludeEntity SetupStmtIncludeExcludeEntity { get; set; }

    }

    public class SetupStmtSearchEntity : BaseEntity
    {
        public int? ParticipantDepartmentCode { get; set; }
        public int GroupId { get; set; }
        public int PartCode { get; set; }
        public int ContractId { get; set; }
        public int StatementId { get; set; }
        public string ObligationNumber { get; set; }
        public string ContractGroupDescription { get; set; }
        public string StatementDescription { get; set; }
        public string StakeholderName { get; set; }
        public int? StakeholderRoleId { get; set; }
        public int? JobCategoryCode { get; set; }
        public int? DealTypeCode { get; set; }
        public int? StatementmtTypeCode { get; set; }
        public string ContractNumberDescription { get; set; }

    }

    public class DocumentBaseEntity : BaseEntity
    {
        public int DocumentId { get; set; }
        public string Document { get; set; }
    }

    public class StmtDocumentEntity : BaseEntity
    {
        public StmtDocumentEntity()
        {
            AssignedDocList = new List<DocumentBaseEntity>();
            UnAssignedDocList = new List<DocumentBaseEntity>();
        }
        public List<DocumentBaseEntity> AssignedDocList { get; set; }
        public List<DocumentBaseEntity> UnAssignedDocList { get; set; }
        public bool ResetIndicator { get; set; }

    }

    public class SetupStmtSelectionRangeEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public int RangeId { get; set; }
        public string ProductNumberType { get; set; }
        public int FromProductNumber { get; set; }
        public int ToProductNumber { get; set; }
    }

    public class SetupStmtIncludeExcludeEntity : BaseEntity
    {
        public int? IncludeIndicator { get; set; }
        public string CalledFrom { get; set; }
        public string R2mGroupCode { get; set; }
        public string R2mGroupDesc { get; set; }
        public string TerritoryCode { get; set; }
        public string ShortName { get; set; }
        public string SourceCode { get; set; }
        public string ProductTitle { get; set; }
        public int StmtId { get; set; }
        public string VersionId { get; set; }
        public string RowNumber { get; set; }
        public string ColumnNumber { get; set; }
        public string ProductId { get; set; }
        public string ExcludeDescription { get; set; }
        public string PeriodfromDate { get; set; }
        public string PeriodtoDate { get; set; }
        public bool VideoIndicator { get; set; }
        public string StgLabelCode { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string DataOriginDescription { get; set; }
        public string CollectionTypeCode { get; set; }
        public string RevenueTypeCode { get; set; }
        public string DistChannelId { get; set; }
        public string SelectionId { get; set; }
        public string LabelCode { get; set; }
        public string DataOriginCode { get; set; }
    }
    #endregion

    #region Setup Stmt Item Hierarchy
    public class SetupStmtItemHierarchyEntity : BaseEntity
    {
        public string NodeType { get; set; }
        public string NodeId { get; set; }
        public int? NodeId1 { get; set; }
        public int? NodeParentId1 { get; set; }
        public int StatementId { get; set; }
        public int? VersionId { get; set; }
        public string ItemCode { get; set; }
        public string ItemPath { get; set; }
        public string ExtractIndicator { get; set; }
        public int? DayId { get; set; }
        public int? DisplayExpression { get; set; }
        public int? MinMaxId { get; set; }
        public string Expression { get; set; }
        public int? RowNumber { get; set; }
        public int? FeeId { get; set; }
        public int? ColumnSequenceNumber { get; set; }
        public string Indicator { get; set; }
        public int? RecoupStmtId { get; set; }
        public string RecoupItemCode { get; set; }
        public int? RefStmtId { get; set; }
        public ItemHierarchyContractEntity ItemHierarchyContractEntity { get; set; }
        public CalcGrossParticipationEntity CalcGrossParticipationEntity { get; set; }
        public ItemHierarchyBonusEntity ItemHierarchyBonusEntity { get; set; }
        public ItemHierarchyHomeVideoRoyaltyEntity ItemHierarchyHomeVideoRoyaltyEntity { get; set; }
        public List<ItemHierAssignItemEntity> ItemHierAssignItemEntity { get; set; }
        public ItemHierNewVersionEntity ItemHierNewVersionEntity { get; set; }
        public ItemHierCalculateResidualsEntity ItemHierCalculateResidualsEntity { get; set; }
        public ItemHierarchyGetCellEntity ItemHierarchyGetCellEntity { get; set; }
        public ItemHierExpressionEntity ItemHierExpressionEntity { get; set; }
        public ItemHierCalculateTermDealShareEntity ItemHierCalculateTermDealShareEntity { get; set; }
        public ItemHierarchyDueEntity ItemHierarchyDueEntity { get; set; }
        public ItemHierarchyCalcFeeEntity ItemHierarchyCalcFeeEntity { get; set; }
        public ItemHierarchyFeesEntity ItemHierarchyFeesEntity { get; set; }
        public List<ItemHierCopyItemEntity> ItemHierCopyItemEntity { get; set; }
        public List<ItemHierDrillDownEntity> ItemHierDrillDownHeaderEntity { get; set; }
        public List<ItemHierDrillDownEntity> ItemHierDrillDownDetailEntity { get; set; }
        public List<ItemHierDrillDownExtractEntity> ItemHierDrillDownExtractEntity { get; set; }
        public List<ItemHierDrillDownExtractEntity> ItemHierDrillDownExtractDetailEntity { get; set; }
        public ItemHierCalculateProductCostInterestEntity ItemHierCalculateProductCostInterestEntity { get; set; }
        public ItemHierarchyMinMaxEntity ItemHierarchyMinMaxEntity { get; set; }
        public ItemHierAdjustmentItemDetailEntity ItemHierAdjustmentItemDetailEntity { get; set; }
        public ItemHierEventEntity ItemHierEventEntity { get; set; }
        public ItemHierMinMaxAllocationsEntity ItemHierMinMaxAllocationsEntity { get; set; }
        public ItemHierAdvanceEntity ItemHierAdvanceEntity { get; set; }
        public ItemHierTotalEntity ItemHierTotalEntity { get; set; }
        public List<ItemHierTotalEntity> ItemHierTotalEntityList { get; set; }
        public ItemHierRecoupableStmtEntity ItemHierRecoupableStmtEntity { get; set; }
        public List<ItemHierRecoupableStmtEntity> ItemHierRecoupableStmtEntityList { get; set; }
        public List<ItemHierDeletionDependencyEntity> ItemHierDeletionDependencyEntity { get; set; }
        public ItemHierRoyaltyItemsEntity ItemHierRoyaltyItemsEntity { get; set; }
    }

    public class SetupStmtItemHierarchyDetailEntity : BaseEntity
    {
    }

    public class SetupStmtItemHierarchyTreeModel : TreeNodeEntity
    {
        public SetupStmtItemHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int StatementId { get; set; }
        public string ItemCode { get; set; }
        public string DBFlag { get; set; }
        public int? MinMaxId { get; set; }
        public int? RecoupStatementId { get; set; }
        public string RecoupItemCd { get; set; }
        public int? RecoupSequemceNumber { get; set; }
        public int? VersionId { get; set; }
        public string Indicator { get; set; }
    }

    public class ItemHierarchyContractEntity : BaseEntity
    {
        public string StatementItemCode { get; set; }
        public string ItemCategoryDesc { get; set; }
        public string StatementItemDesc { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string DbLocationDesc { get; set; }
        public int ItemCategoryCode { get; set; }
        public string DbLocationCode { get; set; }
        public string EventCd { get; set; }
        public string EventDesc { get; set; }
        public string ConstantDate { get; set; }
        public string ConstantDateFormatted { get; set; }
        public string ConstantAmount { get; set; }
        public string ConstantString { get; set; }
        public int? ReportAsSchAColumn { get; set; }
        public bool? ExcludeFromCalcInd { get; set; }
        public int? TotalOnlyInd { get; set; }
        public bool WizardInd { get; set; }
        public string Expr { get; set; }
    }

    public class CalcGrossParticipationEntity : BaseEntity
    {
        public string StmtItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public bool ThirdPartyIndicator { get; set; }
        public string DeemedPartBaseAmount { get; set; }
        public string DeemedBaseItemDescription { get; set; }
        public string GrsPartPre { get; set; }
        public string PreBreakItemDescription { get; set; }
        public bool ExcludeFromCalcIndicator { get; set; }
        public bool TotalOnlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
        public int? ReportAsSchdAColumn { get; set; }
    }

    public class ItemHierarchyBonusEntity : BaseEntity
    {
        public string StatementItemCode { get; set; }
        public string StatementItemDescription1 { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int AdvanceTypeCode { get; set; }
        public decimal AdvanceAmount { get; set; }
        public int ParticipantStkRoleId { get; set; }
        public string SName { get; set; }
        public int? DaystoPayNumber { get; set; }
        public bool AdminFeeIndicator { get; set; }
        public int PaymentActionCode { get; set; }
        public int? ContactStkRoleId { get; set; }
        public string CheckDateFormatted { get; set; }
        public string StatementItemDescription2 { get; set; }
        public int? ContactName { get; set; }
        public string Expression { get; set; }
    }

    public class ItemHierarchyHomeVideoRoyaltyEntity : BaseEntity
    {
        public ItemHierarchyHomeVideoRoyaltyEntity()
        {
            ItemHierHomeVideoGridEntityList = new List<ItemHierHomeVideoGridEntity>();
        }
        public string StmtItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int HvFormatCode { get; set; }
        public bool DeductReservesIndicator { get; set; }
        public bool TaxesIndicator { get; set; }
        public bool DutiesIndicator { get; set; }
        public bool AdvertisingIndicator { get; set; }
        public bool HvRevaldevalIndicator { get; set; }
        public bool HvMfgpkg { get; set; }
        public bool HvMasteringIndicator { get; set; }
        public bool HvFreightshipIndicator { get; set; }
        public bool LegalIndicator { get; set; }
        public bool RoyalGuildIndicator { get; set; }
        public bool OtherIndicator { get; set; }
        public string itemStr { get; set; }
        public string homeVideoCategoryStr { get; set; }
        public List<ItemHierHomeVideoGridEntity> ItemHierHomeVideoGridEntityList { get; set; }
    }

    public class ItemHierHomeVideoGridEntity : BaseEntity
    {
        public bool DefIndicator { get; set; }
        public string ItemCode { get; set; }
        public string StmtItemDescGrid { get; set; }
        public string HvCategory { get; set; }
        public string ItemCategory { get; set; }
        public int HvCategoryCode { get; set; }
        public string ModeForGrid { get; set; }
    }

    public class ItemHierAssignItemEntity : BaseEntity
    {
        public string ItemCode { get; set; }
        public string ItemDescription { get; set; }
        public string CommonCode { get; set; }
        public int ParentLevelNumber { get; set; }
        public bool? GLIndicator { get; set; }
    }

    public class SetupDocumentSelectionEntity : BaseEntity
    {
        public int? StmtId { get; set; }
        public int? DayId { get; set; }
        public bool ResetIndicator { get; set; }
        public string OverRiddenIndicator { get; set; }
    }

    public class ItemHierNewVersionEntity : BaseEntity
    {
        public string ItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
    }

    public class ItemHierCalculateResidualsEntity : BaseEntity
    {
        public string StmtItemCode { get; set; }
        public int ItemCategoryCode { get; set; }
        public string ItemCategoryDescription { get; set; }
        public string StmtItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string DbLocationCode { get; set; }
        public int ResidualsAmountTypeCode { get; set; }
        public bool ResidualsPaidIndicator { get; set; }
        public int? R2mGroupCode { get; set; }
        public int? ResidualsGuildStkRoleId { get; set; }
        public bool ParticipantIndicator { get; set; }
        public bool ExcludeFromCalcIndicator { get; set; }
        public bool TotalOnlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
        public int? ReportAsSchAColumn { get; set; }
    }

    public class ItemHierarchyGetCellEntity : BaseEntity
    {
        public string StatementItemCode { get; set; }
        public string StatementItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string ColumnLabel { get; set; }
        public string CellItemCode { get; set; }
        public int CellColumnContentCode { get; set; }
        public bool ExcludeFromCalcIndicator { get; set; }
        public bool TotalOnlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
        public int? ReportAsSchdAColumn { get; set; }
        public int CellStatementId { get; set; }
        public int? AsofMonth { get; set; }
        public int CellStatementGroupId { get; set; }
        public string CellStatementGroupDescription { get; set; }
    }

    public class ItemHierExpressionEntity : BaseEntity
    {
        public int? ExpressionId { get; set; }
        public string Expression { get; set; }
        public string ExpressionItem { get; set; }
        public string FailedItemCode { get; set; }
        public string Type { get; set; }
        public bool CreateExpressionIndicator { get; set; }
    }

    public class ItemHierCalculateTermDealShareEntity : BaseEntity
    {
        public string StmtItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string TermDealShareItemCode { get; set; }
        public string DbLocationCode { get; set; }
        public bool ExcludeFromCalcIndicator { get; set; }
        public bool TotalOnlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
        public int? ReportAsSchAColumn { get; set; }
    }

    public class ItemHierRoyaltyRateEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public int VersionId { get; set; }
        public string TerritoryCode { get; set; }
        public bool BreakoutbyTerritoryIndicator { get; set; }
        public bool BreakoutbyLicenseeIndicator { get; set; }
        public int HVFormatCode { get; set; }
        public string CommonCode { get; set; }
        public string BreakoutbyTerritory { get; set; }
        public string BreakoutbyLicensee { get; set; }
        public decimal? VHSSellThrough { get; set; }
        public decimal? VHSRental { get; set; }
        public decimal? VHSRentalRevenue { get; set; }
        public decimal? DVDDiscSellThrough { get; set; }
        public decimal? DVDDiscRental { get; set; }
        public decimal? NetLicensingReceiptsSellThrough { get; set; }
        public decimal? NetLicensingReceiptsRental { get; set; }
        public decimal? NetLicensingReceiptsUnalloc { get; set; }
        public decimal? NetLicensingReceiptsRentalRevenue { get; set; }
        public decimal? NoColumnName10 { get; set; }
        public decimal? NoColumnName11 { get; set; }
        public decimal? NoColumnName12 { get; set; }
    }

    public class ItemHierarchyDueEntity : BaseEntity
    {
        public string StatementItemCode { get; set; }
        public string StatementItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int ItemCategoryCode { get; set; }
        public string DblocationCode { get; set; }
        public bool AdvbonusIndicator { get; set; }
        public int AdvancetypeCode { get; set; }
        public bool ExcludefromcalcIndicator { get; set; }
        public bool TotalonlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
        public int? Rptasschacolumn { get; set; }
    }

    public class ItemHierarchyCalcFeeEntity : BaseEntity
    {
        public string StatementItemCode { get; set; }
        public string StatementItemDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string DblocationCode { get; set; }
        public int? Rptasschacolumn { get; set; }
        public bool ExcludefromcalcIndicator { get; set; }
        public bool TotalonlyIndicator { get; set; }
        public bool WizardIndicator { get; set; }
    }

    public class ItemHierarchyFeesEntity : BaseEntity
    {
        public ItemHierarchyFeesEntity()
        {
            ItemHierFeesListEntity = new List<ItemHierarchyFeesListEntity>();
        }
        public string RowLabel { get; set; }
        public string ItemCode { get; set; }
        public string FeeTemplateDesc { get; set; }
        public string ItemCode1 { get; set; }
        public string ColumnLabel { get; set; }
        public string FeeItemCode { get; set; }
        public string TerrCode { get; set; }
        public string MFMCode { get; set; }
        public string R2MGroupCode { get; set; }
        public int StmtId { get; set; }
        public decimal? FeePercent { get; set; }
        public string StmtItemDesc { get; set; }
        public int StmtFeeId { get; set; }
        public string TerrTypeCode { get; set; }
        public string ShortName { get; set; }
        public string Indicator { get; set; }
        public int FeeTemplateId { get; set; }
        public string ItemId { get; set; }
        public string ItemDesc { get; set; }
        public int FeeId { get; set; }
        public int? FeeNumerator { get; set; }
        public int? FeeDenominator { get; set; }
        public decimal? PeriodEndAmount { get; set; }
        public int RowNumber { get; set; }
        public int ColumnSequenceNumber { get; set; }
        public decimal? FromFeePercent { get; set; }
        public decimal? ToFeePercent { get; set; }
        public string PeriodEndDate { get; set; }
        public int? FeePeriodId { get; set; }
        public string Action { get; set; }
        public List<ItemHierarchyFeesListEntity> ItemHierFeesListEntity { get; set; }
    }

    public class ItemHierarchyFeesListEntity : BaseEntity
    {
        public string FeeItemCode { get; set; }
        public string MFMCode { get; set; }
        public string R2MGroupCode { get; set; }
        public string ShortName { get; set; }
        public string PeriodBegin { get; set; }
        public string PeriodEnd { get; set; }
        public double? PeriodBeginAmount { get; set; }
        public double? PeriodEndAmount { get; set; }
        public string FeePercent { get; set; }
        public string Indicator { get; set; }
        public int StmtFeeId { get; set; }
        public string TerrCode { get; set; }
        public int? FeeNumerator { get; set; }
        public int? FeeDenominator { get; set; }
        public int? FeePeriodId { get; set; }
    }

    public class TerritoryListEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public string TerrCode { get; set; }
        public string ShortName { get; set; }
    }

    public class ItemHierCopyItemEntity : BaseEntity
    {
        public int StatementId { get; set; }
        public string StatementDescription { get; set; }
        public bool Indicator { get; set; }
        public string ObligationNumber { get; set; }
        public string StackholderName { get; set; }
        public string ItemDescription { get; set; }
        public string Comments { get; set; }
        public bool ErrorIndicator { get; set; }
        public string ErrorIndicatorDescr { get; set; }
        public bool CopyEventIndicator { get; set; }
        public bool CopyInclexclIndicator { get; set; }
        public bool CopyMinMaxIndicator { get; set; }
        public bool CopyAdjIndicator { get; set; }
        public bool CopyExpressionIndicator { get; set; }
    }

    public class ItemHierDrillDownEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public string ItemCode { get; set; }
        public int? DayId { get; set; }
        public string ItemDescription { get; set; }
        public string Expression { get; set; }
        public double? DollarAmount { get; set; }
        public string ItemType { get; set; }
        public double? ItemValue { get; set; }
        public int Sort { get; set; }
    }

    public class ItemHierDrillDownExtractEntity : ItemHierDrillDownEntity
    {
        public string ProductTitle { get; set; }
        public string ProductTitle_1 { get; set; }
        public string ProductTitle_2 { get; set; }
        public string SourceCode { get; set; }
        public string GlCode { get; set; }
        public string TerritoryDescription { get; set; }
        public string R2mCode { get; set; }
        public string Selection { get; set; }
        public string DistChannelCode { get; set; }
        public string License { get; set; }
        public string CollectionType { get; set; }
        public string RevenueType { get; set; }
        public string DataOrigin { get; set; }
        public string DayDate { get; set; }
        public string EpisodeNumber { get; set; }
        public int ProductId { get; set; }
        public string Sysprod { get; set; }
        public int Pit1800Id { get; set; }
        public string OpProductNumber { get; set; }
        public string R2mDescription { get; set; }
        public string OpMarket { get; set; }
        public string SapMarketDescription { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public string OpCountry { get; set; }
        public string SapTerritoryDescription { get; set; }
        public int? BlockedIndiator { get; set; }
        public double? AdjustmentDollarAmount { get; set; }
        public string GlSourceCode { get; set; }
        public string GlDescription { get; set; }
        public int? SourceScheduleId { get; set; }
        public int? EffectiveDayId { get; set; }
        public int? ExpirationDayId { get; set; }
        public string AdjustmentNoteText { get; set; }
        public int? OpLoadDayId { get; set; }
        public DateTime? OpAdjustmentTrxDt { get; set; }
        public DateTime? CreatedDt { get; set; }
        public string ItemPath { get; set; }
        public string ExtractIndicator { get; set; }
    }

    public class ItemHierCalculateProductCostInterestEntity : BaseEntity
    {
        public int VersionId { get; set; }
        public int StmtId { get; set; }
        public string ItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public string ItemCategoryCode { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string CompanyStkRoleId { get; set; }
        public int? ReportFormatCode { get; set; }
        public bool InterestFormulaMidIndicator { get; set; }
        public bool DaysInYear360Indicator { get; set; }
        public int? FinancialIndexCode { get; set; }
        public int? IndexRateFreqCode { get; set; }
        public int? IndexRateSourceCode { get; set; }
        public string MarginOperator1 { get; set; }
        public decimal? MarginRate1 { get; set; }
        public string MarginOperator2 { get; set; }
        public decimal? MarginRate2 { get; set; }
        public string AdjRate { get; set; }
        public string DirectCost { get; set; }
        public string NoColumnName3 { get; set; }
        public string DirectCostAdministrativeFee { get; set; }
        public string GrossPart { get; set; }
        public bool IncludeGrossPartIndicator { get; set; }
        public string GrossPartAdministrativeFee { get; set; }
        public string ProducerShare { get; set; }
        public string ProducerShareAdj { get; set; }
        public string NoColumnName4 { get; set; }
        public string OverBudgetCostNoInt { get; set; }
        public string CorporateName { get; set; }
        public string CommonCode { get; set; }
        public bool ExcludeFromCalcIndicator { get; set; }
        public bool TotalOnlyIndicator { get; set; }
        public string DirectCostAdministrativeRate { get; set; }
        public string GrossPartAdministrativeRate { get; set; }
        public string TermDealCosts { get; set; }
        public string TermDealAdministrativeFee { get; set; }
        public string TermDealAdministrativeRate { get; set; }
        public bool IncludeDirectCostIndicator { get; set; }
        public bool IncludeDirectCostFeeIndicator { get; set; }
        public bool IncludeGrossPartFeeIndicator { get; set; }
        public bool IncludeTermDealIndicator { get; set; }
        public bool IncludeTermDealFeeIndicator { get; set; }
        public decimal? MinimumRate { get; set; }
        public decimal? MaximumRate { get; set; }
        public decimal? FlatRate { get; set; }
        public string RecoupedInd { get; set; }
        public string RecoupedDateFormatted { get; set; }
        public decimal? MaxRate1 { get; set; }
        public decimal? MaxRate2 { get; set; }
        public string Maxoperator1 { get; set; }
        public string Maxoperator2 { get; set; }
        public string TVInd { get; set; }
        public string IntStartDateFormatted { get; set; }
        public bool RecoupedIndOfBoolType { get; set; }
        public bool TvIndOfBoolType { get; set; }
    }

    public class ItemHierarchyMinMaxEntity : BaseEntity
    {
        public int? MinMaxId { get; set; }
        public int StmtId { get; set; }
        public string ItemCode { get; set; }
        public string MinMaxDescription { get; set; }
        public int? AllocationTypeCode { get; set; }
        public int MinIndicator { get; set; }
        public int? ExpressionId { get; set; }
        public string Expression { get; set; }
        public double? MinMaxFlatAmount { get; set; }
    }

    public class ItemHierAdjustmentItemDetailEntity : BaseEntity
    {
        public bool? TotalOnlyIndicator { get; set; }
        public int? AdjustId { get; set; }
        public int? StmtId { get; set; }
        public string AdjustItemCode { get; set; }
        public string CalSourceCode { get; set; }
        public int? AdjustEffDayId { get; set; }
        public int? AdjustExpDayId { get; set; }
        public int? ProcessEffDayId { get; set; }
        public string AdjustEffDayIdFormatted { get; set; }
        public string AdjustExpDayIdFormatted { get; set; }
        public string ProcessEffDayIdFormatted { get; set; }
        public int? ContractId { get; set; }
        public int? ProductId { get; set; }
        public string ProductIdData { get; set; }
        public string TerrCode { get; set; }
        public string TerrCodeData { get; set; }
        public string R2MCode { get; set; }
        public string R2MCodeData { get; set; }
        public string SourceCode { get; set; }
        public int? AdjustReasonCode { get; set; }
        public string AdjustReasonCodeData { get; set; }
        public decimal? AdjustAmount { get; set; }
        public decimal? AdjustUnits { get; set; }
        public string AdjustComment { get; set; }
        public bool? TempIndicator { get; set; }
        public bool? VideoIndicator { get; set; }
        public string SelectionId { get; set; }
        public string LabelCode { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string dataOriginSourceCodeData { get; set; }
        public int? CollTypeCode { get; set; }
        public int? RevTypeCode { get; set; }
        public int? DistChannelId { get; set; }
        public string DataOriginCode { get; set; }
    }

    public class ItemHierAdjustmentHistoryEntity : BaseEntity
    {
        public string ActionType { get; set; }
        public int? AdjustId { get; set; }
        public int? StmtId { get; set; }
        public string AdjustmentItemCode { get; set; }
        public string CalSourceCode { get; set; }
        public string AdjustmentEffectiveDayId { get; set; }
        public string AdjustmentExpirationDayId { get; set; }
        public string ProcessEffDayId { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string TerritoryCode { get; set; }
        public string ShortName { get; set; }
        public string R2mCode { get; set; }
        public string R2mDescription { get; set; }
        public string SourceCode { get; set; }
        public string TempIndicator { get; set; }
        public string AdjustmentAmount { get; set; }
        public string AdjustmentUnits { get; set; }
        public string VideoIndicator { get; set; }
        public string AdjustmentComment { get; set; }
        public string DSIndicator { get; set; }
        public string AdjustmentReason { get; set; }
        public string RevenueType { get; set; }
        public string CollectionType { get; set; }
        public string LicenseSource { get; set; }
        public string DistChannel { get; set; }
        public string HRPIndicator { get; set; }
        public string ItemCode { get; set; }
        public int? DayDate { get; set; }
        public string AdjustmentIdList { get; set; }
        public string StmtIdList { get; set; }
        public ItemHierAdjustmentCopyToEntity ItemHierAdjustmentCopyToUpdateEntity { get; set; }
        public ItemHierAdjustmentHistoryEntity ItemHierAdjustmentPermanentEntity { get; set; }
    }

    public class ItemHierAdjustmentCopyToEntity : BaseEntity
    {
        public int? StmtId { get; set; }
        public string ItemCode { get; set; }
        public string FullStmtNumber { get; set; }
        public string StmtCategoryDescription { get; set; }
        public string ParticipantDescription { get; set; }
        public int? StmtCategoryCode { get; set; }
        public string AdjustmentIndicator { get; set; }
        public int? DayDate { get; set; }
    }

    public class EventCodeEntity : BaseEntity
    {
        public string EventCode { get; set; }
        public string EventDescription { get; set; }
        public int TypeCode { get; set; }
        public string TypeDescription { get; set; }
        public int FreqCode { get; set; }
        public string FreqDescription { get; set; }
        public int EventId { get; set; }
        public int Indicator { get; set; }
        public int StmtId { get; set; }
    }

    public class ItemHierEventEntity : BaseEntity
    {
        public string EventCode { get; set; }
        public string EventDescription { get; set; }
        public int EventTypeCode { get; set; }
        public int EventFrequencyCode { get; set; }
        public bool InputReqIndicator { get; set; }
        public string ExpressionDescription { get; set; }
        public int? EveryNumber { get; set; }
    }

    public class ItemHierMinMaxAllocationsEntity : BaseEntity
    {
        public int MinMaxId { get; set; }
        public int LimitIndicator { get; set; }
        public string MinMaxDescription { get; set; }
        public int? TitleId { get; set; }
        public string ReleaseCode { get; set; }
        public string TerritoryCode { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public double? AllocationPercentage { get; set; }
        public double? AllocationAmount { get; set; }
        public string TerritoryTypeCode { get; set; }
        public string TerritoryName { get; set; }
    }

    public class ItemHierAdvanceEntity : BaseEntity
    {
        public string EventCode { get; set; }
        public string StmtItemCode { get; set; }
        public string StmtItemDescription1 { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int AdvanceTypeCode { get; set; }
        public decimal AdvanceAmount { get; set; }
        public int ParticipantStkRoleId { get; set; }
        public string ParticipantName { get; set; }
        public string PartShareItemCode { get; set; }
        public int DaysToPayNumber { get; set; }
        public bool AdminFeeIndicator { get; set; }
        public bool RecoupInterestIndicator { get; set; }
        public int? PaymentActionCode { get; set; }
        public decimal? StaticRate { get; set; }
        public int? FinancialIndexCode { get; set; }
        public int? IndexRateSourceCode { get; set; }
        public string CalSourceCode { get; set; }
        public string DayId { get; set; }
        public string MarginOperator1 { get; set; }
        public decimal? MarginRate1 { get; set; }
        public string MarginOperator2 { get; set; }
        public decimal? MarginRate2 { get; set; }
        public string ReportText { get; set; }
        public int? DaysInYearNumber { get; set; }
        public int? ContactStkRoleId { get; set; }
        public int DaysBeforePenalty { get; set; }
        public string CheckDateFormatted { get; set; }
        public string StmtItemDescription2 { get; set; }
        public string ContactName { get; set; }
        public bool? DaysInYearIndicator { get; set; }
        public bool? IndexStaticIndicator { get; set; }
        public bool? ForgiveInterestIndicator { get; set; }
        public string Indicator { get; set; }
    }

    public class ItemHierTotalEntity : BaseEntity
    {
        public int VersionId { get; set; }
        public string StatementItemCode { get; set; }
        public string RowOperationCode { get; set; }
        public int RowNumber { get; set; }
        public int FromSequenceNumber { get; set; }
        public string FromRowLabel { get; set; }
        public int ToSequenceNumber { get; set; }
        public string ToRowLabel { get; set; }
        public string StatementItemDescription { get; set; }
        public int ItemCategoryCode { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public bool? ExcludefromCalcIndicator { get; set; }
        public int TotalOnlyIndicator { get; set; }
        public bool? WizardIndicator { get; set; }
        public int? RptAsSchaColumn { get; set; }
        public string StringList { get; set; }
        public int StatementId { get; set; }
        public string StatementSection { get; set; }
        public string RowLabel { get; set; }
        public int RowSequenceNumber { get; set; }
    }

    public class ItemHierRecoupableStmtEntity : BaseEntity
    {
        public string ItemDescription { get; set; }
        public string ObligationNumber { get; set; }
        public string RecoupDescription { get; set; }
        public decimal? RecoupPercent { get; set; }
        public int? StmtId { get; set; }
        public string StmtItemCode { get; set; }
        public string RowLabel { get; set; }
        public int RowNumber { get; set; }
        public int ColumnNumber { get; set; }
        public int StmtIndicator { get; set; }
        public int RefIndicator { get; set; }
        public string ColumnLabel { get; set; }
        public string ItemCode { get; set; }
        public int? RecoupStmtId { get; set; }
        public string RecoupItemCode { get; set; }
        public int? RecoupSequenceNumber { get; set; }
        public object FormatDynamicData { get; set; }
    }

    public class ItemHierDeletionDependencyEntity : BaseEntity
    {
        public string FullStmtNumber { get; set; }
        public string StmtDescription { get; set; }
        public string ItemCode { get; set; }
        public string ItemDescription { get; set; }
        public string Destination { get; set; }
    }

    public class ItemHierRoyaltyItemsEntity : BaseEntity
    {
        public string ContractItemCode { get; set; }
        public string GLItemCode { get; set; }
        public int? HvCategoryCode { get; set; }
        public string ReplacesItemCode { get; set; }
    }
    #endregion

    #region Setup Stmt Format
    public class FormatEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public string WindoFlag { get; set; }
        public string Description { get; set; }
        public string PriorITD { get; set; }
        public string Current { get; set; }
        public string Cumulative { get; set; }
        public string Breakeven { get; set; }
        public string RowNumber { get; set; }
        public string ColumnSeqNbr { get; set; }
        public string LimitInd { get; set; }
        public string FormatIndicator { get; set; }
        public int DayId { get; set; }
        public int RefStmtId { get; set; }
        public AddRowEntity AddRowEntity { get; set; }
        public AddColumnEntity AddColumnEntity { get; set; }
        public AddFormatEntity AddFormatEntity { get; set; }
        public AssignItemEntity AssignItemEntity { get; set; }
        public List<AssignItemEntity> AssignItemEntityList { get; set; }
        public List<PreviewHeaderEntity> PreviewHeaderEntity { get; set; }
        public List<PreviewListEntity> PreviewListEntity { get; set; }
        public List<ExcludesEntity> ExcludesEntity { get; set; }
        public ItemRefEntity ItemRefEntity { get; set; }
        public object FormatDynamicData { get; set; }
        public string StringSequence { get; set; }
        public string TypeIndex { get; set; }
        public string ToRowNumber { get; set; }
        public string ToColumnSeqNbr { get; set; }
    }

    public class AddRowEntity : BaseEntity
    {
        public string StmtId { get; set; }
        public string RowNbr { get; set; }
        public string RowSeqNbr { get; set; }
        public string RowLabel { get; set; }
        public string StmtSectionCd { get; set; }
        public string StmtSectionDesc { get; set; }
        public string PrintInd { get; set; }
        public string InsertItemCd { get; set; }
        public string InsertItemContentCd { get; set; }
        public string StmtItemDesc { get; set; }
        public bool PageBreakInd { get; set; }
        public bool CarryForwardInd { get; set; }
        public bool StartRecalcInd { get; set; }
        public string NewRowNbr { get; set; }
    }

    public class AddColumnEntity : BaseEntity
    {
        public string StmtId { get; set; }
        public string ColumnNbr { get; set; }
        public string ColumnSeqNbr { get; set; }
        public string ColumnLabel { get; set; }
        public string ColumnContentCd { get; set; }
        public string ColumnContentDesc { get; set; }
        public string DatatypeCd { get; set; }
        public string DatatypeDesc { get; set; }
        public bool PrintInd { get; set; }
    }

    public class AddFormatEntity : BaseEntity
    {
        public string LimitInd { get; set; }
        public string StmtId { get; set; }
        public string RowNbr { get; set; }
        public string ToRowNbr { get; set; }
        public string ColumnNbr { get; set; }
        public string ToColumnSeqNbr { get; set; }
        public string FontCd { get; set; }
        public string FontStyleCd { get; set; }
        public string FontColorCd { get; set; }
        public string HorizontalAlignmentCd { get; set; }
        public string VerticalAlignmentCd { get; set; }
        public string WrapTextInd { get; set; }
        public string UnderlineTypeCd { get; set; }
        public string FontSizeCd { get; set; }
        public string MaskCd { get; set; }
    }

    public class AssignItemEntity : BaseEntity
    {
        public string StmtItemCd { get; set; }
        public string StmtItemDesc { get; set; }
        public string LevelInd { get; set; }
    }

    public class PreviewHeaderEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public int DayId { get; set; }
        public string ObligationNumber { get; set; }
        public string CompanyName { get; set; }
        public string ContractGroupDescription { get; set; }
        public string ContractType { get; set; }
        public int? DivisionCode { get; set; }
        public int? BehalfCode { get; set; }
        public int? CrcyCode { get; set; }
        public int? CorporateIndicator { get; set; }
        public string ParticipantDescription { get; set; }
        public string FlagIndicator { get; set; }
        public int ContractId { get; set; }
        public int GroupId { get; set; }
        public string StmtTypeCode { get; set; }
        public string InitReleaseDate { get; set; }
        public string CurrencyDescription { get; set; }
        public string DivisionDescription { get; set; }
        public string BehalfDescription { get; set; }
        public string StmtType { get; set; }
        public string PropertyTitleOverride { get; set; }
        public string PeriodFrom { get; set; }
        public string PeriodTo { get; set; }
        public string StmtDescription { get; set; }
        public int StmtNumber { get; set; }
    }

    public class PreviewListEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public string FormatIndicator { get; set; }
        public string FormatDescription { get; set; }
        public string UnderlineValue { get; set; }
        public string FontValue { get; set; }
        public string FontStyleValue { get; set; }
        public string FontSizeValue { get; set; }
        public string FontColorValue { get; set; }
        public string VerticalAlignValue { get; set; }
        public string HorizontalAlignValue { get; set; }
        public int RowNumber { get; set; }
        public string RowLabel { get; set; }
        public int ColumnNumber { get; set; }
        public string ColumnLabel { get; set; }
        public string Indicator { get; set; }
        public string StmtItemCode { get; set; }
        public string CommonCode { get; set; }
        public string CellFormat { get; set; }
        public string RowFormat { get; set; }
        public string ColumnFormat { get; set; }
        public int RowWrap { get; set; }
        public int ColumnWrap { get; set; }
        public int PrintIndicator { get; set; }
    }

    public class ExcludesEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public int ColumnSeqNumber { get; set; }
        public string ExcludeId { get; set; }
        public string VersionId { get; set; }
        public string ExcludeDescription { get; set; }
        public string Perspective { get; set; }
        public string MarketSource { get; set; }
        public string TerritoryCode { get; set; }
        public string FinancialSource { get; set; }
        public string Product { get; set; }
        public string LabelDescription { get; set; }
        public string DataOriginDescription { get; set; }
        public int? Collectiontype { get; set; }
        public int? RevenueType { get; set; }
        public string DistChannelDescription { get; set; }
    }

    public class ItemRefEntity : BaseEntity
    {
        public string RowLabel { get; set; }
        public int RowNbr { get; set; }
        public int ColumNbr { get; set; }
        public int StmtInd { get; set; }
        public int RefInd { get; set; }
        public string ColumnLabel { get; set; }
        public string ItemCode { get; set; }
        public int RefRowNbr { get; set; }
        public int RefColumnNbr { get; set; }
        public string Action { get; set; }
        public int RefStmtId { get; set; }
        public string Obligation { get; set; }
    }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public class SetupStmtScheduleAHierarchyTreeModel : TreeNodeEntity
    {
        public SetupStmtScheduleAHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string ParentDescription { get; set; }
        public int? Level { get; set; }
        public int ColumnSeqNumber { get; set; }
        public int StatementId { get; set; }
    }

    public class SetupStmtScheduleAHierarchyEntity : BaseEntity
    {
        public int ColumnId { get; set; }
        public int ColumnTypeCode { get; set; }
        public string ColumnHeading1 { get; set; }
        public string ColumnHeading2 { get; set; }
        public string ColumnHeading3 { get; set; }
        public string ColumnCode { get; set; }
        public int StatementId { get; set; }
    }

    public class ScheduleAHierarchyColumnOrderEntity : BaseEntity
    {
        public int ColumnSeqNumber { get; set; }
        public string ColumnId { get; set; }
        public string ColumnHeading3 { get; set; }
        public string ColumnCode { get; set; }
        public int StatementId { get; set; }
        public ScheduleAHierarchyResequenceEntity ResequenceEntity { get; set; }
        public ScheduleAHierarchyColumnOrderEntity()
        {
            ResequenceEntity = new ScheduleAHierarchyResequenceEntity();
        }
    }

    public class ScheduleAHierarchyRowOrderEntity : BaseEntity
    {
        public int RowId { get; set; }
        public int RowSeqNumber { get; set; }
        public string Level1R2MGroupDesc { get; set; }
        public string Level2TerrName { get; set; }
        public string Level2R2MGroupDesc { get; set; }
        public string Level3TerrName { get; set; }
        public string Level3R2MGroupDesc { get; set; }
        public string DefaultLevel { get; set; }
        public string Level1R2MGroupCode { get; set; }
        public string Level2R2MGroupCode { get; set; }
        public string Level3R2MGroupCode { get; set; }
        public string Level1TerrCode { get; set; }
        public string Level2TerrCode { get; set; }
        public bool TerrDetailIndicator { get; set; }
        public int StatementId { get; set; }
        public ScheduleAHierarchyResequenceEntity ResequenceEntity { get; set; }
        public ScheduleAHierarchyRowOrderEntity()
        {
            ResequenceEntity = new ScheduleAHierarchyResequenceEntity();
        }
    }

    public class ScheduleAHierarchyResequenceEntity : BaseEntity
    {
        public string Indicator { get; set; }
        public string StringSequence { get; set; }
        public int StatementId { get; set; }
    }

    #endregion

    #region Setup Stmt 3rd Party Participations
    public class SetupStmtThirdPartyParticipationEntity : BaseEntity
    {
        public int StatementId { get; set; }
        public int GroupId { get; set; }
        public bool ExcludeIndicator { get; set; }
        public int ProcessStmtId { get; set; }
        public string PartName { get; set; }
        public string ObligationNumber { get; set; }
        public bool DeemedIndicator { get; set; }
        public int? DeemedStmtId { get; set; }
        public string DeemedParticipantName { get; set; }
        public string DeemedItemCode { get; set; }
        public decimal? DeemedPreBreakPct { get; set; }
        public decimal? DeemedPostBreakPct { get; set; }
        public decimal? DeemedInitialComp { get; set; }
        public int? PartShareStmtId { get; set; }
        public string PartShareParticipantName { get; set; }
        public string PartShareItemCode { get; set; }
        public decimal? PartSharePct { get; set; }
        public int? StmtEpisodesCount { get; set; }
        public int? ThirdPartyEpisodesCount { get; set; }
        public string StmtEpisodesItemCode { get; set; }
        public string ThirdPartyEpisodesItemCode { get; set; }
        public int ContractId { get; set; }
        public int ThirdPartyContractId { get; set; }
        public int ThirdpartyStmtId { get; set; }
        public bool BonusOnlyIndicator { get; set; }
    }
    #endregion
}