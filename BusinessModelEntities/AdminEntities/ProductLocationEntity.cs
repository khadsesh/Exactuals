using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ProductLocationEntity : BaseEntity
    {
        public string PayTaxDescription { get; set; }
        public decimal DaysAtLocation { get; set; }
        public string PayTaxAbbreviation { get; set; }
        public string PayTaxCode { get; set; }
        public bool DefaultStIndex { get; set; }
        public int ProductId { get; set; }
        public string TaxArea { get; set; }
    }
}
