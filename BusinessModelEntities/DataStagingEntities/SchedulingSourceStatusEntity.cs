using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SourceStatusCommonFields : BaseEntity
    {
        public Nullable<int> SourceScheduleId { get; set; }
        public Nullable<int> ScheduleId { get; set; }
        public string SourceCode { get; set; }
        public Nullable<int> DayId { get; set; }
        public Nullable<int> ScheduleDate { get; set; }
    }

    public class SchedulingSourceStatusSearchEntity : BaseEntity
    {
        public Nullable<int> FinancialIndicator { get; set; }
        public Nullable<int> FrequencyCode { get; set; }
        public Nullable<DateTime> FromDate { get; set; }
        public Nullable<DateTime> ToDate { get; set; }
        public string FormattedFromDate { get; set; }
        public string FormattedToDate { get; set; }
        public string OldSourceCode { get; set; }
        public string OldFeederSystemCode { get; set; }
        public string OldCalenderSourceCode { get; set; }
        public int OldFrequency { get; set; }
        public string OldScheduleDate { get; set; }
        public string Direction { get; set; }
        public string SourceCode { get; set; }
    }

    public class SchedulingSourceStatusGridModel : SourceStatusCommonFields
    {
        public string FeederSystemCode { get; set; }
        public string CalenderSourceCode { get; set; }
        public string Frequency { get; set; }
        public string FormattedScheduleDate { get; set; }
        public DateTime? SourceScheduleDateTime { get; set; }
        public string SourceType { get; set; }
        public string CurrentStatus { get; set; }
        public string QuantityType { get; set; }
        public float ControlDollarAmount { get; set; }
        public float ControlUnitAmount { get; set; }
        public int ControlCount { get; set; }
        public float ActualDollarAmount { get; set; }
        public float ActualUnitAmount { get; set; }
        public int ActualCount { get; set; }
        public float FailedDollarAmount { get; set; }
        public float FailedUnitAmount { get; set; }
        public int FailedCount { get; set; }
        public int FrequencyCode { get; set; }
        public DateTime? CurrentStatusDate { get; set; }
    }

    public class SchedulingSourceStatusEntity : SourceStatusCommonFields
    {
        public string SourceStatus { get; set; }
        public Nullable<DateTime> StatusDateTime { get; set; }
        public Nullable<DateTime> OrderbyDate { get; set; }
    }
}
