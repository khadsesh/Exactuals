using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesCustomerEntity : BaseEntity
    {
        public string DataOriginDescription { get; set; }
        public string OriginType { get; set; }
        public string MapIndicator { get; set; }
        public string DataOriginSourceCode { get; set; }
        public int DataOriginCode { get; set; }
        public string CustomerName { get; set; }
        public string CustomerNumber { get; set; }
        public string XrefEffectiveDate { get; set; }
        public string XrefExpireDate { get; set; }
        public string EffectiveDate { get; set; }
        public string GridIndicator { get; set; }
    }
}