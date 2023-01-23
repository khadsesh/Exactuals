using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingCalcMasterProductAndSource
    {
        List<SchedulingCalcMasterProductAndSourceEntity> GetRecordList(SchedulingCalcMasterProductAndSourceEntity SearchContext, ExceptionMessage message);
        SchedulingCalcMasterProductAndSourceEntity Update(SchedulingCalcMasterProductAndSourceEntity entity, ExceptionMessage message);
    }
}
