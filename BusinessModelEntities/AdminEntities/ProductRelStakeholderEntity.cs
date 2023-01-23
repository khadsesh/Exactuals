using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ProductRelStakeholderEntity : BaseEntity
    {
        public int StakeholderRoleId { get; set; }
        public string StakeholderName { get; set; }
        public string Relation { get; set; }
        public string Module { get; set; }
        public string PayeeType { get; set; }
        public int Sort { get; set; }
        public int ProductId { get; set; }
    }
}
