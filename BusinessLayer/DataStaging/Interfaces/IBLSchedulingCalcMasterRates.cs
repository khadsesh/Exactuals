using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingCalcMasterRates
    {
        List<SchedulingCalcMasterRatesEntity> GetRecordList(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message);
        SchedulingCalcMasterRatesEntity Update(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message);
        void Add(SchedulingCalcMasterRatesEntity schedulingCalcMasterRatesEntity, ExceptionMessage message);
        void Delete(SchedulingCalcMasterRatesEntity entity, ExceptionMessage message);

    }
}
