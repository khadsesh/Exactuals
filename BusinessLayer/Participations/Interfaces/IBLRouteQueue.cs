using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLRouteQueue
    {
        List<RouteQueueGridModel> GetRecordList(RouteQueueEntity searchContext, ExceptionMessage message);

        RouteQueueEntity Update(RouteQueueEntity updateEntity, ExceptionMessage message);

        List<RouteQueueApprrovalStmtEntity> GetRouteQueueApprrovalStmtList(RouteQueueApprrovalStmtEntity searchContext, ExceptionMessage message);

        RouteQueueHistoricPymtCheckEntity GetRouteQueueHistoricPymtCheckDetail(RouteQueueHistoricPymtCheckEntity searchContext, ExceptionMessage message);
    }

}
