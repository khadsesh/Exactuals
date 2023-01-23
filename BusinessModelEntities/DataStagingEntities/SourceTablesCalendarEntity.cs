using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    #region SourceTablesCalendar
    public class SourceTablesCalendarEntity : BaseEntity
    {
        public string CalendarSourceCode { get; set; }
        public string CalendarSourceDescription { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpireDate { get; set; }
        public bool ParisMappingIndicator { get; set; }
    }
    #endregion

    #region SourceTablesCalendarDay
    public class SourceTablesCalendarDayBase : BaseEntity
    {
        public int DayIdInt { get; set; }
        public string DayDescription { get; set; }
        public string ParisDescription { get; set; }
        public string DayId { get; set; }
        public int? ParisDayId { get; set; }
        public string EffectiveYear { get; set; }
    }

    public class SourceTablesCalendarDayEntity : SourceTablesCalendarDayBase
    {
        public string CalendarSourceCode { get; set; }
        public bool YearEndIndicator { get; set; }
        public bool YearEndCloseIndicator { get; set; }
        public bool HolidayFlagIndicator { get; set; }
        public bool QtrEndIndicator { get; set; }
        public bool QtrEndCloseIndicator { get; set; }
        public bool MonthEndIndicator { get; set; }
        public bool MonthEndCloseIndicator { get; set; }
        public bool WeekEndIndicator { get; set; }
        public bool WeekEndCloseIndicator { get; set; }
        public int YearId { get; set; }
        public int QtrId { get; set; }
        public int MonthId { get; set; }
        public int WeekId { get; set; }
    }
    #endregion
}