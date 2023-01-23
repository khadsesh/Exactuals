using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLReportsFeedStatus
    {
        List<ReportsFeedStatusEntity> GetRecordList(ReportsFeedStatusEntity SearchContext, ExceptionMessage message);
    }
}