using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.CommonEntity
{
    public class CalendarEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string Frequency { get; set; }
        public string Period { get; set; }
        public DateTime CalendarDate { get; set; }
        public string DayDescription { get; set; }

    }
}
