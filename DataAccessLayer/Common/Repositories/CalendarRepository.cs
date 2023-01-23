using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Common.Repositories
{
    public class CalendarRepository : GenericSPRepository<CalendarEntity, npc_sp_stg_getsrc_caldate_Result>, ICalendarRepository
    {
        public CalendarRepository() : base(CommonProcNames.CalendarListRepository)
        {

        }
        protected override List<CalendarEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_caldate_Result> spResult)
        {
            List<CalendarEntity> objResultList = new List<CalendarEntity>();
            objResultList = (from a in spResult
                             select new CalendarEntity
                             {
                                 SourceCode = a.cal_source_cd,
                                 Frequency = a.cal_freq,
                                 Period = a.cal_day,
                                 CalendarDate = a.cal_date,
                                 DayDescription = a.day_desc
                             }).ToList();
            return objResultList;
        }

    }
}
