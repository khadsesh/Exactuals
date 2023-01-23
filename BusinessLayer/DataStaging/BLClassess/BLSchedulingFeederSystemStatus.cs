using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingFeederSystemStatus : IBLSchedulingFeederSystemStatus
    {
        private readonly ISchedulingFeederSystemStatusRepository _SchedulingFeederSystemStatusRepo;
        private readonly ISchedulingFeederSystemStatusDetailRepository _SchedulingFeederSystemStatusDetailRepo;

        public BLSchedulingFeederSystemStatus
            (
            ISchedulingFeederSystemStatusRepository SchedulingFeederSystemStatusRepo,
            ISchedulingFeederSystemStatusDetailRepository SchedulingFeederSystemStatusDetailRepo
            )
        {
            _SchedulingFeederSystemStatusRepo = SchedulingFeederSystemStatusRepo;
            _SchedulingFeederSystemStatusDetailRepo = SchedulingFeederSystemStatusDetailRepo;
        }

        public List<SchedulingFeederSystemStatusGridModel> GetSchedulingFeederSystemList(SchedulingFeederSystemStatusEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfinancial_ind = searchContext.FinancialIndicator,
                @Psource_cd = DBNull.Value,
                @Pfrequency_cd = searchContext.FrequencyCode,
                @Pcal_source_cd = searchContext.CalenderSourceCode,
                @Pfeeder_system_cd = searchContext.FeederSystemCode,
                @PStartDate = searchContext.FormatedFromDate,
                @PEndDate = searchContext.FormatedToDate,
                @PDir = searchContext.Direction,
                @POld_source_cd = searchContext.OldSourceCode,
                @POld_FdrSys_cd = searchContext.OldFeederSystemCode,
                @POld_CalSrc_cd = searchContext.OldCalenderSourceCode,
                @POld_frequency = searchContext.OldFrequency,
                @POld_schedule_dt = searchContext.OldScheduleDate,
                @PDebug = 0
            };
            MainViewModel<SchedulingFeederSystemStatusGridModel> ModelData = _SchedulingFeederSystemStatusRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public SchedulingFeederSystemStatusEntity GetSchedulingFeederSystemDetail(SchedulingFeederSystemStatusEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_schedule_id = searchContext.SourceScheduleId,
                @Pschedule_id = searchContext.ScheduleId,
                @Psource_cd = searchContext.SourceCode,
                @Pday_id = searchContext.DayId,
                @PDebug = 0
            };
            MainViewModel<FeederSystemStatusDetailEntity> ModelData = _SchedulingFeederSystemStatusDetailRepo.GetSPData(objparams, message);
            searchContext.FeederSystemStatusDetailList = ModelData.EntityList;

            if (searchContext.FeederSystemStatusDetailList != null)
                for (int i = 0; i < searchContext.FeederSystemStatusDetailList.Count; i++)
                    searchContext.FeederSystemStatusDetailList[i].MyIndex = i;

            return searchContext;
        }

    }
}
