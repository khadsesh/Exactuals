using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingSourceStatus : IBLSchedulingSourceStatus
    {
        private readonly ISchedulingSourceStatusRepository _SchedulingSourceStatusRepo;
        private readonly ISchedulingSourceStatusDetailRepository _SchedulingSourceStatusDetailRepo;

        public BLSchedulingSourceStatus(ISchedulingSourceStatusRepository SchedulingSourceStatusRepo, ISchedulingSourceStatusDetailRepository SchedulingSourceStatusDetailRepo)
        {
            _SchedulingSourceStatusRepo = SchedulingSourceStatusRepo;
            _SchedulingSourceStatusDetailRepo = SchedulingSourceStatusDetailRepo;
        }

        public List<SchedulingSourceStatusGridModel> GetSchedulingSourceStatusItem(SchedulingSourceStatusSearchEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfinancial_ind = searchContext.FinancialIndicator == 2 ? null : searchContext.FinancialIndicator,
                @Psource_cd = searchContext.SourceCode,
                @Pfrequency_cd = searchContext.FrequencyCode == 0 ? null : searchContext.FrequencyCode,
                @Pcal_source_cd = DBNull.Value,
                @Pfeeder_system_cd = DBNull.Value,
                @PStartDate = searchContext.FormattedFromDate,
                @PEndDate = searchContext.FormattedToDate,
                @PDir = searchContext.Direction,
                @POld_source_cd = searchContext.OldSourceCode,
                @POld_FdrSys_cd = searchContext.OldFeederSystemCode,
                @POld_CalSrc_cd = searchContext.OldCalenderSourceCode,
                @POld_frequency = searchContext.OldFrequency,
                @POld_schedule_dt = searchContext.OldScheduleDate,
                @PDebug = 0
            };
            MainViewModel<SchedulingSourceStatusGridModel> ModelData = _SchedulingSourceStatusRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public List<SchedulingSourceStatusEntity> GetSchedulingSourceStatusDetailItem(SchedulingSourceStatusEntity searchContext, ExceptionMessage message)
        {

            if (searchContext.SourceScheduleId > 0)
            {
                searchContext.ScheduleId = null;
                searchContext.SourceCode = null;
                searchContext.ScheduleDate = null;
            }
            else if (searchContext.ScheduleId > 0)
            {
                searchContext.SourceScheduleId = null;
                searchContext.SourceCode = null;
                searchContext.ScheduleDate = null;
            }
            else
            {
                searchContext.SourceScheduleId = null;
                searchContext.ScheduleId = null;
            }
            object objparams = new
            {
                @Psource_schedule_id = searchContext.SourceScheduleId == 0 ? null : searchContext.SourceScheduleId,
                @Pschedule_id = searchContext.ScheduleId == 0 ? null : searchContext.ScheduleId,
                @Psource_cd = searchContext.SourceCode,               
                @Pday_id = searchContext.ScheduleDate == 0 ? null : searchContext.ScheduleDate,
                @PDebug = 0
            };
            MainViewModel<SchedulingSourceStatusEntity> ModelData = _SchedulingSourceStatusDetailRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }
    }
}
