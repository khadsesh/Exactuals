using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingCalcMasterR2M : IBLSchedulingCalcMasterR2M
    {
        private readonly ISchedulingCalcMasterR2MRepository _SchedulingCalcMasterR2MRepo;

        public BLSchedulingCalcMasterR2M(ISchedulingCalcMasterR2MRepository SchedulingCalcMasterR2MRepo)
        {
            _SchedulingCalcMasterR2MRepo = SchedulingCalcMasterR2MRepo;
        }

        public List<SchedulingCalcMasterR2MEntity> GetRecordList(SchedulingCalcMasterR2MEntity SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Source = SearchContext.Source,
                @R2MCd = SearchContext.R2MCode,
                @deliminator = SearchContext.Deliminator,
                @Save = SearchContext.SaveMode,
                @SelAll = SearchContext.SelectAll == 0 ? null : SearchContext.SelectAll
            };
            return _SchedulingCalcMasterR2MRepo.GetSPData(objparams, message).EntityList;
        }

        public SchedulingCalcMasterR2MEntity Update(SchedulingCalcMasterR2MEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Source = entity.Source,
                @R2MCd = entity.R2MCode,
                @deliminator = entity.Deliminator,
                @Save = 'Y',
                @SelAll = entity.SelectAll == 0 ? null : entity.SelectAll
            };
            return _SchedulingCalcMasterR2MRepo.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }
    }
}