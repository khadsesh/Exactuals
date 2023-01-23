using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{

    public class SecurityTabBandEntity : BaseEntity
    {
        public int ChildId { get; set; }
        public string WindowTag { get; set; }
        public string WindowDescription { get; set; }
        public int WindowId { get; set; }        
        public string Status { get; set; }
        public int SystemCode { get; set; }
        public string TagLike { get; set; }
        public string NameLike { get; set; }
        public int? AssignWindowId { get; set; }
        public int? UnassignWindowId { get; set; }


    }
   
}

