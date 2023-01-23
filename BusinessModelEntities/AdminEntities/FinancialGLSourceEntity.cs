using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialGLSourceEntity : BaseEntity
    {
        public string GLSourceCode { get; set; }
        public string GLSourceDescription {get;set;}
        public string TableColumn { get; set; }
        public string FormattedEffectiveDate { get; set; }
        public string FormattedExpirationDate { get; set; }
        public int RecentIndicator { get; set; }
    }
}
