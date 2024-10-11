using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class BatchRequestModifyQueueEntity : BaseEntity
    {
        public int? Position { get; set; }
        public string RequestIdFormat { get; set; }
        public string Title { get; set; }
        public string DayDt { get; set; }
        //public string CreatedDt { get; set; }
        //public string CreatedBy { get; set; }
        public string StatusDesc { get; set; }
        public string Comments { get; set; }
        public string ProcessTime { get; set; }
        public int? RequestId { get; set; }
        public int? RequestPriority { get; set; }
        public int? Priority { get; set; }
        public int? TempPriority { get; set; }
        public bool HoldInd { get; set; }
        public string ActualSubmitDate { get; set; }
        public string CompletedDate { get; set; }
        public int? GroupId { get; set; }
        public string ProcessMode { get; set; }
        public int? DeptartmentCode { get; set; }
        public int? ProductId { get; set; }
        public string DayId { get; set; }
        public string UserId { get; set; }
        public int? ProcessStatus { get; set; }
        public string RequestDateId { get; set; }
        public int? DisplayAll { get; set; }
        public string Mode { get; set; }
        public int? Sch1Indicator { get; set; }
        public int? ProfIndicator { get; set; }
        public int? ReconIndicator { get; set; }
        public int? AdjIndicator { get; set; }
        public int? CalcStmtIndicator { get; set; }
        public int? TemplAnalysisIndicator { get; set; }
        public int? ForceRecalcIndicator { get; set; }
        public int? HoldIndicator { get; set; }
        public string StmtStr { get; set; }
        public int? ResidualsCalcIndicator { get; set; }
        public int? HVactivityCalcIndicator { get; set; }
        public int? ContractTestProductId { get; set; }
        public string ContractTestDayId { get; set; }
        public int? ChildProdIndicator { get; set; }
        public int? CostReconRptIndicator { get; set; }
        public int? DrilldownRptIndicator { get; set; }
        public int? PreloadRptdataIndicator { get; set; }
        public string RequestListStr { get; set; }
        public string currentUser { get; set; }
        public string PositionStr { get; set; }
    }
}