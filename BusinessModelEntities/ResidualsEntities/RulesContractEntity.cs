using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Rules Contract Due Dates
    public class RulesContractDueDatesEntity : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int? ContractVersionDueDateId { get; set; }
        public string R2mGroupDescription { get; set; }
        public int DaysDue { get; set; }
        public string SystemCodeDescription1 { get; set; }
        public string SystemCodeDescription2 { get; set; }
        public string R2mGroupCode { get; set; }
        public bool? RevenueBasedIndicator { get; set; }
        public bool? UsageBasedIndicator { get; set; }
        public int? DateTypeCode { get; set; }
        public int? CalcFrequencyCode { get; set; }
    }
    #endregion

    #region Rules Contract Pension Groups
    public class RulesContractPensionGroupsEntity : BaseEntity
    {
        public List<RulesContractPensionGroupsGridModel> RulesContractPensionGroupsDetailEntity { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string PensionGroupRowString { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
    }

    public class RulesContractPensionGroupsGridModel : BaseEntity
    {
        public int? PensionGroupId { get; set; }
        public int? MarketMatrixId { get; set; }
        public string MadeForMarketR2m { get; set; }
        public string PensionGroup { get; set; }
        public int? PensionGroupCode { get; set; }
    }
    #endregion

    #region Rules Contract Allocation
    public class RulesContractAllocationEntity : BaseEntity
    {
        public int? ContractVersionId { get; set; }
        public int? ContractAllocationOptionId { get; set; }
        public string MadeForMarketDesc { get; set; }
        public string ProductType { get; set; }
        public string ProductLength { get; set; }
        public string BeginReleaseDate { get; set; }
        public string EndReleaseDate { get; set; }
        public string AllocationOption { get; set; }
        public string MadeForMarketCode { get; set; }
        public int? ProductTypeCode { get; set; }
        public int? AllocationOptionCode { get; set; }
        public int? ProductLengthCode { get; set; }
    }
    #endregion

    #region Rules Contract Hierarchy
    public class RulesContractHierarchyEntity : BaseEntity
    {
        public string NodeType { get; set; }
        public string Mode { get; set; }
        public int? GuildStkRoleId { get; set; }
        public int? ContractVersionId { get; set; }        
        public int? NodeId1 { get; set; }        
        public RulesContractGuildEntity RulesContractGuildEntity { get; set; }
        public RulesContractContractEntity RulesContractContractEntity { get; set; }
        public RulesContractVersionEntity RulesContractVersionEntity { get; set; }
    }

    public class RulesContractGuildEntity : BaseEntity
    {
        public string ReportingName { get; set; }
        public string GuildEffectiveDate { get; set; }
        public decimal? PymtMinThresholdAmount { get; set; }
        public string TestPymtDesc { get; set; }
        public string Comment { get; set; }
        public int? TestPymtCode { get; set; }
    }

    public class RulesContractContractEntity : BaseEntity
    {
        public string NewEffectiveDate {    get; set; }
        public string EffectiveDate {    get; set; }
        public string ExpirationDate { get; set; }
        public string Comment { get; set; }
        public int? NewContractId { get; set; }
    }

    public class RulesContractVersionEntity : BaseEntity
    {
        public int? VersionNameId { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public string ReleaseDate { get; set; }
        public string Comment { get; set; }
        public bool? BasicGuildIndicator { get; set; }
        public string AirReleaseExpDate { get; set; }
        public int? ParentContractVersionId { get; set; }
        public string MinCeilingRatio { get; set; }
        public int? AllocationOptionCode { get; set; }
        public string PensionCeilingRatioIndicator { get; set; }
        public int? PensionCeilingBaseCode { get; set; }
        public int? NewContractVersionId { get; set; }
        public int? CopyContractVersionId { get; set; }
        public bool? ExcludeMinimum { get; set; }
        public string AirReleaseEffDate { get; set; }
        public string VersionName { get; set; }
    }
    #endregion
}
