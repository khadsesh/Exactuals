using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class ReportsFeedStatusRepository : GenericSPRepository<ReportsFeedStatusEntity, npc_sp_stg_getrpt_source_feed_status_Result>, IReportsFeedStatusRepository
    {
        public ReportsFeedStatusRepository() : base(DataStagingProcNames.ReportsFeedStatusRepository)
        {
        }

        protected override List<ReportsFeedStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getrpt_source_feed_status_Result> spResult)
        {
            return (from a in spResult
                    select new ReportsFeedStatusEntity
                    {
                        SourceCode = a.source_cd,
                        SourceType = a.source_type,
                        CalenderSourceCode = a.cal_source_cd,
                        PeriodEndDayId = a.period_end_day_id,
                        ScheduleId = a.schedule_id,
                        SourceScheduleId = a.SRC_SCH_ID,
                        LoadDate = a.load_dt,
                        TdsDollarAmount = a.tds_dollar_amt,
                        ErrorDollarAmount = a.error_dollar_amt,
                        SummedDate = a.sum_dt,
                        CurrentStatus = a.current_status,
                        FinalizeIndicator = a.finalize_ind,
                        NoSourceIndicator = a.no_source_ind,
                        TdsRecCount = a.tds_rec_count
                    }).ToList();
        }
    }
}