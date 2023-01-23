using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLReportsSummaryRecon
    {
        List<ReportsSummaryReconEntity> GetRecordList(ReportsSummaryReconEntity SearchContext, ExceptionMessage message);
    }
}