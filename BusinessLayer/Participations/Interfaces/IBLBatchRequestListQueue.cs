using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLBatchReqListQueueViewStatus
    {
        List<BatchReqListQueueViewStatusEntity> GetRecordList(BatchReqListQueueViewStatusEntity searchContext, ExceptionMessage message);
        BatchReqListQueueViewStatusEntity GetRecordDetail(BatchReqListQueueViewStatusEntity searchContext, ExceptionMessage message);
    }

    public interface IBLBatchReqListQueueViewLog
    {
        List<BatchReqListQueueViewLogEntity> GetRecordList(BatchReqListQueueViewLogEntity searchContext, ExceptionMessage message);
    }

    public interface IBLBatchReqListQueueViewErrors
    {
        List<BatchReqListQueueViewErrorsEntity> GetRecordList(BatchReqListQueueViewErrorsEntity searchContext, ExceptionMessage message);
        BatchReqListQueueViewErrorsEntity Update(BatchReqListQueueViewErrorsEntity entity, ExceptionMessage message);
    }
}
