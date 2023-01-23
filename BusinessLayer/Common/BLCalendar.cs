using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public class BLCalendar : IBLCalendar
    {
        private readonly ICalendarRepository _calendarRepository;
       
        public BLCalendar(ICalendarRepository calendarRepository)
        {
            _calendarRepository = calendarRepository;           
        }
        public List<CalendarEntity> GetCalendarDetails(CalendarEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PCal_Src_Cd = searchContext.SourceCode,
                @PCal_Freq_Cd = searchContext.Frequency,
                @PStart_Cal_Day = searchContext.Period
            };
            MainViewModel<CalendarEntity> objModelData = _calendarRepository.GetSPData(objparams, true, message);
            return objModelData.EntityList;
        }
    }
}
