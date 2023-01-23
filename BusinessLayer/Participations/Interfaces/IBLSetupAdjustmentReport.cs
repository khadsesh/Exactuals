using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
  public  interface IBLSetupAdjustmentReport
    {
        SetupAdjustmentStmtEntity UpdateStmtAdjutmentReport(SetupAdjustmentStmtEntity updateEntity, ExceptionMessage message);
        List<SetupAdjustmentReportTreeModel> GetStmtViewHierarchy(SetupAdjustmentReportTreeModel searchContext, ExceptionMessage message);
        List<SetupAdjustmentViewHvarEntity> GetViewHvar(SetupAdjustmentViewHvarEntity searchContext, ExceptionMessage message);
        List<SetupAdjustmentReportEntity> GetStmtViewHvar(SetupAdjustmentReportEntity searchContext, ExceptionMessage message);
        List<SetupAdjustmentReportEntity> GetAdjustmentReport(SetupAdjustmentReportEntity searchContext, ExceptionMessage message);
        SetupAdjustmentReportBase DocumentUpdate(SetupAdjustmentReportBase searchContext, ExceptionMessage message);
        SetupAdjustmentReportBase StmtUpdate(SetupAdjustmentReportBase searchContext, ExceptionMessage message);
    }

    public interface IBLAdjustmentReportCoverLetter
    {
        List<AdjustmentReportCoverLetterGridModel> GetRecordList(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message);
        AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message);
        AdjustmentReportCoverLetterEntity Update(AdjustmentReportCoverLetterEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLAdjustmentReportCoverLetterListClause
    {
        List<AdjustmentReportListClauseGridModel> GetRecordList(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message);
        AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message);
        void Add(AdjustmentReportCoverLetterEntity addEntity, ExceptionMessage message);
        AdjustmentReportCoverLetterEntity Update(AdjustmentReportCoverLetterEntity updateEntity, ExceptionMessage message);
        AdjustmentReportCoverLetterEntity Delete(AdjustmentReportCoverLetterEntity deleteEntity, ExceptionMessage message);
    }
}