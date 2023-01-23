using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingSuspendedSource
    {
        List<SchedulingSuspendedSourceGridModel> GetSchedulingSuspendedSource(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message);
        SchedulingSuspendedSourceEntity GetSchedulingSuspendedSourceDetail(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message);
        SuspendedStatusEntity GetSuspendedStatus(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message);
    }
}