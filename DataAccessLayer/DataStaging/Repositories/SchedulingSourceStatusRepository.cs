using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingSourceStatusRepository : GenericSPRepository<SchedulingSourceStatusGridModel, npc_sp_stg_getsrcst_StatusLstNw_Result>, ISchedulingSourceStatusRepository
    {
        public SchedulingSourceStatusRepository() : base(DataStagingProcNames.SchedulingSourceStatusRepository)
        {
        }

        protected override List<SchedulingSourceStatusGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrcst_StatusLstNw_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceStatusGridModel
                    {
                        SourceCode = a.source_cd,
                        FeederSystemCode = a.feeder_system_cd,
                        CalenderSourceCode = a.cal_source_cd,
                        Frequency = a.Frequency,
                        FormattedScheduleDate = a.schedule_Date,
                        SourceScheduleDateTime = a.source_schedule_date_time,
                        SourceType = a.SourceType,
                        CurrentStatus = a.CurrentStatus,
                        QuantityType = a.QuantityType,
                        ControlDollarAmount = a.control_dollar_amt,
                        ControlUnitAmount = a.control_unit_amt,
                        ControlCount = a.control_count,
                        ActualDollarAmount = a.actual_dollar_amt,
                        ActualUnitAmount = a.actual_unit_amt,
                        ActualCount = a.actual_count,
                        FailedDollarAmount = a.failed_dollar_amt,
                        FailedUnitAmount = a.failed_unit_amt,
                        FailedCount = a.failed_count,
                        SourceScheduleId = a.source_schedule_id,
                        ScheduleId = a.schedule_id,
                        ScheduleDate = a.day_id == 0 ? a.ScheduleDate : a.day_id,
                        FrequencyCode = a.Frequency_cd == 0 ? a.Freq_Cd : a.Frequency_cd,
                        CurrentStatusDate = a.created_dt,
                    }).ToList();
        }
    }

    public class SchedulingSourceStatusDetailRepository : GenericSPRepository<SchedulingSourceStatusEntity, npc_sp_stg_getsrcst_statusdetail_Result>, ISchedulingSourceStatusDetailRepository
    {
        public SchedulingSourceStatusDetailRepository() : base(DataStagingProcNames.SchedulingSourceStatusDetailRepository)
        {
        }

        protected override List<SchedulingSourceStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrcst_statusdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceStatusEntity
                    {
                        SourceStatus = a.SourceStatus,
                        StatusDateTime = a.StatusDateTime.HasValue ? a.StatusDateTime : null,
                        OrderbyDate = a.OrderbyDate
                    }).ToList();
        }
    }
}
