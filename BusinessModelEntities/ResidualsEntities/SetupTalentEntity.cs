using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.ParticipationsEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class SetupTalentEntity : BaseEntity
    {
        public string Mode { get; set; }
        public int? ProductId { get; set; }
        public string ActionType { get; set; }
        public string SetupCompleteDate { get; set; }
        public int? ContractVersionId { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public string ProductType { get; set; }
        public int CutOffRowsValue { get; set; }
        public string ContractDate { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public int? TalentStakeholderRoleId { get; set; }
        public int? OverrideContractVersionId { get; set; }
        public decimal? InitCompAmount { get; set; }
        public int? JobCategoryCode { get; set; }
        public double? DaysWorked { get; set; }
        public string WgaTeamFlag { get; set; }
        public decimal? SuppPenCeilingAmount { get; set; }
        public decimal? OtherPenCeilingAmount { get; set; }
        public int PageNumber { get; set; }
        public int? NewTalentId { get; set; }
        public string TaxId { get; set; }
        public string MinRowsString { get; set; }
        public string R2MGroupCode { get; set; }
        public string RuleTypeCode { get; set; }
        public string FileName { get; set; }
        public int? AdvanceId { get; set; }
        public decimal? HBSVODMinAmount { get; set; }
        public SetupTalentDetailEntity SetupTalentDetailEntity { get; set; }
        public SetupTalentDetailFieldDisplayEntity SetupTalentDetailFieldDisplayEntity { get; set; }
        public StatementProcessStmtEntity SetupTalentProductTypeEntity { get; set; }
        public List<SetupTalentR2MEntity> SetupTalentR2MGridModel { get; set; }
        public List<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideGridModel { get; set; }
        public SetupTalentDetailEntity SetupTalentDetailAutoCalcEntity { get; set; }
        public SetupTalentGridModel SetupTalentDetailGuildEntity { get; set; }
        public List<SetupTalentAdditionalDetailEntity> SetupTalentDetailPayeeListEntity { get; set; }
        public List<SetupTalentPayeeListEntity> SetupTalentPayeeListEntity { get; set; }
        public SetupTalentPayeeListEntity SetupTalentPayeeListUpdateEntity { get; set; }
        public SetupTalentAdditionalDetailEntity SetupTalentDetailOverrideStatusEntity { get; set; }
        public SetupTalentDetailSSNDetailEntity SetupTalentDetailSSNDetailEntity { get; set; }
        public SetupTalentR2MEntity SetupTalentR2MUpdateEntity { get; set; }
        public List<SetupTalentR2MEntity> SetupTalentR2MDetailListEntity { get; set; }
        public SetupTalentPymtOverrideEntity SetupTalentPymtOverrideUpdateEntity { get; set; }
        public List<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideDetailListEntity { get; set; }
        public List<SetupTalentAdvanceEntity> SetupTalentAdvanceListEntity { get; set; }
        public List<SetupTalentAdvanceUserRoleEntity> SetupTalentAdvanceUserRoleListEntity { get; set; }
        public List<SetupTalentAdvanceDetailsEntity> SetupTalentAdvanceDetailsEntity { get; set; }
        public SetupTalentAdvanceEntity SetupTalentAdvanceEntity { get; set; }
    }

    public class SetupTalentGridModel : BaseEntity
    {
        public int TalentMadeForMarketId { get; set; }
        public int GuildStakeholderRoleId { get; set; }
        public int TalentStakeholderRoleId { get; set; }
        public string TalentName { get; set; }
        public string TaxId { get; set; }
        public string GuildName { get; set; }
    }

    public class SetupTalentDetailEntity : SetupTalentDetailCommonEntity
    {
        public string ContractDate { get; set; }
        public int? OverrideContractVersionId { get; set; }
        public string MultiplePayeesIndicator { get; set; }
        public string PayeeName { get; set; }
        public int? AutoCalculateIndicator { get; set; }
        public int? TalentRoleId { get; set; }
        public double? DaysWorked { get; set; }
        public decimal? InitCompAmount { get; set; }
        public decimal? PtBaseAmount { get; set; }
        public decimal? ApplicationMinAmount { get; set; }
        public decimal? AdditionalFeesAmount { get; set; }
        public decimal? TheatricalMinAmount { get; set; }
        public bool PayPensionIndicator { get; set; }
        public decimal? Units { get; set; }
        public decimal? PickupTimeSalaryUnits { get; set; }
        public int? BaseUnits { get; set; }
        public decimal? SuppPenCeilingAmount { get; set; }
        public decimal? OtherPenCeilingAmount { get; set; }
        public bool? ParticipantIndicator { get; set; }
        public decimal? RecoupAmount { get; set; }
        public decimal? RecoupedAmount { get; set; }
        public decimal? SystemApplicationMinAmount { get; set; }
        public decimal? SystemTheatricalMinAmount { get; set; }
        public decimal? SystemUnits { get; set; }
        public decimal? SystemPickupTimeSalaryUnits { get; set; }
        public int? SystemBaseUnits { get; set; }
        public string TalentJobCategory { get; set; }
        public string TaxingLocation { get; set; }
        public string OverrideContractDescription { get; set; }
        public int? TalentStakeholderRoleId { get; set; }
        public string ContractDescription { get; set; }
        public string GuildPercentage { get; set; }
        public string TalentSSN { get; set; }
        public string TalentName { get; set; }
        public string PayeeLegacyId { get; set; }
        public int? JobCategoryCode { get; set; }
        public string TalentRoleDescription { get; set; }
        public int? NumberOfLikeTalentRoles { get; set; }
        public decimal? PickupBaseAmount { get; set; }
        public decimal? BaseAmount { get; set; }
        public decimal? SystemSuppPenCeilingAmount { get; set; }
        public decimal? SystemOtherPenCeilingAmount { get; set; }
        public string DateOfDeath { get; set; }
        public decimal? SystemPtBaseAmount { get; set; }
        public bool? StarIndicator { get; set; }
        public decimal? PensionBfAmount { get; set; }
        public decimal? MinorWithHolding { get; set; }
        public decimal? StreamingMin { get; set; }
        public decimal? TimeUnits { get; set; }
        public decimal? SalaryUnits { get; set; }
        public string PaymentOverride { get; set; }
        public string R2mOverride { get; set; }
        public decimal? HBSVODMinAmount { get; set; }
        public decimal? SystemHBSVODMinAmount { get; set; }
        public decimal? FFREMinAmount { get; set; }
        public decimal? SystemFFREMinAmount { get; set; }
        public string SetupCompleteDate { get; set; }
        public int? ContractVersionId { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public int? PayeeStakeholderRoleId { get; set; }
        public string PayeeType { get; set; }
        public string TalentAdvance { get; set; }
    }

    public class SetupTalentDetailCommonEntity : BaseEntity
    {
        public string ProRataPercentage { get; set; }
        public string PayTaxCode { get; set; }
        public string CityCode { get; set; }
        public string WgaTeamFlag { get; set; }
    }

    public class SetupTalentDetailFieldDisplayEntity : SetupTalentDetailCommonEntity
    {
        public char TalentRoleId { get; set; }
        public char DaysWorked { get; set; }
        public char InitCompAmount { get; set; }
        public char PtBaseAmount { get; set; }
        public char ApplicationMinAmount { get; set; }
        public char AdditionalFeesAmount { get; set; }
        public char TheatricalMinAmount { get; set; }
        public char PayPensionIndicator { get; set; }
        public char Units { get; set; }
        public char PickupTimeSalaryUnits { get; set; }
        public char BaseUnits { get; set; }
        public char PenCeilingCaption { get; set; }
        public char SuppPenCeilingAmount { get; set; }
        public char OtherPenCeilingAmount { get; set; }
        public char ParticipantIndicator { get; set; }
        public char RecoupAmount { get; set; }
        public char RecoupedAmount { get; set; }
        public char JobCategoryCode { get; set; }
        public char NumberOfLikeTalentRoles { get; set; }
        public char PickupBaseAmount { get; set; }
        public char BaseAmount { get; set; }
        public char StarIndicator { get; set; }
        public char PensionBfAmount { get; set; }
        public char MinorWithHold { get; set; }
        public char StreamingMin { get; set; }
        public char HBSVODMinAmount { get; set; }
        public char FFREMinAmount { get; set; }
    }

    public class SetupTalentR2MEntity : BaseEntity
    {
        public string R2MGroupCode { get; set; }
        public string R2mGroupDescription { get; set; }
        public string OverridePercentage { get; set; }
        public bool? PayIndicator { get; set; }
        public bool? MarketIncludeIndicator { get; set; }
        public int? TotalPages { get; set; }
        public int TalentMadeForMarketId { get; set; }
    }

    public class SetupTalentPymtOverrideEntity : BaseEntity
    {
        public string R2MGroupCode { get; set; }
        public string R2MGroupDescription { get; set; }
        public string RuleTypeDescription { get; set; }
        public string PymtOverrideDescription { get; set; }
        public decimal? OverridePymtAmount { get; set; }
        public string OverridePymtPercentage { get; set; }
        public decimal? AdditionalPymtAmount { get; set; }
        public string ShortName { get; set; }
        public int? LevelNumber { get; set; }
        public int? RunFrom { get; set; }
        public string RuleTypeCode { get; set; }
        public int? RunTo { get; set; }
        public int? TotalPages { get; set; }
        public int? TalentPymtOverrideId { get; set; }
        public int? TerritoryTemplateId { get; set; }
        public string ZoneTerritoryCode { get; set; }
    }

    public class SetupTalentAdditionalDetailEntity : BaseEntity
    {
        public string Type { get; set; }
        public string LegacyId { get; set; }
        public int StakeholderRoleId { get; set; }
        public string SSNTaxId { get; set; }
        public string Name { get; set; }
        public string PayeeTypeDescription { get; set; }
        public string MajorSort { get; set; }
        public string CompleteString { get; set; }
        public string OverrideContractVersionRequiredIndicator { get; set; }
    }

    public class SetupTalentPayeeListEntity : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public int TalentMadeForMarketId { get; set; }
        public string MinRowsString { get; set; }
        public int? TotalPages { get; set; }
        public int? PayeeId { get; set; }
        public int? PayeeStakeholderRoleId { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public string AllocationPercentage { get; set; }
        public int? PymtMethodCode { get; set; }
        public int? PymtDeliveryCode { get; set; }
        public string Description { get; set; }
        public int? LegacyId { get; set; }
        public int HoldPymt { get; set; }
    }

    public class SetupTalentDetailSSNDetailEntity : BaseEntity
    {
        public int? StakeholderRoleId { get; set; }
        public int? StakeholderId { get; set; }
        public string TalentName { get; set; }
    }

    public class SetupTalentPayeeBeneficGridModel : BaseEntity
    {
        public string LoanOut { get; set; }
        public string CommonCode { get; set; }
        public string LegacyId1 { get; set; }
        public string Type { get; set; }
        public string SSNId { get; set; }
        public decimal? AllocationPercentage { get; set; }
        public string HoldPymt { get; set; }
        public string Description { get; set; }
        public string LegacyId2 { get; set; }
        public int PayeeId { get; set; }
        public int PayeeStakeholderRoleId { get; set; }
        public string VendorId { get; set; }
        public string EmployeeId { get; set; }
        public string EmployeeClass { get; set; }
        public string EmployeeRecord { get; set; }
    }

    public class SetupTalentPayeeBeneficEntity : BaseEntity
    {
        public string ActionType { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public DateTime PayeeEffectiveDate { get; set; }
        public string PayeeEffectiveDateFormatted { get; set; }
        public DateTime? PayeeExpirationDate { get; set; }
        public string PayeeExpirationDateFormatted { get; set; }
        public int PymtMethodCode { get; set; }
        public int PymtDeliveryCode { get; set; }
        public int? PayeeStakeholderRoleId { get; set; }
        public decimal? AllocationPercentage { get; set; }
        public string Description { get; set; }
        public string LegacyId { get; set; }
        public int PayeeId { get; set; }
        public int? ProductId { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
    }

    public class SetupTalentReportEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string Mode { get; set; }
        public List<SetupTalentReportGuildGridModel> SetupTalentReportGuildGridModel { get; set; }
    }

    public class SetupTalentReportProductGridModel : BaseEntity
    {
        public bool SelectedIndicator { get; set; }
        public int? ProductId { get; set; }
        public string EpisodeNumber { get; set; }
        public string SeasonTitle { get; set; }
        public string EpisodeTitle { get; set; }
        public string Type { get; set; }
        public string ReportGroupCode { get; set; }
    }

    public class SetupTalentReportGuildGridModel : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public string ContractDescription { get; set; }
        public int? Sequence { get; set; }
        public string VersionName { get; set; }
        public int selectedIndicator { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public string GuildName { get; set; }
    }

    public class SetupTalentAdvanceEntity : BaseEntity
    {
        public int? AdvanceId { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public decimal? AdvanceAmount { get; set; }
        public decimal? RemainingAdvanceAmount { get; set; }
        public string AdvanceDescription { get; set; }
        public decimal? TotalTalentAdvanceAmount { get; set; }
        public List<SetupTalentAdvanceDetailsEntity> SubGridData { get; set; }
        public int? NewAdvanceId { get; set; }
    }

    public class SetupTalentAdvanceDetailsEntity : BaseEntity
    {
        public int? AdvanceId { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public decimal? AdvanceAmount { get; set; }
        public decimal? RemainingAdvanceAmount { get; set; }
        public string AdvanceDescription { get; set; }
        public int? AdvanceEarnedId { get; set; }
        public string DateType { get; set; }
        public DateTime? Date { get; set; }
        public string RunNumber { get; set; }
        public int? VersionId { get; set; }
        public string R2mGroupCode { get; set; }
        public string R2mCode { get; set; }
        public decimal? AdvanceEarnedAmount { get; set; }
        public string PymtStatus { get; set; }
        public int? AdvanceR2mId { get; set; }
        public bool? Exclude { get; set; }
    }

    public class SetupTalentAdvanceExcelExportEntity : BaseEntity
    {
        public int? AdvanceId { get; set; }
        public string Family { get; set; }
        public string Product { get; set; }
        public string Issue { get; set; }
        public string MPMNumber { get; set; }
        public string Guild { get; set; }
        public string Talent { get; set; }
        public decimal? Advance { get; set; }
        public decimal? Balance { get; set; }
        public string AdvanceDescription { get; set; }
        public string DateType { get; set; }
        public DateTime? Date { get; set; }
        public int? Run { get; set; }
        public int? ExhibitionYear { get; set; }
        public int? Window { get; set; }
        public int? Level { get; set; }
        public int? Version { get; set; }
        public string R2mGroup { get; set; }
        public string R2m { get; set; }
        public decimal? Earned { get; set; }
        public string PymtStatus { get; set; }
        public string Exclude { get; set; }
    }

    public class SetupTalentAdvanceUserRoleEntity : BaseEntity
    {
        public string SystemUserId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public int? ApplicationRoleId { get; set; }
        public int? RoleId { get; set; }
        public string RoleDescription { get; set; }
        public int? ApplicationId { get; set; }
        public string ApplicationDescription { get; set; }
    }
}
