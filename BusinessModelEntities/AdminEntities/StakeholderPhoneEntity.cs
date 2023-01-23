using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeholderPhoneEntity : BaseEntity
    {
        public int PhoneTypeId { get; set; }
        public string DomesticPhoneNumber { get; set; }
        public string ForeignPhoneNumber { get; set; }
        public int PhoneId { get; set; }
        public Boolean DomesticIndicator { get; set; }
        public bool DefaultIndicator { get; set; }
        public int? StakeholderId { get; set; }
        public int? StakeholderRoleId { get; set; }
        public string Check { get; set; }
        public int? StakeholderRoleDes { get; set; }
        public int? OldRoleId { get; set; }

        public string PhoneType { get; set; }        
    }
}
