using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace DataAccessLayer.Participations.DBEntities
{
    public class StmtChangeCalculateReasonEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public string PeriodEndDateFormatted { get; set; }
        public int? SequenceNumber { get; set; }
        public bool UpdateIndicator { get; set; }
        public string Statement { get; set; }
        public string NetGrossIndicatorString { get; set; }
        public string PartDescription { get; set; }
        public string PreviouslyCalculated { get; set; }
        public string CalculateReason { get; set; }
        public string StmtFrequency { get; set; }
        public string GroupId { get; set; }
        public bool UnfinalizeIndicator { get; set; }
        public int? ReasonCodeValue { get; set; }
        public string ReasonCodeData { get; set; }
        public string UpdateString { get; set; }
        public bool ValidationResult { get; set; }
    }

    public class StmtChangeCalculateReasonValidateContractGroupEntity : BaseEntity
    {
        public string GroupId { get; set; }
        public int PeriodEndDate { get; set; }
        public string PeriodEndDateFormatted { get; set; }
        public int? ValidationStatus { get; set; }
        public string ValidationMessage { get; set; }
        public string RollbackComment { get; set; }
    }
}