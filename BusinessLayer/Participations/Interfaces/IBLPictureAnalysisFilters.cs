using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLPictureAnalysisFilters
    {
        List<PictureAnalysisFiltersEntity> GetRecordList(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message);
        PictureAnalysisFiltersEntity GetRecordDetail(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message);
        void Add(PictureAnalysisFiltersEntity addEntity, ExceptionMessage message);
        PictureAnalysisFiltersEntity Update(PictureAnalysisFiltersEntity updateEntity, ExceptionMessage message);
        PictureAnalysisFiltersEntity Delete(PictureAnalysisFiltersEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLPictureAnalysisFiltersIncludeExclude
    {
        List<PictureAnalysisFiltersIncludeExcludeEntity> GetRecordList(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message);
        PictureAnalysisFiltersIncludeExcludeEntity GetRecordDetail(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message);
        void Add(PictureAnalysisFiltersIncludeExcludeEntity addEntity, ExceptionMessage message);
        PictureAnalysisFiltersIncludeExcludeEntity Update(PictureAnalysisFiltersIncludeExcludeEntity updateEntity, ExceptionMessage message);
        PictureAnalysisFiltersIncludeExcludeEntity Delete(PictureAnalysisFiltersIncludeExcludeEntity deleteEntity, ExceptionMessage message);
    }
}
