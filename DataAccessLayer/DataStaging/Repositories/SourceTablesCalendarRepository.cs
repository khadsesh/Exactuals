using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    #region Source Tables Calendar
    public class SourceTablesCalendarRepository : GenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_getcal_callist_Result>, ISourceTablesCalendarRepository
    {
        public SourceTablesCalendarRepository() : base(DataStagingProcNames.SourceTablesCalendarRepository)
        {
        }

        protected override List<SourceTablesCalendarEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getcal_callist_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCalendarEntity
                    {
                      CalendarSourceCode = a.cal_source_cd,
                      CalendarSourceDescription = a.cal_source_desc,
                      EffectiveDate = a.eff_dt,
                      ExpireDate = a.exp_dt,
                      ParisMappingIndicator = a.paris_mapping_req_ind
                    }).ToList();
        }
    }

    public class SourceTablesCalendarDetailRepository : GenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_getcal_caldetail_Result>, ISourceTablesCalendarDetailRepository
    {
        public SourceTablesCalendarDetailRepository() : base(DataStagingProcNames.SourceTablesCalendarDetailRepository)
        {
        }

        protected override List<SourceTablesCalendarEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getcal_caldetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCalendarEntity
                    {
                        CalendarSourceCode = a.cal_source_cd,
                        CalendarSourceDescription = a.cal_source_desc,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt,
                        ParisMappingIndicator = a.paris_mapping_req_ind,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SourceTablesCalendarAUDRepository : GenericSPRepository<SourceTablesCalendarEntity, npc_sp_stg_updcal_caldetail_Result>, ISourceTablesCalendarAUDRepository
    {
        public SourceTablesCalendarAUDRepository() : base(DataStagingProcNames.SourceTablesCalendarAUDRepository)
        {
        }
    }
    #endregion

    #region Source Tables Calendar Day
    public class SourceTablesCalendarDayRepository : GenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_getcal_daylist_Result>, ISourceTablesCalendarDayRepository
    {
        public SourceTablesCalendarDayRepository() : base(DataStagingProcNames.SourceTablesCalendarDayRepository)
        {
        }

        protected override List<SourceTablesCalendarDayEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getcal_daylist_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCalendarDayEntity
                    {
                        DayIdInt  = a.day_id, 
                        DayId = a.dayid,
                        DayDescription = a.day_desc,                        
                        ParisDayId = a.paris_day_id,
                        ParisDescription = a.paris_desc
                    }).ToList();
        }
    }
    
    public class SourceTablesCalendarDayDetailRepository : GenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_getcal_daydetail_Result>, ISourceTablesCalendarDayDetailRepository
    {
        public SourceTablesCalendarDayDetailRepository() : base(DataStagingProcNames.SourceTablesCalendarDayDetailRepository)
        {
        }

        protected override List<SourceTablesCalendarDayEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getcal_daydetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCalendarDayEntity
                    {
                        DayId = a.dayid,
                        DayIdInt = a.day_id,
                        ParisDayId = a.paris_day_id,
                        ParisDescription = a.paris_desc,
                        DayDescription = a.day_desc,
                        YearEndIndicator = a.year_end_ind,
                        YearEndCloseIndicator = a.year_end_close_ind,
                        HolidayFlagIndicator = a.holiday_ind,
                        QtrEndIndicator = a.qtr_end_ind,
                        QtrEndCloseIndicator = a.qtr_end_close_ind,
                        MonthEndIndicator = a.month_end_ind,
                        MonthEndCloseIndicator = a.mth_end_close_ind,
                        WeekEndIndicator = a.week_end_ind,
                        WeekEndCloseIndicator = a.week_end_close_ind,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SourceTablesCalendarDayAUDRepository : GenericSPRepository<SourceTablesCalendarDayEntity, npc_sp_stg_updcal_daydetail_Result>, ISourceTablesCalendarDayAUDRepository
    {
        public SourceTablesCalendarDayAUDRepository() : base(DataStagingProcNames.SourceTablesCalendarDayAUDRepository)
        {
        }
    }
    #endregion
}