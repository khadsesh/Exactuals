using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class PictureAnalysisResidualsController : PageController<PictureAnalysisResidualsEntity>
    {
        private readonly IBLPictureAnalysisResiduals _BLLogicClass;

        public PictureAnalysisResidualsController(IBLPictureAnalysisResiduals blPictureAnalysisResiduals)
        {
            _BLLogicClass = blPictureAnalysisResiduals;
        }

        protected override PictureAnalysisResidualsEntity GetRecordDetail(PictureAnalysisResidualsEntity searchContext, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<PictureAnalysisResidualsEntity> GridSearch(PictureAnalysisResidualsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
    }
}