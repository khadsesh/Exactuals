using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLBatchRequestsRequest
    {
        void Add(BatchRequestsRequestEntity addEntity, ExceptionMessage message);
    }
}
