using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLReportsSummaryRecon : IBLReportsSummaryRecon
    {
        private readonly IReportsSummaryReconRepository _ReportsSummaryReconRepo;

        public BLReportsSummaryRecon(IReportsSummaryReconRepository ReportsSummaryReconRepo)
        {
            _ReportsSummaryReconRepo = ReportsSummaryReconRepo;
        }

        public List<ReportsSummaryReconEntity> GetRecordList(ReportsSummaryReconEntity searchContext, ExceptionMessage message)
        {
            return _ReportsSummaryReconRepo.GetSPData(new
            {
                @Pperiod_end_dt = searchContext.FormatedPeriodEndDate,
                @Psource_cd = searchContext.SourceCode
            }, true, message).EntityList;
        }
    }
}