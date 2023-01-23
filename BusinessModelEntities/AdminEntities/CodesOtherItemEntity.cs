using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class CodesOtherItemEntity:BaseEntity
    {
        public string ItemCode { get; set; }
        public string ItemDescription { get; set; }
        public string Expression { get; set; }
        public string ItemCategory { get; set; }  
        public string ParentItemCode { get; set; }        
        public string ParentLevelNumber { get; set; }        
        public string EventCode { get; set; }
        public Nullable<int> ExpressionId { get; set; }
        public Nullable<int> ItemCategoryCode { get; set; }
        public string UnitOfMeasurementCode { get; set; }
        public Boolean AutoIndicator { get; set; }
        public string DConstant { get; set; }
        public string SConstant { get; set; }
        public Nullable<decimal> NConstant { get; set; }
        public string Type { get; set; }
        public string ItemString { get; set; }
        public string ExpressionIndicator { get; set; }
       
    }
}
