using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLPictureAnalysisResiduals
    {
        List<PictureAnalysisResidualsEntity> GetRecordList(PictureAnalysisResidualsEntity searchContext, ExceptionMessage message);
    }
}