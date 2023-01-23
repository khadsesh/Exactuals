using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class PictureAnalysisProductReportEntity : BaseEntity
    {
        public int RptId { get; set; }
        public int ProductId { get; set; }
        public string BeginPeriodEndDate { get; set; }
        public string EndPeriodEndDate { get; set; }
        public string Calculation { get; set; }
        public string Detail { get; set; }
        public bool WorkIndicator { get; set; }
        public string RptFilename { get; set; }
        public int CurrentPeriodIndicator { get; set; }
        public string RptCode { get; set; }
        public string SelectionIDs { get; set; }
        public string Filter { get; set; }
        public int BeginDayId { get; set; }
        public int EndDayId { get; set; }
        public bool SourceIndicator { get; set; }
        public bool IncludeRelatedIndicator { get; set; }
        public int? FilterId { get; set; }
    }

    public class SelectionNumberSearchEntity : BaseEntity
    {
        public string NoColumnName { get; set; }
        public string Selection { get; set; }
        public string Label { get; set; }
        public string SelectionTitle { get; set; }
        public string ProdLn{ get; set; }
        public string Package { get; set; }
        public int ProductId { get; set; }
        public string Date { get; set; }
    }
}