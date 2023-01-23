using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderEmailEntity : BaseEntity
    {
        public bool? DefaultIndicator { get; set; }
        public int? StakeholderId { get; set; }
        public int? StakeholderRoleId { get; set; }
        public int? StakeholderRoleCode { get; set; }
        public int? EmailId { get; set; }
        public string EmailAddress { get; set; }
        public string EmailType { get; set; }
        public string Check { get; set; }
        public int? RoleCode { get; set; }
        public int? SystemCode { get; set; }
        public int OldRoleId { get; set; }

    }
}
