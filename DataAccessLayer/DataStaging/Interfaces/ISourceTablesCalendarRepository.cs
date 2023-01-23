using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesCalendarRepository : IGenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_getcal_callist_Result> { }
    public interface ISourceTablesCalendarDetailRepository : IGenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_getcal_caldetail_Result> { }
    public interface ISourceTablesCalendarAUDRepository : IGenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_updcal_caldetail_Result> { }
    public interface ISourceTablesCalendarDayRepository : IGenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_getcal_daylist_Result> { }
    public interface ISourceTablesCalendarDayDetailRepository : IGenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_getcal_daydetail_Result> { }
    public interface ISourceTablesCalendarDayAUDRepository : IGenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_updcal_daydetail_Result> { }
}