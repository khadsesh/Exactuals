using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingCalcMasterR2M
    {
        List<SchedulingCalcMasterR2MEntity> GetRecordList(SchedulingCalcMasterR2MEntity SearchContext, ExceptionMessage message);
        SchedulingCalcMasterR2MEntity Update(SchedulingCalcMasterR2MEntity entity, ExceptionMessage message);
    }
}