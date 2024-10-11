using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessPymtEntity : BaseEntity
    {
        public string Analyst { get; set; }
        public string Status { get; set; }
        public string Guild { get; set; }
        public string R2MGroup { get; set; }
        public char DateType { get; set; }
        public string CalcType { get; set; }
        public string ReportGroup { get; set; }
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public string EpisodeNumber { get; set; }
        public int? ProductId { get; set; }
        public int? StakeHolderId { get; set; }
        public int? StakeHolderRoleId { get; set; }
        public int? CheckNumber { get; set; }
        public bool AdjustmentIndicator { get; set; }
        public int? TransactionId { get; set; }
        public string TransactionIds { get; set; }
        public string ReleaseDate { get; set; }
        public string CalledFrom { get; set; }
        public string AdjusmentIds { get; set; }
        public int? PayeeStakeHolderId { get; set; }
        public int? VersionId { get; set; }
        public List<ProcessPymtDetailGridModel> ProcessPymtDetailGridModel { get; set; }
        public List<ProcessPymtRereleaseEntity> ProcessPymtRereleaseList { get; set; }
    }

    public class ProcessPymtGridModel : BaseEntity
    {
        public bool SelectedIndicator { get; set; }
        public int TransactionId { get; set; }
        public int DayId { get; set; }
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string ProductTitle { get; set; }
        public string MPMNumber { get; set; }
        public string GuildName { get; set; }
        public string PymtStatus { get; set; }
        public string TalentSSN { get; set; }
        public string TalentName { get; set; }
        public string PayeeSSN { get; set; }
        public int? LegacyId { get; set; }
        public string EmployeeType { get; set; }
        public string PayeeName { get; set; }
        public decimal? GrossAmount { get; set; }
        public decimal? PensionableAmount { get; set; }
        public string Adjustment { get; set; }
        public string ReleaseDate { get; set; }
        public int? CheckNumber { get; set; }
        public string CheckDate { get; set; }
        public string PeriodEnding { get; set; }
        public string ReportingDate { get; set; }
        public int? RunNumber { get; set; }
        public int? RearrangedRunNumber { get; set; }
        public string R2MGroup { get; set; }
        public string Excluded { get; set; }
        public string InvoiceNumber { get; set; }
        public string DisbMethod { get; set; }
        public string CompletionDate { get; set; }
        public string ClearedDate { get; set; }
        public int? VersionId { get; set; }
        public string PaymentMethod { get; set; }
        public string PensionCode { get; set; }
        public int? OccupationCode { get; set; }
        public string EarningsCode { get; set; }
        public int? SAPCompCode { get; set; }
        public string SAPFormat { get; set; }
        public string SAPGLAcct { get; set; }
        public string SAPMarket { get; set; }
        public string SAPMPM { get; set; }
        public string SAPTerritory { get; set; }
        public string SAPIntlOrder { get; set; }
        public int? VendorId { get; set; }
        public string WBSElement { get; set; }
        public string DisbursementType { get; set; }
        public string PymtStatusFlag { get; set; }
    }

    public class ProcessPymtDetailGridModel : BaseEntity
    {
        public int? TransactionId { get; set; }
        public string R2MGroupCode { get; set; }
        public string R2MCode { get; set; }
        public string TerritoryCode { get; set; }
        public decimal? ObligationAmount { get; set; }
        public decimal? PensionAmount { get; set; }
        public decimal? RecoupedAmount { get; set; }
        public string AdjustmentsIndicator { get; set; }
        public int? ObligationTalentPymtId { get; set; }
        public string MinorWithholding { get; set; }
        public string GuildCode { get; set; }
        public string TaxedLocation { get; set; }
        public decimal? GrossAmount { get; set; }
        public decimal? PensionableAmount { get; set; }
        public decimal? TotalDeduction { get; set; }
        public decimal? NetAmount { get; set; }
        public string PhotoDate { get; set; }
    }

    public class ProcessPymtRereleaseEntity : BaseEntity
    {
        public string Status { get; set; }
        public string SeriesTitle { get; set; }
        public string ProductTitle { get; set; }
        public string GuildName { get; set; }
        public string TalentName { get; set; }
        public string TalentSSN { get; set; }
        public string PayeeName { get; set; }
        public string PayeeSSN { get; set; }
        public int? LegacyId { get; set; }
        public string EmployeeType { get; set; }
        public string PeriodEnding { get; set; }
        public int? RunNumber { get; set; }
        public int? RearrangedRunNumber { get; set; }
        public decimal? GrossAmount { get; set; }
        public string R2MCode { get; set; }
        public string ErrorIndicator { get; set; }
    }
}