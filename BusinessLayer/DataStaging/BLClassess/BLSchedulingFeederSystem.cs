using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingFeederSystem : IBLSchedulingFeederSystem
    {
        private readonly ISchedulingFeederSystemRepository _SchedulingFeederSystemRepo;
        private readonly ISchedulingFeederSystemDetailRepository _SchedulingFeederSystemDetailRepo;
        private readonly ISchedulingFeederSystemAUDRepository _SchedulingFeederSystemAUDRepo;

        public BLSchedulingFeederSystem(ISchedulingFeederSystemRepository SchedulingFeederSystemRepo, ISchedulingFeederSystemDetailRepository SchedulingFeederSystemDetailRepo, ISchedulingFeederSystemAUDRepository SchedulingFeederSystemAUDRepo)
        {
            _SchedulingFeederSystemRepo = SchedulingFeederSystemRepo;
            _SchedulingFeederSystemDetailRepo = SchedulingFeederSystemDetailRepo;
            _SchedulingFeederSystemAUDRepo = SchedulingFeederSystemAUDRepo;
        }

        public List<SchedulingFeederSystemEntity> GetRecordList(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            return _SchedulingFeederSystemRepo.GetSPData(new { @feeder_system_cd = SearchContext.FeederSystemCode, @cal_source_cd = SearchContext.CalenderSourceCode }, true, message).EntityList;
        }

        public SchedulingFeederSystemEntity GetRecordDetail(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            MainViewModel<SchedulingFeederSystemEntity> ModelData = _SchedulingFeederSystemDetailRepo.GetSPData(new { @feeder_system_cd = SearchContext.FeederSystemCode }, true, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }

        public void Add(SchedulingFeederSystemEntity schedulingFeederSystemEntity, ExceptionMessage message)
        {
            _SchedulingFeederSystemAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(schedulingFeederSystemEntity, BusinessUtilities.Add), message);
        }

        public SchedulingFeederSystemEntity Update(SchedulingFeederSystemEntity schedulingFeederSystemEntity, ExceptionMessage message)
        {
            return _SchedulingFeederSystemAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(schedulingFeederSystemEntity, BusinessUtilities.Edit), message).Entity;
        }

        public void Delete(SchedulingFeederSystemEntity entity, ExceptionMessage message)
        {
            _SchedulingFeederSystemAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Delete), true, message);
        }

        private object SetSaveUpdateParams(SchedulingFeederSystemEntity newEntity, char action)
        {
            return new
            {
                @feeder_system_cd = newEntity.FeederSystemCode,
                @feeder_system_desc = newEntity.FeederSystemDescription,
                @cal_source_cd = newEntity.CalenderSourceCode,
                @eff_dt = newEntity.EffectiveDate,
                @exp_dt = newEntity.ExpireDate,
                @PAction = action
            };
        }
    }
}