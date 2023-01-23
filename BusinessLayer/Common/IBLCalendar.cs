using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLCalendar
    {
        List<CalendarEntity> GetCalendarDetails(CalendarEntity SearchContext, ExceptionMessage message);
    }
}
