using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLPictureAnalysisProductReport
    {
        List<PictureAnalysisProductReportEntity> GetRecordList(PictureAnalysisProductReportEntity searchContext, ExceptionMessage message);
        List<SelectionNumberSearchEntity> SelectionNumberSearch(SelectionNumberSearchEntity searchContext, ExceptionMessage message);
        void Add(PictureAnalysisProductReportEntity entity, ExceptionMessage message);
    }
}