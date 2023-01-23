using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Pension Percent
    public class RulesPensionPercentEntity : BaseEntity
    {
        public List<RulesPensionPercentList> RulesPensionPercentDetailEntity { get; set; }
        public string PensionRowsString { get; set; }
        public int ContractVersionId { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public string Mode { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
        public int TotalRowCount { get; set; }
    }

    public class RulesPensionPercentList : BaseEntity
    {
        public int? PensionPercentId { get; set; }
        public int? ContractVersionId { get; set; }
        public string R2MGroupCode { get; set; }
        public string MFMDescription { get; set; }
        public string R2MGroupDescription { get; set; }
        public string ShowType { get; set; }
        public decimal? PensionPercent { get; set; }
        public decimal? HealthAndWelfarePercent { get; set; }
        public decimal? IACFPercent { get; set; }
        public decimal? TotalPercent { get; set; }
        public string PayrollPensionCode { get; set; }
        public string MFMCode { get; set; }
        public int? ShowTypeCode { get; set; }
        public string VersionEffectiveDate { get; set; }
        public string VersionExpirationDate { get; set; }
        public string AirReleaseEffectiveDate { get; set; }
    }
    #endregion

    #region Pension Ceiling
    public class RulesPensionCeilingEntity : BaseEntity
    {
        public List<RulesPensionCeilingList> RulesPensionCeilingDetailEntity { get; set; }
        public string PensionRowsString { get; set; }
        public int ContractVersionId { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
        public string Mode { get; set; }
        public int TotalRowCount { get; set; }
        public int? WGAIndicator { get; set; }
    }

    public class RulesPensionCeilingList : BaseEntity
    {
        public int? ContractVersionId { get; set; }
        public int? TalentRoleId { get; set; }
        public string ContractTypeDescription { get; set; }
        public string MFMDescription { get; set; }
        public string MFMCode { get; set; }
        public int? PensionGroupCode { get; set; }
        public string PensionGroup { get; set; }
        public string ShowType { get; set; }
        public int? ShowTypeCode { get; set; }
        public bool SeasonIndicator { get; set; }
        public string SeasonIndicatorYesNo { get; set; }
        public decimal? CeilingAmount { get; set; }
        public decimal? CeilingAmountFor30 { get; set; }
        public decimal? CeilingAmountFor60 { get; set; }
        public decimal? CeilingAmountFor90 { get; set; }
        public decimal? CeilingAmountFor120 { get; set; }
        public decimal? CeilingAmountFor150 { get; set; }
        public decimal? CeilingAmountFor180 { get; set; }
        public decimal? CeilingAmountForGreaterThan120 { get; set; }
        public int? ProductLengthCode { get; set; }
        public string VersionEffectiveDate { get; set; }
        public string VersionExpirationDate { get; set; }
        public int PensionCeilingId { get; set; }
    }
    #endregion

    #region Pension Codes
    public class RulesPensionCodesEntity : BaseEntity
    {
        public int? GuildStakeholderRoleId { get; set; }
        public string GuildName { get; set; }
        public string PensionCode { get; set; }
        public decimal? PensionPercent { get; set; }
        public string OccupationCode { get; set; }
    }
    #endregion
}
