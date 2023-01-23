using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class BatchReqListQueueViewStatusEntity : BaseEntity
    {
        public string StatementDescription { get; set; }
        public string LastEntryDate { get; set; }
        public string FirstEntryDate { get; set; }
        public string PreviousEntrydate { get; set; }
        public string CurrentItemCode { get; set; }
        public string DisplayDate { get; set; }
        public int? RequestId { get; set; }
        public int? Type { get; set; }
        public int? ProcessStatementId { get; set; }
        public int? GroupId { get; set; }
        public int? ContractId { get; set; }
        public string ContractDescription { get; set; }
        public int? StatementId { get; set; }
        public int? IterationCount { get; set; }
        public string TaskDescription1 { get; set; }
        public string CurrentStatus { get; set; }
        public int? StatementId2 { get; set; }
        public string TaskDescription2 { get; set; }
        public string CreatedDate2 { get; set; }
        public string ActualSubmitDate { get; set; }
        public string CompletedDate { get; set; }
        public int? Hours { get; set; }
        public int? Minutes { get; set; }
        public int? Seconds { get; set; }
        public int? ProcessTime { get; set; }
    }

    public class BatchReqListQueueViewLogEntity : BaseEntity
    {
        public string PartName { get; set; }
        public string StatementDesc { get; set; }
        public int? IterationNumber { get; set; }
        public string TaskDesc { get; set; }
        public string ItemCode { get; set; }
        public string ProcessTime { get; set; }
        public string CreatedTime { get; set; }
        public string DisplayTime { get; set; }
        public bool LastFiftyIndicator { get; set; }
        public bool ShowValidationIndicator { get; set; }
        public int? StatementCode { get; set; }
        public int RequestId { get; set; }
    }

    public class BatchReqListQueueViewErrorsEntity: BaseEntity
    {
        public int? RequestId { get; set; }
        public string Contract { get; set; }
        public string Statement { get; set; }
        public string MsgLeave { get; set; }
        public string ItemDescription { get; set; }
        public string ErrorMessge { get; set; }
        public string Comments { get; set; }
        public string ErrDate { get; set; }
        public int Mode { get; set; }
    }
}