using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLAutomatedStmtReview
    {
        List<AutomatedStmtReviewRulesGridModel> GetRecordList(AutomatedStmtReviewRulesEntity searchContext, ExceptionMessage message);

        AutomatedStmtReviewRulesEntity GetRecordDetail(AutomatedStmtReviewRulesEntity searchContext, ExceptionMessage message);

        AutomatedStmtReviewRulesEntity Update(AutomatedStmtReviewRulesEntity entity, ExceptionMessage message);

    }

    public interface IBLAutomatedStmtReviewException
    {
        List<AutomatedStmtReviewExceptionGridModel> GetRecordList(AutomatedStmtReviewExceptionEntity searchContext, ExceptionMessage message);

        AutomatedStmtReviewExceptionEntity GetRecordDetail(AutomatedStmtReviewExceptionEntity searchContext, ExceptionMessage message);

        void Add(AutomatedStmtReviewExceptionEntity newEntity, ExceptionMessage message);

        AutomatedStmtReviewExceptionEntity Update(AutomatedStmtReviewExceptionEntity updatedEntity, ExceptionMessage message);

        void Delete(AutomatedStmtReviewExceptionEntity deleteEntity, ExceptionMessage message);

        List<AutomatedStmtReviewHistoricalExceptionEntity> GetHistoricalException(AutomatedStmtReviewHistoricalExceptionEntity searchContext, ExceptionMessage message);
    }

    public interface IBLAutomatedStmtReviewContractGroupExclusion
    {
        List<AutomatedStmtReviewContractGroupExclusionGridModel> GetRecordList(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message);

        AutomatedStmtReviewContractGroupExclusionEntity GetRecordDetail(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message);

        void Add(AutomatedStmtReviewContractGroupExclusionEntity newEntity, ExceptionMessage message);

        AutomatedStmtReviewContractGroupExclusionEntity Update(AutomatedStmtReviewContractGroupExclusionEntity updatedEntity, ExceptionMessage message);

        void Delete(AutomatedStmtReviewContractGroupExclusionEntity deleteEntity, ExceptionMessage message);
    }


    public interface IBLAutomatedStmtReviewListQueue
    {
        List<AutomatedStmtReviewListQueueGridModel> GetRecordList(AutomatedStmtReviewListQueueEntity searchContext, ExceptionMessage message);
    }

}
