using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class BatchRequestsRequestEntity : BaseEntity
    {
        public string ReqId { get; set; }
        public int? GroupId { get; set; }
        public string PeriodDateFormatted { get; set; }
        public string UserId { get; set; }
        public int? ParticipationSectionCode { get; set; }
        public int? ProductId { get; set; }
        public bool ProductReportIndicator { get; set; }
        public bool ProfIndicator { get; set; }
        public bool DataStagingReconcilationIndicator { get; set; }
        public bool AdjustmentIndicator { get; set; }
        public bool CalcStmtIndicator { get; set; }
        public bool TemplAnalysisIndicator { get; set; }
        public bool ForceRecalcIndicator { get; set; }
        public int? ProcessMode { get; set; }
        public int? ReasonCode { get; set; }
        public bool HoldIndicator { get; set; }
        public int? Priority { get; set; }
        public string StmtStr { get; set; }
        public bool ResidualsCalcIndicator { get; set; }
        public bool HVActivityCalcIndicator { get; set; }
        public int? ContractTestProductId { get; set; }
        public string ContractTestDayId { get; set; }
        public bool IncludeRelatedProdIndicator { get; set; }
        public bool ReconcilationReportIndicator { get; set; }
        public bool DrilldownReportIndicator { get; set; }
        public bool StatementPackageReportIndicator { get; set; }
    }
}
