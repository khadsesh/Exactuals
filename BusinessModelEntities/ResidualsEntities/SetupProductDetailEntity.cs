using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Product Detail
    public class ProductDetailEntity : BusinessModelEntities.AdminEntities.ProductDetailEntity
    {
        public Boolean? RevenueAllocationIndicator { get; set; }
        public string Preparer { get; set; }
        public string RssTitleId { get; set; }
        public string RssProdNo { get; set; }
        public string MadeFor { get; set; }
        public string FreeStreamingWinDate { get; set; }
        public string FirstWinStartDate { get; set; }
        public string SecWinStartDate { get; set; }
        public string FirstNonFreeStreamingDate { get; set; }
        public string Comments { get; set; }
        public string PhotoBeginDt { get; set; }
        public Boolean? FreeIndicator { get; set; }
        public Boolean? FirstWinIndicator { get; set; }
        public Boolean? SecWinIndicator { get; set; }
        public string Mode { get; set; }
        public int? SeriesIndicator { get; set; }
        public ProcessInitiateEntity UpdateProductDetailEntity { get; set; }
        public string AllocationExcludeString { get; set; }
        public List<ProductDetailAllocationExcludesEntity> ProductDetailAllocationExcludesEntity { get; set; }
        public int? NewMediaProductionCode { get; set; }
        public string NewMediaProduction { get; set; }        
    }

    public class ProductDetailAllocationExcludesEntity : BaseEntity
    {
        public bool? ExcludeIndicator { get; set; }
        public string R2mCode { get; set; }
        public string R2mDescription { get; set; }
    }
    #endregion

    #region Revenue Allocation
    public class SetupProductDetailRevAllocationEntity : SetupProductDetailRevAllocationBaseEntity
    {
        public string IssueMpmNumber { get; set; }
        public string FamilyTitle { get; set; }
        public string ProductTitle { get; set; }
        public string IssueTitle { get; set; }
        public List<SetupProductDetailRevAllocationBaseEntity> SetupProductDetailRevAllocationEntityList { get; set; }
    }

    public class SetupProductDetailRevAllocationBaseEntity : BaseEntity
    {
        public Boolean RevenueAllocationIndicator { get; set; }
        public int ProductId { get; set; }
    }
    #endregion

    #region Streaming Dates
    public class SetupProductDetailStreamingDatesEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string EpisodeTitle { get; set; }
        public string MPMNumber { get; set; }
        public DateTime? InitialBroadcastDate { get; set; }
        public string EarliestStreamingDateForIssue { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string GuildName { get; set; }
        public string R2mGroupCode { get; set; }
        public string R2mCode { get; set; }
        public int? FreeWindowDays { get; set; }
        public string DueDate { get; set; }
        public int WindowNumber { get; set; }
        public string StreamingWindowDateFrom { get; set; }
        public string StreamingWindowDateTo { get; set; }
        public int NumberOfMonths { get; set; }
        public int NumberOfWeeks { get; set; }
        public int NumberOfWeeksActual { get; set; }
        public Decimal? WindowProrationPercent { get; set; }
        public string EarliestPossibleFreeStreamingWindowStart { get; set; }
        public string LatestPossibleFreeStreamingWindowEnd { get; set; }
        public string FreeStreamingWindowFrom { get; set; }
        public string FreeStreamingWindowTo { get; set; }
        public string FirstAvailablePaidStreamingWindowDate { get; set; }
        public string LastAvailablePaidStreamingWindowDate { get; set; }
        public string FirstNonFreeStreamingDate { get; set; }
    }
    #endregion

    #region Setup Product detail Item Hierarchy
    public class SetupProductDetailItemHierarchyEntity : BaseEntity
    {
        public string NodeType { get; set; }
        public string NodeId { get; set; }
        public int? NodeId1 { get; set; }
        public int? NodeParentId1 { get; set; }
        public int? ProductId { get; set; }
        public string NodeParentDescription { get; set; }
        public SetupProductDetailItemHierIncExcEntity SetupProductDetailItemHierIncExcEntity { get; set; }
        public SetupProductDetailItemHierAdjustmentDetailEntity SetupProductDetailItemHierAdjustmentDetailEntity { get; set; }
        public SetupProductDetailItemHierItemDetailEntity SetupProductDetailItemHierItemDetailEntity { get; set; }
        public SetupProductDetailItemHierDefinitionEntity SetupProductDetailItemHierDefinitionEntity { get; set; }
        public List<SetupProductDetailItemHierDefinitionEntity> SetupProductDetailItemHierDefinitionGrid { get; set; }
        public List<SetupProductDetailItemHierCopyProductEntity> SetupProductDetailItemHierCopyProductEntity { get; set; }
    }

    public class SetupProductDetailItemHierarchyTreeModel : TreeNodeEntity
    {
        public SetupProductDetailItemHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int? ProductId { get; set; }
        public string ExtraInfo { get; set; }
    }

    public class SetupProductDetailItemHierIncExcEntity : BaseEntity
    {
        public int ExcludeId { get; set; }
        public int? ExcludeIndicator { get; set; }
        public string ExcludeDescription { get; set; }
        public int ProductId { get; set; }
        public int? ProductItemId { get; set; }
        public string MarketGroupCode { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public string FinancialSourceCode { get; set; }
        public int? DistChannelCode { get; set; }
        public string LabelCode { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string DataOriginCode { get; set; }
        public string DataOriginDesc { get; set; }
        public int? IncludeExcludeId { get; set; }
    }

    public class SetupProductDetailItemHierAdjustmentDetailEntity : BaseEntity
    {
        public int? ProductItemId { get; set; }
        public int? DefItemId { get; set; }
        public DateTime? EffectiveDate { get; set; }
        public DateTime? ExpirationDate { get; set; }
        public string R2mCode { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public Decimal? AdjustmentAmount { get; set; }
        public Decimal? AdjustmentPercent { get; set; }
        public string Comments { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationdateFormatted { get; set; }
        public int? DistChannelId { get; set; }
        public string SourceCode { get; set; }
        public string StgLabelCode { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string DataOriginCode { get; set; }
        public string DataOriginDesc { get; set; }
    }

    public class SetupProductDetailItemHierItemDetailEntity : BaseEntity
    {
        public int? ProductItemId { get; set; }
        public string ItemCode { get; set; }
        public string ItemDesc { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public decimal? DistPercent { get; set; }
        public Boolean? AnimationRulesIndicator { get; set; }
        public int? AnimationTemplateId { get; set; }
        public string DbLocationCode { get; set; }
    }
    public class SetupProductDetailItemHierDefinitionEntity : BaseEntity
    {
        public int? ItemTypeIndicator { get; set; }
        public decimal DistPercentage { get; set; }
        public string DistPercentageFormatted { get; set; }
        public string DefItemCode { get; set; }
        public int Selection { get; set; }
        public string ItemCodeList { get; set; }
        public string ItemDescription { get; set; }
        public string ItemCode { get; set; }
        public string DefinitionStr { get; set; }
        public int? ProductItemId { get; set; }
    }
    public class SetupProductDetailItemHierDefinitionTreeModel : TreeNodeEntity
    {
        public SetupProductDetailItemHierDefinitionTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string ItemCode { get; set; }
    }

    public class SetupProductDetailItemHierCopyProductEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public int Val { get; set; }
        public string ProductTitle { get; set; }
        public string ProductTitle1 { get; set; }
    }
    #endregion

    #region Setup Multiple Product List
    public class SetupProductDetailMultiProductEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public int? MultipleProductId { get; set; }
        public int? ReportProductId { get; set; }
        public int ParentProductId { get; set; }
        public string Status { get; set; }
        public string MPMNumber { get; set; }
        public string ProductTitle { get; set; }
        public string AllocationPercentage { get; set; }
        public decimal AllocationPercentageFormatted { get; set; }
        public int CheckStatus { get; set; }
        public decimal TotalAllocation { get; set; }
    }
    #endregion

    #region Guild/Contract Setup
    public class SetupProductGuildContractSetupEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string ContractMarketIds { get; set; }
        public string GuildRowString { get; set; }
        public string GuildStakeholderRoleIds { get; set; }
        public string Status { get; set; }
        public string GuildName { get; set; }
        public string ActionType { get; set; }
        public string Mode { get; set; }
        public List<GuildContractSetupPercentageEntity> GuildPercentageEntity { get; set; }
        public List<GuildContractSetupCalculationEntity> CalulationOptionsEntity { get; set; }
    }

    public class GuildContractSetupPercentageEntity : BaseEntity
    {
        public string LockIncludeIndicator { get; set; }
        public int? Sequence { get; set; }
        public string StakeholderRoleId { get; set; }
        public string GuildName { get; set; }
        public bool IncludeIndicator { get; set; }
        public decimal? GuildPercent { get; set; }
        public string SetupCompleteDate { get; set; }
        public int? ContractVersionId { get; set; }
        public string LockVersionDDLB { get; set; }
        public bool NoObligationIndicator { get; set; }
        public string CurrentDate { get; set; }
        public List<AutoCompleteItem> ContractList { get; set; }
        public string SelectedContract { get; set; }
        public bool CompleteIndicator { get; set; }
    }

    public class GuildContractSetupCalculationEntity : BaseEntity
    {
        public int ContractMarketId { get; set; }
        public string GroupId { get; set; }
        public string ActualDefault { get; set; }
        public string OverrideDefault { get; set; }
        public string Guild { get; set; }
        public string R2MGroupDescription { get; set; }
        public string ProductLength { get; set; }
        public bool ResultingDefault { get; set; }
        public bool DoNotPayIndicator { get; set; }
        public string FormulaCode { get; set; }
        public string FormulaDescription { get; set; }
        public string MarketComment { get; set; }
    }
    #endregion 

    #region Copy Setup
    public class SetupProductCopySetupEntity : BaseEntity
    {
        public string GuildString { get; set; }
        public string ProductString { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string Guild { get; set; }
        public string Status { get; set; }
        public string Type { get; set; }
        public List<SetupProductCopySetupGuildEntity> SetupProductCopySetupGuildList { get; set; }
        public List<SetupProductCopySetupEpisodeEntity> SetupProductCopySetupEpisodeList { get; set; }
    }
    public class SetupProductCopySetupGuildEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public int? ContractVersionId { get; set; }
        public string ContractDescription { get; set; }
        public int? Sequence { get; set; }
        public string VersionName { get; set; }
        public bool GselectedIndicator { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string GuildName { get; set; }
        public string SpecialAgreementIndicator { get; set; }
    }
    public class SetupProductCopySetupEpisodeEntity : BaseEntity
    {
        public bool EselectedIndicator { get; set; }
        public int? ProductId { get; set; }
        public string EpisodeNumber { get; set; }
        public string SeasonTitle { get; set; }
        public string EpisodeTitle { get; set; }
        public string Type { get; set; }
        public string PhotoBeginDate { get; set; }
    }
    #endregion

    #region Season
    public class SetupProductSeasonEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string LevelIndicator { get; set; }
    }

    public class SetupProductViewEpisodeEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public int? SeriesSearchIndicator { get; set; }
        public string ProductTitle { get; set; }
        public int? EpisodeProductId { get; set; }
        public string LevelIndicator { get; set; }
        public int? PlaceHolder1 { get; set; }
        public int? PlaceHolder2 { get; set; }
        public int? PlaceHolder3 { get; set; }
        public int? PlaceHolder4 { get; set; }
        public int? PlaceHolder5 { get; set; }
        public int? Sort { get; set; }
        public string SeasonProductTitle { get; set; }
        public string MPMNumber { get; set; }
        public string EpisodeProductTitle { get; set; }
        public string ActiveIndicator { get; set; }
        public string RevenueAllocationIndicator { get; set; }
        public string AllocationExcludeIndicator { get; set; }
        public string TimeSlot { get; set; }
        public int? TimeSlotOverride { get; set; }
        public string MediaType { get; set; }
        public string ShowType { get; set; }
        public string DramaticIndicator { get; set; }
        public string ActiveMiniSeriesIndicator { get; set; }
        public string Analyst { get; set; }
        public decimal? DefaultOverallBudgetAmount { get; set; }
        public string ReportDescription { get; set; }
        public string SignatoryText { get; set; }
        public string MFMDescription { get; set; }
        public string UPDNumber { get; set; }
        public string ProductType { get; set; }
        public string PhotoBeginDate { get; set; }
        public string Comments { get; set; }
    }
    #endregion

    #region Talent Delete
    public class SetupProductDeleteTalentEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public int? TalentmfmId { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string Union { get; set; }
        public string TalentName { get; set; }
        public string PayeeName { get; set; }
        public int? PayeeEmpId { get; set; }
        public string Status { get; set; }
        public string SortOrder { get; set; }
        public string DeleteMessage { get; set; }
    }
    #endregion
}