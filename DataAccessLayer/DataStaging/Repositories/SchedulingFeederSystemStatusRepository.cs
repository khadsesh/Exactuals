using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingFeederSystemStatusRepository : GenericSPRepository<SchedulingFeederSystemStatusGridModel, npc_sp_stg_getsrcst_StatusLstNw_Result>, ISchedulingFeederSystemStatusRepository
    {
        public SchedulingFeederSystemStatusRepository() : base(DataStagingProcNames.SchedulingFeederSystemStatusRepository)
        {
        }
        
        protected override List<SchedulingFeederSystemStatusGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrcst_StatusLstNw_Result> spResult)
        {
            List<SchedulingFeederSystemStatusGridModel> objSchedulingSourceStatusDetailList = new List<SchedulingFeederSystemStatusGridModel>();
            objSchedulingSourceStatusDetailList = (from a in spResult
                                                   select new SchedulingFeederSystemStatusGridModel
                                                   {
                                                       SourceCode = a.source_cd,
                                                       FeederSystemCode = a.feeder_system_cd,
                                                       CalenderSourceCode = a.cal_source_cd,
                                                       Frequency = a.Frequency,
                                                       FormattedScheduleDate = a.schedule_Date,
                                                       SourceScheduleDateTime = a.source_schedule_date_time,
                                                       SourceType = a.SourceType,
                                                       CurrentStatus = a.CurrentStatus,
                                                       CurrentStatusDate = a.created_dt,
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
                                                   }).ToList();
            return objSchedulingSourceStatusDetailList;
        }
    }
    
    public class SchedulingFeederSystemStatusDetailRepository : GenericSPRepository<FeederSystemStatusDetailEntity, npc_sp_stg_getsrcst_statusdetail_Result>, ISchedulingFeederSystemStatusDetailRepository
    {
        public SchedulingFeederSystemStatusDetailRepository() : base(DataStagingProcNames.SchedulingFeederSystemStatusDetailRepository)
        {
        }

        protected override List<FeederSystemStatusDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrcst_statusdetail_Result> spResult)
        {
            List<FeederSystemStatusDetailEntity> objFeederSystemStatusDetailEntity = new List<FeederSystemStatusDetailEntity>();
            objFeederSystemStatusDetailEntity = (from a in spResult
                                                   select new FeederSystemStatusDetailEntity
                                                   {
                                                       SourceStatus = a.SourceStatus,
                                                       StatusDateTime = a.StatusDateTime,
                                                       OrderByDate = a.OrderbyDate
                                                   }).ToList();
            return objFeederSystemStatusDetailEntity;
        }
    }

}
