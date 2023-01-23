using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ApprovalQueueUserListEntity : BaseEntity
    {
        public string SystemUserId { get; set; }
        public string FullName { get; set; }
    }

   
}

