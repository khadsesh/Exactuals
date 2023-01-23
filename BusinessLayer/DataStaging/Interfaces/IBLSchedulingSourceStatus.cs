using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingSourceStatus
    {
        List<SchedulingSourceStatusGridModel> GetSchedulingSourceStatusItem(SchedulingSourceStatusSearchEntity SearchContext, ExceptionMessage message);
        List<SchedulingSourceStatusEntity> GetSchedulingSourceStatusDetailItem(SchedulingSourceStatusEntity SearchContext, ExceptionMessage message);
    }
}
