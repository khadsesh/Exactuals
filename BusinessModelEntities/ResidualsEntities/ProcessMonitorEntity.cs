using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Process Monitor
    public class ProcessMonitorTreeModel : TreeNodeEntity
    {
        public ProcessMonitorTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int? NodeLevelNumber2 { get; set; }
        public int? NodeLevelNumber3 { get; set; }
        public char CallMode { get { return 'T'; } }
        public string PreparerString { get; set; }
        public string StatusString { get; set; }
        public string ReportGroupString { get; set; }
        public string GuildString { get; set; }
        public string CalcTypeString { get; set; }
        public string R2MGroupString { get; set; }
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public string ViewType { get; set; }
        public string ProductId { get; set; }
        public string EpisodeNumber { get; set; }
        public string PeriodEndDate { get; set; }
        public string ReportingDate { get; set; }
        public int? VersionId { get; set; }
        public int? CacheIdIn { get; set; }
        public int? CacheId { get; set; }
    }

    public class ProcessMonitorEntity : BaseEntity
    {
        public ProcessMonitorEntity() { ProcessMonitorDetailGridModel = new List<ProcessMonitorDetailGridModel>(); }
        public char CallMode { get { return 'G'; } }
        public string PreparerString { get; set; }
        public string StatusString { get; set; }
        public string ReportGroupString { get; set; }
        public string GuildString { get; set; }
        public string CalcTypeString { get; set; }
        public string R2MGroupString { get; set; }
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public string ViewType { get; set; }
        public string ProductId { get; set; }
        public string EpisodeNumber { get; set; }
        public string PeriodEndDate { get; set; }
        public string ReportingDate { get; set; }
        public int? VersionId { get; set; }
        public int? CacheIdIn { get; set; }
        public int? CacheId { get; set; }
        public List<ProcessMonitorDetailGridModel> ProcessMonitorDetailGridModel { get; set; }

    }

    public class ProcessMonitorDetailGridModel : BaseEntity
    {
        public string ProductId { get; set; }
        public string GuildStkRoleId { get; set; }
        public string GuildStkRoleIdForTitle { get; set; }        
        public int? DayId { get; set; }
        public int? RunId { get; set; }
        public int? RunNbr { get; set; }
        public int? VersionId { get; set; }
        public string PeriodEnding { get; set; }
        public string ReportingDate { get; set; }
        public string MpmNumber { get; set; }
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string ProductTitle { get; set; }
        public string DueDate { get; set; }
        public string TelecastDate { get; set; }
        public string ExhibitionYr { get; set; }
        public string WindowNumber { get; set; }
        public string LevelNbr { get; set; }
        public string ReferenceDayId { get; set; }
        public string PlatformName { get; set; }
        public decimal? HbsvObligationAmtItd { get; set; }
        public decimal? HbsvObligationAmtCurr { get; set; }
        public decimal? NwObligationAmtItd { get; set; }
        public decimal? NwObligationAmtCurr { get; set; }
        public decimal? SyObligationAmtItd { get; set; }
        public decimal? SyObligationAmtCurr { get; set; }
        public decimal? BcObligationAmtItd { get; set; }
        public decimal? BcObligationAmtCurr { get; set; }
        public decimal? PtObligationAmtItd { get; set; }
        public decimal? PtObligationAmtCurr { get; set; }
        public decimal? HvObligationAmtItd { get; set; }
        public decimal? HvObligationAmtCurr { get; set; }
        public decimal? OthObligationAmtItd { get; set; }
        public decimal? OthObligationAmtCurr { get; set; }
        public decimal? PymtAmtCurr { get; set; }
        public string Preparer { get; set; }
        public string MFMCode { get; set; }
        public string RearrangedRunNbr { get; set; }
        public string HistoricalInd { get; set; }
        public string R2MGroupCds { get; set; }
        public string SAGStatus { get; set; }
        public string DGAStatus { get; set; }
        public string WGAStatus { get; set; }
        public string AFMStatus { get; set; }
        public string IATSEStatus { get; set; }
        public decimal? ObligationAmtItd { get; set; }
        public decimal? ObligationAmtCurr { get; set; }
        public string StatusDesc { get; set; }
        public string CalcStatus { get; set; }
        public string R2MGroupCd { get; set; }
        public string Guild { get; set; }
    }

    public class ProcessMonitorProductResortEnitiy : BaseEntity
    {
        public string ProductId { get; set; }
        public string GuildString { get; set; }
        public string DayId { get; set; }
        public string RunId { get; set; }
        public string RunNbr { get; set; }
        public string VersionId { get; set; }
        public string ReportingDate { get; set; }
        public string SeriesTitle { get; set; }
        public string ProductTitle { get; set; }
        public int? DayIdReportGroupCounter { get; set; }
        public string R2MGroupCodeString { get; set; }
    }
    public class ProcessMonitorValidateDriverEnitiy : BaseEntity
    {
        public string TransType { get; set; }
        public int? ProcessId { get; set; }
        public string SAPCompCode { get; set; }
        public string SAPFormat { get; set; }
        public string SAPGLAccount { get; set; }
        public string SAPMarket { get; set; }
        public string SAPMPM { get; set; }
        public string SAPTerritory { get; set; }
        public string SAPIntlOrd { get; set; }
        public string VendorId { get; set; }
        public string ErrorMsg { get; set; }
    }

    public class ProcessMonitorActionGridModel : BaseEntity
    {
        public string SeriesTitle { get; set; }
        public string ProductTitle { get; set; }
        public int? ProductId { get; set; }
        public int? GuildStkRoleId { get; set; }
        public string GuildName { get; set; }
        public string R2MGroupCode { get; set; }
        public string PeriodEnding { get; set; }
        public int? RunNumber { get; set; }
        public string ReArrangedRunNbr { get; set; }
        public string R2MCode { get; set; }
        public string Result { get; set; }
        public string ErrorIndicator { get; set; }
        public string TransType { get; set; }
        public string ProcessId { get; set; }
        public string SAPCompCode { get; set; }
        public string SAPFormat { get; set; }
        public string SAPGLAcct { get; set; }
        public string SAPMarket { get; set; }
        public string SAPMPM { get; set; }
        public string SAPTerritory { get; set; }
        public string SAPInternalOrder { get; set; }
        public string VendorId { get; set; }
        public string ErrorMessage { get; set; }
        public string RptGroup { get; set; }
        public string DayId { get; set; }
        public string ReleasedCount { get; set; }
        public string TotalTransCount { get; set; }
        public string TotalReleasedPayrollCount { get; set; }
        public string TotalReleasedPayrollAmount { get; set; }
        public string TotalReleasedAPCount { get; set; }
        public string TotalReleasedAPAmount { get; set; }
        public string AlertUserIndicator { get; set; }
        public string RunString { get; set; }
        public int? VersionId { get; set; }

    }

    public class ProcessMonitorActionEntity : BaseEntity
    {
        public string ReportURL { get; set; }
        public string CalledMode { get; set; }
        public string ViewType { get; set; }
        public string CalledFrom { get; set; }
        public string ProductStr { get; set; }
        public string ProductId { get; set; }
        public string GuildString { get; set; }
        public string DayId { get; set; }
        public string RunId { get; set; }
        public string RunNumber { get; set; }
        public string VersionId { get; set; }
        public string R2MGroupCodeString { get; set; }
        public int SeqNo { get; set; }
        public string ReleaseDate { get; set; }
        public int ProcessMode { get; set; }
        public string ReportingGroup { get; set; }
        public int NextDayQueueCount { get; set; }
    }
    #endregion

    #region Process Monitor Offline 
    public class ProcessMonitorOfflineEntity : BaseEntity
    {
        public string Action { get; set; }
        public int? ActionCode { get; set; }        
        public string BatchStatus { get; set; }
        public string PeriodEnd { get; set; }
        public string ReportingDate { get; set; }
        public DateTime? ReleaseDate { get; set; }
        public string ReportingGroup { get; set; }
        public string PaymentType { get; set; }
        public string ObligationStatus { get; set; }
        public string CalcType { get; set; }
        public string Guilds { get; set; }
        public string MPMNumber { get; set; }
        public string SeriesTitle { get; set; }
        public string Season { get; set; }
        public string Episode { get; set; }
        public string Version { get; set; }
        public string MarketGroups { get; set; }
        public int? SubmittedCount { get; set; }
        public int? CompletedCount { get; set; }
        public string StartTime { get; set; }
        public string EndTime { get; set; }
        public string RequestedBy { get; set; }
        public DateTime? RequestDate { get; set; }
        public int? RequestId { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

}
