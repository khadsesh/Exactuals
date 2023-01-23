using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class StatementProcessStmtEntity : BaseEntity
    {
        public int ProcessStatementId { get; set; }
        public string NoColumnName1 { get; set; }
        public int ProcessSequenceNumber { get; set; }
        public int Calculate { get; set; }
        public string Statement { get; set; }
        public string ToDay { get; set; }
        public int? ProductId { get; set; }
        public string NetGrossIndicator { get; set; }
        public string ParticipantDescription { get; set; }
        public string PreviousCalculation { get; set; }
        public int ContractGroupId { get; set; }
        public string FromDay { get; set; }        
        public string ProductType { get; set; }
        public string FamilyTitle { get; set; }
        public string FamilyMPMNumber { get; set; }
        public string ProductMPMNumber { get; set; }
        public string EpisodeTitle { get; set; }
        public string EpisodeMPMNumber { get; set; }
        public int GroupId { get; set; }
        public string RequestId { get; set; }
        public string DayId { get; set; }
        public string UserId { get; set; }
        public int? DepartmentCode { get; set; }
        public bool Sch1Indicator { get; set; }
        public bool ProfIndicator { get; set; }
        public bool ReconIndicator { get; set; }
        public bool AdjustmentIndicator { get; set; }
        public bool CalculateStatementIndicator { get; set; }
        public bool TemplateAnalysisIndicator { get; set; }
        public bool ForceRecalculateIndicator { get; set; }
        public int ProcessMode { get; set; }
        public int RequestStatus { get; set; }
        public bool HoldIndicator { get; set; }
        public int Priority { get; set; }
        public string StatementString { get; set; }
        public bool ResidualsCalculateIndicator { get; set; }
        public bool PHVActivityCalculateIndicator { get; set; }
        public int? ContractTestProductId { get; set; }
        public string ContractTestDayId { get; set; }
        public bool ChildProductIndicator { get; set; }
        public bool CostReconReportIndicator { get; set; }
        public bool DrilldownReportIndicator { get; set; }
        public bool PreloadReportDataIndicator { get; set; }
        public string DataFromDayId { get; set; }
        public string ForPeriodDayId { get; set; }
        public int CalculationType { get; set; }
        public string CalculationTypeData { get; set; }
        public List<StatementProcessStmtProductEntity> StatementProcessStmtProductList { get; set; }        
    }

    public class StatementProcessStmtProductEntity : BaseEntity
    {       
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string DataFrom { get; set; }
        public string ForPeriod { get; set; }
        public string LastCalc { get; set; }
    }
}