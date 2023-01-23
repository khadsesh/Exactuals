using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class RouteQueueGridModel : RouteCommonEntity
    {
        public string ContractNumber { get; set; }
        public string GroupDesc { get; set; }
        public string Participant { get; set; }
        public string PartGroupTypeDesc { get; set; }
        public string FinancialStatus { get; set; }
        public string DueDate { get; set; }
        public string GracePeriod { get; set; }
        public string Status { get; set; }
        public string AssigendUser { get; set; }
        public string ActivityComment { get; set; }
        public string ApproverLevel { get; set; }
        public Boolean DoneIndicator { get; set; }
        public Boolean ReworkIndicator { get; set; }
        public Boolean ApproveIndicator { get; set; }
        public string RouteType { get; set; }
        public string ProcessWindowName { get; set; }
        public Boolean PopupIndicator { get; set; }
        public int? RouteActivityId { get; set; }
        public int? RouteId { get; set; }
        public int? SequenceNumber { get; set; }
        public string ColorIndicator { get; set; }
        public int? RouteControlId { get; set; }
        public int? SortIndicator { get; set; }
        public int? SortPriorIndicator { get; set; }
        public Boolean PriorFlag { get; set; }
        public string RouteDesc { get; set; }
        public Boolean BoldIndicator { get; set; }
        public Boolean HoldIndicator { get; set; }
        public Boolean PymtSummaryExistIndicator { get; set; }
        public string PymtSummaryFile { get; set; }
        public string FutColor { get; set; }
        public Boolean CurrentActivityIndicator { get; set; }
        public string SummStmtRptIndicator { get; set; }
        public string PriorityIndicator { get; set; }
        public string LitigationIndicator { get; set; }
        public string AuditIndicator { get; set; }
        public string EmailFileName { get; set; }
    }

    public class RouteQueueEntity : RouteCommonEntity
    {
        public int? FRoute { get; set; }
        public string SortOrder { get; set; }
        public Boolean DescIndicator { get; set; }
        public Boolean BackupIndicator { get; set; }
        public string ReasonTypeCode { get; set; }
        public string UpdateMode { get; set; }
        public string Comments { get; set; }
        public string ContractNumber { get; set; }
        public Boolean Sch1Indicator { get; set; }
        public Boolean ChildProductIndicator { get; set; }
        public Boolean ReconIndicator { get; set; }
        public Boolean AdjustmentIndicator { get; set; }
        public Boolean CalcStmtIndicator { get; set; }
        public Boolean TemplAnalysisIndicator { get; set; }
        public Boolean ForceRecalcIndicator { get; set; }
        public int? ProcessMode { get; set; }
        public int? RequestStatus { get; set; }
        public Boolean ResidualsCalcIndicator { get; set; }
        public Boolean HVActivityCalcIndicator { get; set; }
        public Boolean CostReconRptIndicator { get; set; }
        public Boolean DrilldownRptIndicator { get; set; }
        public Boolean PreloadRptdataIndicator { get; set; }
        public string BoldIndicatorValue { get; set; }
        public string CalledBy { get; set; }
        public string Button { get; set; }
        public string ContractPreparer { get; set; }
    }

    public class RouteQueueApprrovalStmtEntity : BaseEntity
    {
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public int? ProcessSeqNumber { get; set; }
        public int? StmtId { get; set; }
        public int? Nvalue { get; set; }
        public Boolean BreakevenIndicator { get; set; }
        public Boolean StmtFileIndicator { get; set; }
        public string StmtDesc { get; set; }
        public string NetGrossIndicatorValue { get; set; }
        public string ExcelFile { get; set; }
        public Boolean BoldIndicator { get; set; }
        public decimal ITDAmount { get; set; }
        public string Ultimate { get; set; }
        public string ColorIndicator { get; set; }
        public int? NewFileFormat { get; set; }
        public string CallMode { get; set; }
        public decimal? ContractPayableAmount { get; set; }
        public string FirstBreakIndicator { get; set; }
        public string FirstPaymentIndicator { get; set; }
        public string FirstStatementIndicator { get; set; }
        public string FirstConversionIndicator { get; set; }
        public string PriorityIndicator { get; set; }
        public string LitigationIndicator { get; set; }
        public string AuditIndicator { get; set; }
        public decimal? ITDPartcipationAmount { get; set; }
        public decimal? ITDUltimateAmount { get; set; }
    }

    public class RouteQueueHistoricPymtCheckEntity : BaseEntity
    {
        public int? GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public string CurrentActiveFrequency { get; set; }
        public decimal? SumOfTotalPaymentsInHistory { get; set; }
        public int? NumberOfMonthsInHistory { get; set; }
        public decimal? EquivalentMonthlyPayment { get; set; }
        public int? MonthsSinceLastPayment { get; set; }
        public decimal? CycleAverage { get; set; }
        public decimal? TolerancePct { get; set; }
        public decimal? PercentageTolerance { get; set; }
        public decimal? PercentageToleranceDollarAmount { get; set; }
        public decimal? CurrentPayment { get; set; }
        public string PercentageTolerancePassOrFail { get; set; }
        public decimal? MinimumPaymentFailOverrideAmount { get; set; }
        public string MinimumPaymentFailOverridePassOrFail { get; set; }
        public decimal? HighestPaymentInHistory { get; set; }
        public string HighestPaymentPeriodEnd { get; set; }
        public string PaymentLessThanHighestPaymentPassOrFail { get; set; }
        public string ParticipantHistoricPaymentCheck { get; set; }
    }
}