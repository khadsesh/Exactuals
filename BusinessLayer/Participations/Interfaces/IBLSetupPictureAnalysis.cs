using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLSetupPictureAnalysisHeadings
    {
        List<SetupPictureAnalysisHeadingsTreeModel> GetRecordList(SetupPictureAnalysisHeadingsTreeModel searchContext, ExceptionMessage message);
        SetupPictureAnalysisHeadingsEntity GetRecordDetail(SetupPictureAnalysisHeadingsEntity searchContext, ExceptionMessage message);
        SetupPictureAnalysisHeadingsEntity Update(SetupPictureAnalysisHeadingsEntity entity, ExceptionMessage message);
        void Add(SetupPictureAnalysisHeadingsEntity entity, ExceptionMessage message);
        SetupPictureAnalysisHeadingsEntity Delete(SetupPictureAnalysisHeadingsEntity deleteEntity, ExceptionMessage message);
        List<SetupPictureAnalysisHeadingsEntity> GetAssignUnassignList(SetupPictureAnalysisHeadingsEntity searchContext, ExceptionMessage message);
        void UpdateAssignUnassignList(SetupPictureAnalysisHeadingsEntity entity, ExceptionMessage message);
    }

    public interface IBLSetupPictureAnalysisProfAnalysis
    {
        List<SetupPictureAnalysisProfAnalysisEntity> GetRecordList(SetupPictureAnalysisProfAnalysisEntity searchContext, ExceptionMessage message);
        SetupPictureAnalysisProfAnalysisEntity GetRecordDetail(SetupPictureAnalysisProfAnalysisEntity searchContext, ExceptionMessage message);
        void Add(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message);
        SetupPictureAnalysisProfAnalysisEntity Update(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message);
        SetupPictureAnalysisProfAnalysisEntity Delete(SetupPictureAnalysisProfAnalysisEntity deleteEntity, ExceptionMessage message);
        SetupPictureAnalysisProfAnalysisEntity Resequence(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message);
        void UpdateAssignUnassignList(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message);
    }

    public interface IBLSetupPictureAnalysis
    {
        List<SetupPictureAnalysisEntity> GetRecordList(SetupPictureAnalysisEntity searchContext, ExceptionMessage message);
        SetupPictureAnalysisEntity GetRecordDetail(SetupPictureAnalysisEntity searchContext, ExceptionMessage message);
        SetupPictureAnalysisEntity Update(SetupPictureAnalysisEntity entity, ExceptionMessage message);
        void Add(SetupPictureAnalysisEntity entity, ExceptionMessage message);
        SetupPictureAnalysisEntity Delete(SetupPictureAnalysisEntity deleteEntity, ExceptionMessage message);
        void AssignUnassign(SetupPictureAnalysisEntity assignRemoveEntity, ExceptionMessage message);
        List<SetupPictureAnalysisSchedulePreviewEntity> Preview(SetupPictureAnalysisSchedulePreviewEntity searchContext, ExceptionMessage message);
    }
}
