using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ResidualsEntities
{
    public class RevMatrixExtractReportEntity : BaseEntity
    {
        public string ToDate { get; set; }
        public string ReportParameter { get; set; }
    }
}