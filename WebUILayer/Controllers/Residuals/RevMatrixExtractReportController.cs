using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class RevMatrixExtractReportController : PageController<RevMatrixExtractReportEntity>
    {
        private readonly IBLRevMatrixExtractReport _BLLogicClass;

        public RevMatrixExtractReportController(IBLRevMatrixExtractReport blRevMatrixExtractReport)
        {
            _BLLogicClass = blRevMatrixExtractReport;
        }

        protected override List<RevMatrixExtractReportEntity> GridSearch(RevMatrixExtractReportEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RevMatrixExtractReportEntity GetRecordDetail(RevMatrixExtractReportEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(RevMatrixExtractReportEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }
}