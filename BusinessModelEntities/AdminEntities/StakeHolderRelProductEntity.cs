using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderRelProductEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string Relation { get; set; }
        public string Module { get; set; }
        public string ProductType { get; set; }
        public string PayeeType { get; set; }
        public string Family { get; set; }
        public string Product { get; set; }
        public string Issue { get; set; }
        public int? ApplicationId { get; set; }
        public int? StakeHolderRoleId { get; set; }
        public int? StakeHolderId { get; set; }       
        
    }
}
