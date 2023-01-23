using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLReportsUnmapped
    {
        List<ReportsUnmappedEntity> GetRecordList(ReportsUnmappedEntity SearchContext, ExceptionMessage message);
        void ReportsUnmappedEmail(ReportsUnmappedEntity SearchContext, ExceptionMessage message);
    }
}