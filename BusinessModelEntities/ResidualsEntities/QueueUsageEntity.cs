using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class QueueUsageEntity : BaseEntity
    {
        public string GuildStr { get; set; }
        public string ReportGroup { get; set; }
        public int? ProductId { get; set; }
        public string Analyst { get; set; }
        public int? ContractVersionId { get; set; }
        public string MFMStr { get; set; }
        public string R2MGroupStr { get; set; }
        public string DateFrom { get; set; }
        public string DateTo { get; set; }
        public int? ShowTypeCode { get; set; }
        public string ReportingDateFormatted { get; set; }
        public string Interfaced { get; set; }
        public string Caller { get; set; }
        public bool? HistoricalIndicator { get; set; }
        public bool? VersionIndicator { get; set; }
        public string ProductStr { get; set; }
        public string ProcessingMode { get; set; }
        public string MFMCode { get; set; }
        public int? ProductLengthCode { get; set; }
        public int? RunId { get; set; }
        public string R2MCode { get; set; }
        public string CalledFrom { get; set; }
        public string EpisodeNumber { get; set; }
        public string Action { get; set; }
        public string TriggeringRun { get; set; }
        public string RunGroupCode { get; set; }
        public int? PageNumber { get; set; }
        public string UpdateString { get; set; }
        public string FileName { get; set; }
        public string UploadReportUrl { get; set; }
        public string ErrorReportUrl { get; set; }
        public string FileContent { get; set; }
        public int? PageCount { get; set; }
        public int CurrentPage { get; set; }
        public int TotalRowCount { get; set; }
        public List<QueueUsageTriggeringRunListGridModel> QueueUsageTriggeringRunListGridModel { get; set; }
        public QueueUsageSingleUpdateEntity QueueUsageSingleUpdateEntity { get; set; }
        public List<QueueUsageMassUpdateEntity> QueueUsageMassUpdateEntityList { get; set; }
        public QueueUsageUploadUsageEntity QueueUsageUploadUsageEntity { get; set; }
    }

    public class QueueUsageSingleUpdateEntity : QueueUsageUpdateBaseEntity
    {
        public string CancellationCode { get; set; }
        public string Comment { get; set; }
    }

    public class QueueUsageMassUpdateEntity : QueueUsageSingleUpdateEntity
    {
        public int? TotalPages { get; set; }
        public string CallLetter { get; set; }
        public int? SortId { get; set; }
        public string DisableCancellationIndicator { get; set; }
        public string DisableHistoricalIndicator { get; set; }
        public bool? DisableRowIndicator { get; set; }
    }

    public class QueueUsageUpdateBaseEntity : BaseEntity
    {
        public int? MarketId { get; set; }
        public int? RunNumber { get; set; }
        public string EpisodeNumber { get; set; }
        public int? ProductId { get; set; }
        public int? RunId { get; set; }
        public string R2MCode { get; set; }
        public bool? HistoricalIndicator { get; set; }
        public bool? NonUtrackIndicator { get; set; }
        public bool? OneThirdHouseholdIndicator { get; set; }
        public string TelecastDateFormatted { get; set; }
        public int? UtrackId { get; set; }        
    }

    public class QueueUsageUploadUsageEntity : BaseEntity
    {
        public string PicNumber { get; set; }
        public string R2MCode { get; set; }
        public string RunNumber { get; set; }
        public string TelecastDate { get; set; }
        public string CallLetter { get; set; }
        public string Comment { get; set; }
    }

    public class QueueUsageGridModel : BaseEntity
    {
        public int SelectedIndicator { get; set; }
        public int? UTrackId { get; set; }
        public int? ProductId { get; set; }
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string EpisodeTitle { get; set; }
        public string MpmNumber { get; set; }
        public int? VersionId { get; set; }
        public int? RunNumber { get; set; }
        public string R2mCode { get; set; }
        public string AirDate { get; set; }
        public string ExhibitionYear { get; set; }
        public string WindowNumber { get; set; }
        public int? LevelNumber { get; set; }
        public string referenceDayId { get; set; }
        public string R2MGroupCode { get; set; }
        public string AvailabilityFromDate { get; set; }
        public string AvailabilityToDate { get; set; }
        public string CallLetterCode { get; set; }
        public string TerrCode { get; set; }
        public string CalcType { get; set; }
        public int GenericId { get; set; }
        public string GuildsSubmit { get; set; }
        public string SAGStatus { get; set; }
        public string WGAStatus { get; set; }
        public string DGAStatus { get; set; }
        public string IATSEStatus { get; set; }
        public string AFMStatus { get; set; }
    }

    public class QueueUsageTriggeringRunListGridModel : BaseEntity
    {
        public int ProductId { get; set; }
        public string R2MCode { get; set; }
        public int RunNumber { get; set; }
        public bool? HistoricalIndicator { get; set; }
        public string TelecastDate { get; set; }
        public bool? NonUTrackIndicator { get; set; }
        public bool? OneThirdHouseholdIndicator { get; set; }
        public string Comment { get; set; }
        public int? UTrackId { get; set; }
        public int? MarketId { get; set; }
        public string R2MCode1 { get; set; }
        public int? RunNumber1 { get; set; }
        public string AirDate { get; set; }
        public string TerritoryCode { get; set; }
        public string CallLetter { get; set; }
        public string StartTime { get; set; }
        public string EndTime { get; set; }
        public string TimeZone { get; set; }
        public string ParisMarket { get; set; }
        public string ParisAffiliation { get; set; }
        public int? CancellationCode { get; set; }
        public string CancelledDate { get; set; }
        public string CancelledBy { get; set; }
        public string DisableNonUTrackIndicator { get; set; }
        public string DisableHistoricalIndicator { get; set; }
        public string DisableCancellationddlbind { get; set; }
        public int? VendorRecordId { get; set; }
        public string CallLetterDigitalId { get; set; }
    }

    public class MarketSelectionEntity : BaseEntity
    {
        public int? MarketId { get; set; }
        public string CallLetterDigitalId { get; set; }
        public string CallLetter { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string ParisClassification { get; set; }
        public string TerritoryCode { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public Boolean? ActiveIndicator { get; set; }
        public string ParisAffiliation { get; set; }
        public string ParisMarket { get; set; }
        public string CustomerNumber { get; set; }
        public string Timezone { get; set; }
    }
}