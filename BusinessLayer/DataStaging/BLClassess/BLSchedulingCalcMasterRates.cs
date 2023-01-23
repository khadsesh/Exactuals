using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingCalcMasterRates : IBLSchedulingCalcMasterRates
    {
        private readonly ISchedulingCalcMasterRatesRepository _SchedulingCalcMasterRatesRepo;
        private readonly ISchedulingCalcMasterRatesAUDRepository _SchedulingCalcMasterRatesAUDRepo;

        public BLSchedulingCalcMasterRates(
            ISchedulingCalcMasterRatesRepository SchedulingCalcMasterRatesRepo,
            ISchedulingCalcMasterRatesAUDRepository SchedulingCalcMasterRatesAUDRepo
            )
        {
            _SchedulingCalcMasterRatesRepo = SchedulingCalcMasterRatesRepo;
            _SchedulingCalcMasterRatesAUDRepo = SchedulingCalcMasterRatesAUDRepo;
        }

        public void Add(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message)
        {
            object objParams = SetSaveUpdateParams(schedulingCalcMasterRatesEntity, BusinessUtilities.Add);
            _SchedulingCalcMasterRatesAUDRepo.SaveUpdateDeleteSPData(objParams, message);
        }

        public List<SchedulingCalcMasterRatesEntity> GetRecordList(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Source = schedulingCalcMasterRatesEntity.Source,
            };
            return _SchedulingCalcMasterRatesRepo.GetSPData(objparams, message).EntityList;
        }

        public SchedulingCalcMasterRatesEntity Update(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message)
        {
            object objParams = SetSaveUpdateParams(schedulingCalcMasterRatesEntity, BusinessUtilities.Edit);
            return _SchedulingCalcMasterRatesAUDRepo.SaveUpdateDeleteSPData(objParams, message).Entity;

        }

        public void Delete(SchedulingCalcMasterRatesEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            _SchedulingCalcMasterRatesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        private object SetSaveUpdateParams(SchedulingCalcMasterRatesEntity newEntity, char action)
        {
            object objparams = new
            {
                @Source = newEntity.Source,
                @Prior = newEntity.PriorPeriod,
                @Rate = newEntity.Rate,
                @Mode = action,
                @ID = newEntity.HvArCalcRulesRateId
            };
            return objparams;
        }
    }
}
