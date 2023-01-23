using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLRouteContract
    {
        List<RouteContractGridModel> GetRecordList(RouteContractEntity searchContext, ExceptionMessage message);
    }

    public interface IBLRouteContractReassign
    {
        List<RouteContractReassignEntity> GetRecordList(RouteContractReassignEntity searchContext, ExceptionMessage message);
        RouteContractReassignEntity GetRecordDetail(RouteContractReassignEntity searchContext, ExceptionMessage message);
        RouteContractReassignEntity Update(RouteContractReassignEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLRouteContractAssignOTS
    {
        RouteContractAssignOTSEntity Update(RouteContractAssignOTSEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLRouteContractRoute
    {
        List<RouteContractRouteEntity> GetRecordList(RouteContractRouteEntity searchContext, ExceptionMessage message);
        RouteContractRouteEntity Update(RouteContractRouteEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLRouteContractAssignProcessMgr
    {
        RouteContractEntity Update(RouteContractEntity updatedEntity, ExceptionMessage message);
    }
}
