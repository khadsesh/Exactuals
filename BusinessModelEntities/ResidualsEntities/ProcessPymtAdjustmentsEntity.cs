using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessPymtAdjustmentsGridModel : BaseEntity
    {
        public int AdjustmentId { get; set; }
        public string GuildName { get; set; }
        public string TalentName { get; set; }
        public string SeriesTitle { get; set; }
        public string SeaTitle { get; set; }
        public string PicNbr { get; set; }
        public string ProductTitle { get; set; }
        public string Type { get; set; }
        public string ReasonDescription { get; set; }
        public string PymtStatus { get; set; }
        public decimal AdjustmentAmount { get; set; }
        public string IncludeInPaidITDInd { get; set; }
        public string CreatePymtInd { get; set; }
        public string ApplyTowardsPensionInd { get; set; }
        public string PeriodEnding { get; set; }
        public string ReportingDate { get; set; }
        public int? RunNumber { get; set; }
        public int? VersionId { get; set; }
        public string TalentSsn { get; set; }
        public string Comment { get; set; }
        public string PayeeName { get; set; }
        public string NoTaxInd { get; set; }
        public string R2MGroupCode { get; set; }
        public string ReportingGroup { get; set; }
        public string ReleasedDate { get; set; }
        public string ExtCaseNo { get; set; }
    }

    public class ProcessPymtAdjustmentsEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string MinRowsString { get; set; }
        public int? AdjustmentId { get; set; }
        public string ReasonString { get; set; }
        public string DateTypeValue { get; set; }
        public string FromDateFormatted { get; set; }
        public string ToDateFormatted { get; set; }
        public string GuildString { get; set; }
        public string R2MString { get; set; }
        public string StatusString { get; set; }
        public string ReportGroupString { get; set; }
        public int? StakeholderId { get; set; }
        public int? StakeholderRoleId { get; set; }
        public string EpisodeNumber { get; set; }
        public string Mode { get; set; }
        public string PicNbr { get; set; }
        public int? ThMode { get; set; }
        public int? RunNumber { get; set; }
        public int? VersionId { get; set; }
        public List<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsDetailList { get; set; }
        public ProcessPymtAdjustmentsDetailEntity ProcessPymtAdjustmentsDetailEntity { get; set; }

    }

    public class ProcessPymtAdjustmentsDetailEntity : BaseEntity
    {
        public string EpisodeNumber { get; set; }
        public int Count { get; set; }
        public int? ProductId { get; set; }
        public int? ProductIdDetail { get; set; }
        public string ProductTitle { get; set; }
        public string ProductNumber { get; set; }
        public string TalentMfmId { get; set; }
        public int? ContractVersionId { get; set; }
        public int? PayeeId { get; set; }
        public int ReasonCode { get; set; }
        public string Comment { get; set; }
        public string PeriodEndDateFormatted { get; set; }
        public int? RunNumber { get; set; }
        public bool CreatePymtInd { get; set; }
        public bool ApplyTowardsPensionInd { get; set; }
        public bool IncludeinPaidITDInd { get; set; }
        public int AdjustmentR2MId { get; set; }
        public string R2MGroupCode { get; set; }
        public string DayId { get; set; }
        public decimal? AdjustmentAmount { get; set; }
        public string AllInCastIndicator { get; set; }
        public int? AdjustmentPercent { get; set; }
        public int? VersionId { get; set; }
        public string NoTaxIndicator { get; set; }
        public string R2MCode { get; set; }
        public bool PayPensionInd { get; set; }
        public int? AdjustmentId { get; set; }
        public Boolean AllInCast { get; set; }
        public Boolean NoTaxInd { get; set; }
        public string ReportDateFormatted { get; set; }
        public string DefaultPeriodEndDateFormatted { get; set; }
        public string MinRowsString { get; set; }
        public string ExtCaseNo { get; set; }
    }
}
