using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ContractGroupEntity : BaseEntity
    {
        public int? ContractGroupId { get; set; }
        public string ContractGroupName { get; set; }
    }
}
