using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    public class DataStagingConsoleBase : BaseEntity
    {
        public string SourceCode { get; set; }
    }
    public class DataStagingConsoleEntity : DataStagingConsoleBase
    {
        public DataStagingConsoleEntity()
        {
            DataStagingRequestStatusErrorEntity = new DataStagingRequestStatusErrorEntity();
        }
        public string LoadIndicator { get; set; }
        public string FormatedPeriodEndDate { get; set; }
        public Nullable<int> ScheduleId { get; set; }
        public Nullable<int> SourceScheduleId { get; set; }
        public string CalenderSourceCode { get; set; }
        public Nullable<int> DayId { get; set; }
        public string FilesReady { get; set; }
        public string RequestStatus { get; set; }
        public Nullable<int> RequestId { get; set; }
        public Nullable<bool> RunRevenueMatrix { get; set; }
        public string AcceptIndicator { get; set; }
        public string ConvertDate { get; set; }
        public string ConvertIndicator { get; set; }
        public string CurrentStatus { get; set; }
        public int? DisplayScheduleId { get; set; }
        public int? DisplaySourceScheduleId { get; set; }
        public float? ErrorAmount { get; set; }
        public int? ErrorRecordCount { get; set; }
        public string ErrorReprocIndicator { get; set; }
        public string FinalizeIndicator { get; set; }
        public string LoadDate { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string ReSumIndicator { get; set; }
        public string SourceStatus { get; set; }
        public string SumDate { get; set; }
        public decimal? TempdsAmount { get; set; }
        public string UnloadIndicator { get; set; }
        public string ValidRecordCount { get; set; }
        public int? PeriodEndDayId { get; set; }
        public int? ActionTaskId { get; set; }
        public int? SourceTypeCode { get; set; }
        public DataStagingConsoleUpdateEntity DataStagingConsoleUpdateEntity { get; set; }
        public DataStagingRequestStatusErrorEntity DataStagingRequestStatusErrorEntity { get; set; }
    }
    public class DataStagingConsoleClosePeriodEntity : DataStagingConsoleBase
    {
        public System.DateTime RunDate { get; set; }
        public Nullable<decimal> SummedAmount { get; set; }
        public Nullable<bool> RequiredForPeriodClose { get; set; }
        public int? PeriodEndDayId { get; set; }

    }
    public class DataStagingConsoleUpdateEntity : BaseEntity
    {
        public int? PeriodEndDayId { get; set; }
        public int? ActionTaskId { get; set; }
        public bool ProcessMode { get; set; }
        public string DetailRowString { get; set; }
        public int? RollForwardDayId { get; set; }
    }
    public class DataStagingConsoleClosePeriodUpdateEntity : BaseEntity
    {
        public int? PeriodEndDayId { get; set; }
    }
    public class DataStagingConsoleCheckDependencyEntity : DataStagingConsoleBase
    {
        public string DefinitionSourceCode { get; set; }
    }

    public class DataStagingConsoleRollForwardDetailEntity : BaseEntity
    {
        public string FromPeriodEndDate { get; set; }
        public Nullable<int> NextMonthDayId { get; set; }
        public string NextMonthEndDate { get; set; }
        public Nullable<int> NextQuaterDayId { get; set; }
        public string NextQuaterEndDate { get; set; }
        public string DisableQuarterEndIndicator { get; set; }
        public int? DayId { get; set; }
    }
}
