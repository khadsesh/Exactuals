using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLReportsFeedStatus : IBLReportsFeedStatus
    {
        private readonly IReportsFeedStatusRepository _ReportsFeedStatusRepo;

        public BLReportsFeedStatus(IReportsFeedStatusRepository ReportsFeedStatusRepo)
        {
            _ReportsFeedStatusRepo = ReportsFeedStatusRepo;
        }

        public List<ReportsFeedStatusEntity> GetRecordList(ReportsFeedStatusEntity searchContext, ExceptionMessage message)
        {
            return (_ReportsFeedStatusRepo.GetSPData(new { @Pperiod_end_dt = searchContext.FormatedPeriodEndDate }, true, message)).EntityList;
        }
    }
}