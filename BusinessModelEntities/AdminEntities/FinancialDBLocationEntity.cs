using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialDBLocationEntity : BaseEntity
    {
        public string DbLocationCode { get; set; }
        public string DbLocationDescription { get; set; }
        public string TableName { get; set; }
        public string ColumnName { get; set; }
        public string UomCode { get; set; }
        public bool ValueIndex { get; set; }             
        public int TypeIndex { get; set; }
    }
}
