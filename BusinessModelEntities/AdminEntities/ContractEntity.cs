using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ContractEntity: BaseEntity
    {
        public int? ParticipantDeptId { get; set; }
        public int? ContractGroupId { get; set; }
        public string ContractGroupName { get; set; }
        public int? StakeHolderId { get; set; }
        public int? StakeHolderRoleId { get; set; }
        public string SelectedRoles { get; set; }
        public int? JobCategoryId { get; set; }
        public string JobCategoryName { get; set; }
        public int? GroupTypeId { get; set; }
        public string GroupTypeName { get; set; }
        public string StakeHolderName { get; set; }
        public int? ContractId { get; set; }
        public string ContractName { get; set; }
        public string ContractNumber { get; set; }
        public string RoleType { get; set; }
    }
}
