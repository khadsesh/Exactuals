using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{

    public class SchedulingFeederSystemStatusBase : BaseEntity
    {
        public int? FrequencyCode { get; set; }
        public string CalenderSourceCode { get; set; }
    }

    public class SchedulingFeederSystemStatusEntity : SchedulingFeederSystemStatusBase
    {
        public int? FinancialIndicator { get; set; }
        public string SourceCode { get; set; }        
        public string FeederSystemCode { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public string Direction { get; set; }
        public string OldSourceCode { get; set; }
        public string OldFeederSystemCode { get; set; }
        public string OldCalenderSourceCode { get; set; }
        public string OldFrequency { get; set; }
        public string OldScheduleDate { get; set; }
        public List<FeederSystemStatusDetailEntity> FeederSystemStatusDetailList { get; set; }
        public string FormatedFromDate { get; set; }
        public string FormatedToDate { get; set; }
        public int? SourceScheduleId { get; set; }
        public int? ScheduleId { get; set; }
        public int? DayId { get; set; }
    }

    public class FeederSystemStatusDetailEntity : BaseEntity
    {
        public string SourceStatus { get; set; }
        public DateTime? StatusDateTime { get; set; }
        public DateTime? OrderByDate { get; set; }
    }

    public class SchedulingFeederSystemStatusGridModel : SchedulingFeederSystemStatusBase
    {
        public string SourceCode { get; set; }
        public string FeederSystemCode { get; set; }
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
        public int ScheduleDate { get; set; }
        public int SourceScheduleId { get; set; }
        public int ScheduleId { get; set; }
        public DateTime? CurrentStatusDate { get; set; }
    }


}
