using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class CodesMarketGroupEntity : BaseEntity
    {
        public string R2mGroupCode { get; set; }
        public string R2mGroupDescription { get; set; }
        public string R2mCode { get; set; }
        public string R2mDescription { get; set; }
        public string SelectedIndicator { get; set; }
        public string Status { get; set; }
        public string AssignMarketCode { get; set; }
        public string UnAssignMarketCode { get; set; }
    }
}
