using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialTblsLangCodesEntity : BaseEntity
    {
        public string LangCd { get; set; }
        public string LangNm { get; set; }
        public string Action { get; set; }
    }
}
