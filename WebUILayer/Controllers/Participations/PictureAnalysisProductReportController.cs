using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class PictureAnalysisProductReportController : PageController<PictureAnalysisProductReportEntity>
    {
        private readonly IBLPictureAnalysisProductReport _BLLogicClass;

        public PictureAnalysisProductReportController(IBLPictureAnalysisProductReport blPictureAnalysisProductReport)
        {
            _BLLogicClass = blPictureAnalysisProductReport;
        }

        protected override PictureAnalysisProductReportEntity GetRecordDetail(PictureAnalysisProductReportEntity searchContext, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<PictureAnalysisProductReportEntity> GridSearch(PictureAnalysisProductReportEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(PictureAnalysisProductReportEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }
}