using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class AuditDSDrillDownEntity : BaseEntity
    {
        public int RequestId { get; set; }
        public string CompletedIndicator { get; set; }
        public string FileName { get; set; }
        public int? GroupId { get; set; }
        public int BeginDayId { get; set; }
        public int EndDayId { get; set; }
        public string SystemUserId { get; set; }
        public string UserMessage { get; set; }
        public string UserName { get; set; }
        public string SubmitDate { get; set; }
        public int? StmtId { get; set; }
        public string Obligation { get; set; }
        public string Statement { get; set; }
        public int? LastObligatedDayId { get; set; }
        public string Mode { get; set; }
        public string MPMNumber { get; set; }
        public bool ValidMPMNumber { get; set; }
        public string CharmSharepointURL { get; set; }
    }
}