using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class ReportsSummaryReconController : PageController<ReportsSummaryReconEntity>
    {
        private readonly IBLReportsSummaryRecon _BLLogicClass;

        public ReportsSummaryReconController(IBLReportsSummaryRecon blReportsSummaryRecon)
        {
            _BLLogicClass = blReportsSummaryRecon;
        }

        protected override List<ReportsSummaryReconEntity> GridSearch(ReportsSummaryReconEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override ReportsSummaryReconEntity GetRecordDetail(ReportsSummaryReconEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}