using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Rules Minimums Contract Type List
    public class RulesMinimumsContractTypeListEntity : BaseEntity
    {
        public int? TalentRoleId { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public string NewContractTypeCode { get; set; }
        public string NewContractTypeDescription { get; set; }
        public int? JobCategoryCode { get; set; }
        public int? ContractTypeCode { get; set; }
        public string JobCategoryDescription { get; set; }
        public string ContractTypeDescription { get; set; }
    }
    #endregion

    #region Rules Minimums Initial Compensation
    public class RulesMinimumInitialCompensationEntity : BaseEntity
    {
        public List<RulesMinimumInitialCompensationDetailEntity> RulesMinimumInitialCompensationDetailEntity { get; set; }
        public List<object> FormatDynamicData { get; set; }
        public int CurrentPage { get; set; }
        public int PageCount { get; set; }
        public int ContractVersionId { get; set; }
        public string InitialCompensationStr { get; set; }
        public int PageNumber { get; set; }
        public string GridIndicator { get; set; }
        public string Mode { get; set; }
        public int TotalRowCount { get; set; }
    }

    public class RulesMinimumInitialCompensationDetailEntity : BaseEntity
    {
        public int? ContractVersionId { get; set; }
        public int TotalPages { get; set; }
        public int? GuildRoleDirectorsCompId { get; set; }
        public string MfmCode { get; set; }
        public int MediaCode { get; set; }
        public int ProductLengthCode { get; set; }
        public decimal MinimumAmount { get; set; }
        public int? TotalRows { get; set; }
    }
    #endregion

    #region Initial Compensation by Job Category
    public class RulesInitialCompByJobCategoryEntity : BaseEntity
    {
        public string Mode { get; set; }
        public List<object> FormatDynamicData { get; set; }
        public int ContractVersionId { get; set; }
        public List<RulesInitialCompByJobCategoryAUDEntity> RulesInitialCompByJobCategoryAUDList { get; set; }
    }

    public class RulesInitialCompByJobCategoryAUDEntity : BaseEntity
    {
        public int? GuildRoleDirectorsCompId { get; set; }
        public int ContractVersionId { get; set; }
        public int? TalentRoleId { get; set; }
        public string MFMCode { get; set; }
        public int? MediaCode { get; set; }
        public int? ProductLengthCode { get; set; }
        public decimal? MinimumAmount { get; set; }
        public string MediaCodeSort { get; set; }
        public string Error { get; set; }
        public bool DeleteIndicator { get; set; }
    }
    #endregion

    #region Rules Minimums By Made For Market
    public class RulesMinimumsByMadeForMarketEntity : BaseEntity
    {
        public string Mode { get; set; }
        public int ContractVersionId { get; set; }
        public List<RulesMinimumsByMadeForMarketGridModel> RulesMinimumsByMadeForMarketList { get; set; }
    }

    public class RulesMinimumsByMadeForMarketGridModel : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int? TalentRoleId { get; set; }
        public string NewContractTypeDescription { get; set; }
        public string MFMCode { get; set; }
        public string R2MGroupCode { get; set; }
        public string Media { get; set; }
        public bool DramaticIndicator { get; set; }
        public decimal? BudgetAmountFrom { get; set; }
        public decimal? BudgetAmountTo { get; set; }
        public decimal? MinimumAmount { get; set; }
        public decimal? MinimumAmountForLessThan15 { get; set; }
        public decimal? MinimumAmountFor15 { get; set; }
        public decimal? MinimumAmountFor30 { get; set; }
        public decimal? MinimumAmountFor60 { get; set; }
        public decimal? MinimumAmountFor90 { get; set; }
        public decimal? MinimumAmountFor120 { get; set; }
        public decimal? MinimumAmountForGreaterThan120 { get; set; }
        public int? GuildRoleMinimumId { get; set; }
        public int? MediaCode { get; set; }
        public int? ProductLengthCode { get; set; }
        public string Error { get; set; }
        public bool DeleteIndicator { get; set; }
        public string VersionEffectiveDate { get; set; }
        public string VersionExpirationDate { get; set; }
    }
    #endregion

    #region Rules Minimums
    public class RulesMinimumsEntity : BaseEntity
    {
        public List<RulesMinimumsGridModel> RulesMinimumsDetailEntity { get; set; }
        public string MinimumsRowsString { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
        public int ContractVersionId { get; set; }
        public string Mode { get; set; }
        public int TotalRowCount { get; set; }
    }

    public class RulesMinimumsGridModel : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int TalentRoleId { get; set; }
        public string NewContractTypeDescription { get; set; }
        public string Media { get; set; }
        public string SystemCodeDescription { get; set; }
        public string R2MGroupCode { get; set; }
        public decimal? MinimumAmountForLessThan15 { get; set; }
        public decimal? MinimumAmountFor15 { get; set; }
        public decimal? MinimumAmountFor30 { get; set; }
        public decimal? MinimumAmountFor60 { get; set; }
        public decimal? MinimumAmountFor90 { get; set; }
        public decimal? MinimumAmountFor120 { get; set; }
        public decimal? MinimumAmountForGreaterThan120 { get; set; }
        public int? GuildRoleMinimumId { get; set; }
        public int? MediaCode { get; set; }
        public int? ProductLengthCode { get; set; }
        public decimal? MinimumAmount { get; set; }
        public string VersionEffectiveDate { get; set; }
        public string VersionExpirationDate { get; set; }
    }
    #endregion

    #region Rules Minimums Prime Time Base
    public class RulesMinimumsPrimeTimeBaseEntity : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int DetailMode { get; set; }
        public string PrimeTimeBaseStr { get; set; }
        public string GridIndicator { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
        public int TotalRowCount { get; set; }
        public string Mode { get; set; }
        public List<RulesMinimumsPrimeTimeBaseGridModel> RulesMinimumsPrimeTimeBaseDetailEntity { get; set; }
    }

    public class RulesMinimumsPrimeTimeBaseGridModel : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int ContractCode { get; set; }
        public string NewContractTypeDesc { get; set; }
        public string Media { get; set; }
        public int DramaIndicator { get; set; }
        public decimal? BaseAmount { get; set; }
        public decimal? BaseAmountLessThan15 { get; set; }
        public decimal? BaseAmount15 { get; set; }
        public decimal? BaseAmount30 { get; set; }
        public decimal? BaseAmount60 { get; set; }
        public decimal? BaseAmount90 { get; set; }
        public decimal? BaseAmount120 { get; set; }
        public decimal? BaseAmountGreaterThan120 { get; set; }
        public string VersionEffectiveDateFormatted { get; set; }
        public string VersionExpirationDateFormatted { get; set; }
        public int PrimeTimeBaseId { get; set; }
        public int MediaCode { get; set; }
        public int ProductLengthCode { get; set; }
    }
    #endregion

    #region Rules Minimums Time and Salary Unit
    public class RulesMinimumsTimeSalaryUnitsEntity : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public string TimeAndSalaryStr { get; set; }
        public string GridIndicator { get; set; }
        public int PageCount { get; set; }
        public int CurrentPage { get; set; }
        public int TotalRowCount { get; set; }
        public string Mode { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public List<RulesMinimumsTimeSalaryUnitsGridModel> RulesMinimumsTimeSalaryUnitsDetailEntity { get; set; }
    }

    public class RulesMinimumsTimeSalaryUnitsGridModel : BaseEntity
    {
        public int TimeSalaryUnitsId { get; set; }
        public int ContractVersionId { get; set; }
        public int ContractTypeCode { get; set; }
        public string CommonCode { get; set; }
        public decimal? TimeUnits { get; set; }
        public decimal? SalaryUnits { get; set; }
        public decimal? MaxTimeUnits { get; set; }
        public decimal? MaxSalaryUnits { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit
    public class RulesMinimumsAllocationJobCatEntity : BaseEntity
    {
        public int? UnitsId { get; set; }
        public int? ContractVersionId { get; set; }
        public int? TalentRoleId { get; set; }
        public string NewContractTypeDescription { get; set; }
        public string R2mGroupCode { get; set; }
        public decimal? Units { get; set; }
        public decimal? UnitsPercentage { get; set; }
        public string RowString { get; set; }
        public string Mode { get; set; }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public class RulesMinimumsAllocationJobCatHistoryEntity : BaseEntity
    {
        public int? ContractVersionId { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public string NewContractTypeDescription { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public decimal? Units { get; set; }
        public decimal? UnitsPercentage { get; set; }
    }
    #endregion
}