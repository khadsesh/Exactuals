using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface ICalendarRepository: IGenericSPRepository<CalendarEntity, npc_sp_stg_getsrc_caldate_Result> { };
   
}
