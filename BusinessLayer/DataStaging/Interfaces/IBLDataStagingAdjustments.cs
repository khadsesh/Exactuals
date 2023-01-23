using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLDataStagingAdjustments
    {
        List<DataStagingAdjustmentsEntity> GetDataStagingAdjustmentsList(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message);
        DataStagingAdjustmentsEntity GetDetail(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message);
    }
}
