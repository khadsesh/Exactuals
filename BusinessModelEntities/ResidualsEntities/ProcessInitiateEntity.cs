using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessInitiateEntity : BaseEntity
    {
        public int? BatchId { get; set; }
        public string ReportGroupCode { get; set; }
        public int? RequestTriggerCode { get; set; }
        public int? DayIdFormatted { get; set; }
        public int? ProcessCode { get; set; }
        public char? RevenueUsageCode { get; set; }
        public string FromDateFormatted { get; set; }
        public string ToDateFormatted { get; set; }
        public string ReportingDateFormatted { get; set; }
        public int? ProductId { get; set; }
        public Boolean? AllDatesIndicator { get; set; }
        public Boolean? ShowErrorBatchIndicator { get; set; }
        public string GridIndicator { get; set; }
        public int? UsageIndicator { get; set; }
        public int? CalculationTypeCode { get; set; }
        public bool? HistoricalIndicator { get; set; }
        public bool? OverrideThresholdIndicator { get; set; }
        public int? RunId { get; set; }
        public string GuildStr { get; set; }
        public string R2MGroupStr { get; set; }
        public int? EstimateCalcIndicator { get; set; }
        public Decimal? AvgContractRev { get; set; }
        public int? BreakByGuild { get; set; }
        public string EmailUser { get; set; }
        public string SeriesAlphaCode { get; set; }
        public string RunR2M { get; set; }
        public int? RunFrom { get; set; }
        public int? RunTo { get; set; }
        public int? AutoPrintCode { get; set; }
        public string ProductStr { get; set; }
        public string ErrorNumber { get; set; }
        public string AnalystCode { get; set; }
        public int? ShowTypeCode { get; set; }
        public string PhotoDateFromFormatted { get; set; }
        public string PhotoDateToFormatted { get; set; }
        public bool? AuditPanelIndicator { get; set; }
        public string MFMStr { get; set; }
        public int? ContractVersionId { get; set; }
        public string ProductType { get; set; }
        public int? PictureNumber { get; set; }
        public int? SeriesIndicator { get; set; }
        public int? FromDayIdFormatted { get; set; }
        public string ReportsStr { get; set; }
        public string SeasonTitle { get; set; }
        public string SeriesTitle { get; set; }
        public string EpisodeTitle { get; set; }
        public string ResComments { get; set; }
        public string ResSignatory { get; set; }
        public string PreparerId { get; set; }
        public string MediaCode { get; set; }
        public bool? DramaticIndicator { get; set; }
        public bool? ActiveIndicator { get; set; }
        public int? SeriesPictureNumber { get; set; }
        public string SeasonPictureNumber { get; set; }
        public string EpisodeNumber { get; set; }
        public decimal? DefaultOverallBudgetAmount { get; set; }
        public bool? ActiveMiniSeriesIndicator { get; set; }
        public string UPDNumber { get; set; }
        public string ProductLength { get; set; }
        public int? RunTimeOverride { get; set; }
        public int? ContractEpisodeCount { get; set; }
        public decimal? ContractEpisodeHours { get; set; }
        public int? ActualEpisodeCount { get; set; }
        public decimal? ActualEpisodeHours { get; set; }
        public int? ResObligation { get; set; }
        public string ProductionNumber { get; set; }
        public bool? NoRearrangeRunIndicator { get; set; }
        public int? FreeWindowOverrideCode { get; set; }
        public bool? AutoCalcPriorityIndicator { get; set; }
        public bool? RevenueAllocationIndicator { get; set; }
        public string MPMNumber { get; set; }
        public int? NewMediaProductionCode { get; set; }
    }

    public class ProcessInitiateBaseEntity : BaseEntity
    {
        public string Series { get; set; }
        public string Season { get; set; }
        public string R2MGroup { get; set; }
        public int BatchId { get; set; }
        public string ProcessTime { get; set; }
    }

    public class ProcessInitiateGridModel : ProcessInitiateBaseEntity
    {
        public string InitiatedDate { get; set; }
        public string PictureNumber { get; set; }
        public string ProductTitle { get; set; }
        public DateTime? PeriodEnding { get; set; }
        public DateTime? ReportingDate { get; set; }
        public int? VersionId { get; set; }
        public int? RunNumber { get; set; }
        public int? ExhibitionYear { get; set; }
        public int? WindowNumber { get; set; }
        public int? LevelNumber { get; set; }
        public int? ReferenceDayId { get; set; }
        public int? Version { get; set; }
        public int? HistoricalIndicator { get; set; }
        public string PriorityIndicator { get; set; }
        public string ProcessStatus { get; set; }
        public int? ErrorCount { get; set; }
        public string CompletedDate { get; set; }
        public string InitiatedBy { get; set; }
        public int RequestId { get; set; }
        public string RequestTrigger { get; set; }
        public string Preparer { get; set; }
        public string ProcessingMode { get; set; }
        public int? OneThirdHouseholdIndicator { get; set; }
        public string CalculationType { get; set; }
        public List<ProcessInitiateProductListEntity> ProcessInitiateProductList { get; set; }
    }

    public class ProcessInitiateBatchDetailEntity : ProcessInitiateBaseEntity
    {
        public int RequestMarketId { get; set; }
        public int SequenceNumber { get; set; }
        public string MPMNumber { get; set; }
        public string EpisodeTitle { get; set; }
        public string GuildName { get; set; }
        public string MfmDescription { get; set; }
        public int? VersionId { get; set; }
        public int ErrorCount { get; set; }
        public string ProcessStatus { get; set; }
        public string CalcCompleteDate { get; set; }
        public string Calculation { get; set; }
        public string Formula { get; set; }
        public string Items { get; set; }
        public string ColourCode { get; set; }
        public List<ProcessInitiateBatchErrorDetailModel> ProcessInitiateBatchErrorDetailModel { get; set; }
    }
    public class ProcessInitiateBatchErrorDetailModel : BaseEntity
    {
        public int ErrorNumber { get; set; }
        public int BatchRequestMktLogId { get; set; }
        public string ErrorDesc { get; set; }
        public string ErrorCode { get; set; }
    }

    public class ProcessInitiateProductListEntity : ProcessInitiateBaseEntity
    {
        public int SelectionId { get; set; }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string MPMNumber { get; set; }
    }
}
