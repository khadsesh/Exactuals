using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class ReportsFeedStatusEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string SourceType { get; set; }
        public string CalenderSourceCode { get; set; }
        public string PeriodEndDayId { get; set; }
        public int? ScheduleId { get; set; }
        public int? SourceScheduleId { get; set; }
        public string LoadDate { get; set; }
        public decimal? TdsDollarAmount { get; set; }
        public decimal? ErrorDollarAmount { get; set; }
        public string SummedDate { get; set; }
        public string CurrentStatus { get; set; }
        public string FinalizeIndicator { get; set; }
        public string NoSourceIndicator { get; set; }
        public int? TdsRecCount { get; set; }
        public string FormatedPeriodEndDate { get; set; }
    }
}