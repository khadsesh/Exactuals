using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingFeederSystemStatus
    {
        List<SchedulingFeederSystemStatusGridModel> GetSchedulingFeederSystemList(SchedulingFeederSystemStatusEntity searchContext, ExceptionMessage message);
        SchedulingFeederSystemStatusEntity GetSchedulingFeederSystemDetail(SchedulingFeederSystemStatusEntity searchContext, ExceptionMessage message);
    }
}
