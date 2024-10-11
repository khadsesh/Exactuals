using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLBatchRequestModifyQueue
    {
        List<BatchRequestModifyQueueEntity> GetRecordList(BatchRequestModifyQueueEntity searchContext, ExceptionMessage message);
        BatchRequestModifyQueueEntity Update(BatchRequestModifyQueueEntity updateEntity, ExceptionMessage message);
        BatchRequestModifyQueueEntity Delete(BatchRequestModifyQueueEntity deleteEntity, ExceptionMessage message);
    }
}
