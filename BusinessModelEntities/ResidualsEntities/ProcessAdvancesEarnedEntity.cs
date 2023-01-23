using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessAdvancesEarnedGridModel : BaseEntity
    {
        public string FamilyTitle { get; set; }
        public string ProductTitle { get; set; }
        public string Issue { get; set; }
        public string MPMNumber { get; set; }
        public string Guild { get; set; }
        public string Talent { get; set; }
        public string AdvanceType { get; set; }
        public string PaymentStatus { get; set; }
        public Decimal? Amount { get; set; }
        public Decimal? Balance { get; set; }
        public string R2MGroup { get; set; }
        public string R2M { get; set; }
        public int? VersionId { get; set; }
        public string PeriodEndDate { get; set; }
        public DateTime? ReportingDate { get; set; }
        public int? RunNumber { get; set; }
        public int? ExhibitionYear { get; set; }
        public int? WindowNumber { get; set; }
        public int? LevelNumber { get; set; }
        public string AdvnaceSetup { get; set; }
        public string JobCategory { get; set; }
        public string PayeeName { get; set; }
        public string PayeeType { get; set; }
        public string MFMDescription { get; set; }
        public string AdvanceDescription { get; set; }
    }

    public class ProcessAdvancesEarnedEntity : BaseEntity
    {
        public string PreparerString { get; set; }
        public string AdvanceTypeString { get; set; }
        public string GuildString { get; set; }
        public string R2MGroupCodeString { get; set; }
        public string CalculateTypeString { get; set; }
        public string ReportGroupString { get; set; }
        public string VersionId { get; set; }
        public string MFMCodeString { get; set; }
        public string DateTypeValue { get; set; }
        public string FromDateFormatted { get; set; }
        public string ToDateFormatted { get; set; }
        public int? CheckNumber { get; set; }
        public int? EpisodeNumber { get; set; }
        public int? ProductId { get; set; }
        public int? StakeholderId { get; set; }
        public int? StakeholderRoleId { get; set; }
    }
}