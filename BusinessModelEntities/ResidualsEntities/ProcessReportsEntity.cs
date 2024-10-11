using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Process Reports Payments Extract
    public class ProcessReportsPymtsExtractEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string DateFrom { get; set; }
        public string DateTo { get; set; }
        public string DateType { get; set; }
        public string Guilds { get; set; }
        public string MarketGroups { get; set; }
        public string SearchProduct { get; set; }
        public string Statuses { get; set; }
        public string ReportingGroup { get; set; }
        public string CalcType { get; set; }
        public string Stakeholder { get; set; }
        public string CheckNumber { get; set; }
        public string Analysts { get; set; }
        public string FileName { get; set; }
        public string AdjustmentsOnly { get; set; }
        public string RequestId { get; set; }
        public string RequestDate { get; set; }
        public string VersionId { get; set; }
        public int? ProcessMode { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public class ProcessReportsPymtsExtractForSAGEntity : BaseEntity
    {
        public string DateFrom { get; set; }
        public string DateTo { get; set; }
        public string DateType { get; set; }
        public string Guilds { get; set; }
        public string MarketGroups { get; set; }
        public string SearchProduct { get; set; }
        public string Statuses { get; set; }
        public string ReportingGroup { get; set; }
        public string CalcType { get; set; }
        public string Stakeholder { get; set; }
        public string CheckNumber { get; set; }
        public string Analysts { get; set; }
        public string FileName { get; set; }
        public string AdjustmentsOnly { get; set; }
        public string RequestId { get; set; }
        public string RequestDate { get; set; }
        public string VersionId { get; set; }
    }
    #endregion

    #region Process Reports Forecasting Extract
    public class ProcessReportsForecastingExtractEntity : BaseEntity
    {
        public string ReportGroupString { get; set; }
        public string StatusString { get; set; }
        public string GuildString { get; set; }
        public string R2MGroupString { get; set; }
        public string DateTypeCode { get; set; }
        public string DateFromFormatted { get; set; }
        public string DateToFormatted { get; set; }
        public string LevelCode { get; set; }
        public bool BreakoutByR2MGroupIndicator { get; set; }
        public decimal? TaxRate { get; set; }
        public string RecipientCode { get; set; }
        public string Database { get; set; }
        public string ReportType { get; set; }
        public string ProductTypeCode { get; set; }
    }
    #endregion

    #region Process Reports Re-Bill Extract
    public class ProcessReportsReBillExtractEntity : BaseEntity
    {
        public int? PickInd { get; set; }
        public int? ProductId { get; set; }
        public string EpisodeNbr { get; set; }
        public string SeasonProductTitle { get; set; }
        public string ProductTitle { get; set; }
        public string PhotoDt { get; set; }
        public string ProductLevel { get; set; }
        public string AlphaCode { get; set; }
        public string DateFromFormatted { get; set; }
        public string DateToFormatted { get; set; }
        public string EmailRecipient { get; set; }
        public string DBName { get; set; }
        public string ProductStr { get; set; }
        public string R2MCode { get; set; }
        public decimal? TaxRate { get; set; }
    }
    #endregion

    #region Process Reports Estimating Extract
    public class ProcessReportsEstimatingExtractEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string SeriesAlphaCode { get; set; }
        public string RunR2MCode { get; set; }
        public int? RunFrom { get; set; }
        public int? RunTo { get; set; }
        public decimal? AvgContractRevEpisode { get; set; }
        public bool ForeignFreeLevelIndicator { get; set; }
        public bool BreakByGuild { get; set; }
        public string EmailRecipient { get; set; }
        public string ProductStr { get; set; }
    }
    #endregion

    #region Process Reports Audit Reports
    public class ProcessReportsAuditReportsEntity : BaseEntity
    {
        public int? CheckBoxAllowUpdate { get; set; }
        public int? RequestId { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string BeginDayId { get; set; }
        public string EndDayId { get; set; }
        public string ReportDesc { get; set; }
        public string ReportsType { get; set; }
        public string RunDateAndTime { get; set; }
        public int? AuditReqId { get; set; }
        public string EpisodeNbr { get; set; }
        public string SeasonYear { get; set; }
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string PeriodEndingFormatted { get; set; }
        public string ProductTypeCode { get; set; }
        public string ProductStr { get; set; }
        public bool? BreakoutIndicator { get; set; }
        public int? EmailIndicator { get; set; }
        public string RecipientCode { get; set; }
        public string DBName { get; set; }
        public string RequestIdStr { get; set; }
        public bool BreakByTerrIndicator { get; set; }
        public string CalledValue { get; set; }
        public string AuditReqIdStr { get; set; }
        public string RunDateFormatted { get; set; }
        public ProcessReportsAuditReportsRevenueExpenseEntity ProcessReportsAuditReportsRevenueExpenseEntity { get; set; }
    }

    public class ProcessReportsAuditReportsRevenueExpenseEntity : ProcessReportsAuditReportsEntity
    {
        public string RunDate { get; set; }
        public string PeriodFromDate { get; set; }
        public string PeriodToDate { get; set; }
        public string RevExpSort { get; set; }
        public string DataLevelIndicator { get; set; }
        public string DataSourceIndicator { get; set; }
        public string SourceCode { get; set; }
        public string DistChannel { get; set; }
        public string SelectionId { get; set; }
        public string ItemCode { get; set; }
        public string R2MCode { get; set; }
        public string TerritoryCode { get; set; }
        public string PeriodFromAmount { get; set; }
        public string PeriodTAmount { get; set; }
        public string DifferenceAmount { get; set; }
    }
    #endregion

    #region Process Reports EP/Paris Payment Comparison
    public class ProcessReportsEPParisPaymentComparisonEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string RecipientCode { get; set; }
    }
    #endregion

    #region Process Reports Pension Extract
    public class ProcessReportsPensionExtractEntity : BaseEntity
    {
        public string PeriodEndDateFormatted { get; set; }
        public string PensionExtractStr { get; set; }
    }
    #endregion

    #region Process Reports Residuals Status
    public class ProcessReportsResidualsStatusEntity : BaseEntity
    {
        public string CompanyCode { get; set; }
        public string ERAProductTypeCode { get; set; }
        public int? ObligationCode { get; set; }
        public string RecipientCode { get; set; }
    }
    #endregion

    #region Process Reports Obligation Detail Extract
    public class ProcessReportsObligationDetailExtractEntity : BaseEntity
    {
        public string DateFrom { get; set; }
        public string DateTo { get; set; }
        public string PeriodEnd { get; set; }
        public string ReportingDate { get; set; }
        public string Guilds { get; set; }
        public string MarketGroups { get; set; }
        public string SearchProduct { get; set; }
        public string Statuses { get; set; }
        public string ReportingGroup { get; set; }
        public string CalcType { get; set; }
        public string Analysts { get; set; }
        public string Filename { get; set; }
        public string RequestId { get; set; }
        public string RequestDate { get; set; }
        public string VersionId { get; set; }
        public int? ProcessMode { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public class ProcessReportsTalentAdvanceExtractEntity : BaseEntity
    {
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public string DateType { get; set; }
        public string Guilds { get; set; }
        public string MarketGroups { get; set; }
        public string SearchProduct { get; set; }
        public string AdvanceType { get; set; }
        public string ReportingGroup { get; set; }
        public string CalcType { get; set; }
        public string MadeForMarket { get; set; }
        public string Stakeholder { get; set; }
        public string CheckNumber { get; set; }
        public string Analysts { get; set; }
        public string Filename { get; set; }
        public int? RequestId { get; set; }
        public DateTime? RequestDate { get; set; }
        public string VersionId { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public class ProcessReportsGuildRevenueExtractEntity : BaseEntity
    {
        public string PeriodEndFrom { get; set; }
        public string PeriodEndTo { get; set; }
        public string Guilds { get; set; }
        public string MarketGroups { get; set; }
        public string SearchProduct { get; set; }
        public string ReportingGroup { get; set; }
        public string Filename { get; set; }
        public string RequestId { get; set; }
        public string RequestDate { get; set; }
        public int? ProcessMode { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

    #region Process Reports SAP Payment Request Extract
    public class ProcessReportsSAPPaymentRequestExtractEntity : BaseEntity
    {
        public string PeriodEnd { get; set; }        
        public string Filename { get; set; }
        public string RequestId { get; set; }
        public string RequestDate { get; set; }
        public int? ProcessMode { get; set; }
        public string ReportParam { get; set; }
    }
    #endregion

}