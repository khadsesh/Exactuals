using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class RouteContractController : GridController<RouteContractEntity,RouteContractGridModel>
    {
        private readonly IBLRouteContract _BLLogicClass;

        public RouteContractController(IBLRouteContract bLRouteQueue)
        {
            _BLLogicClass = bLRouteQueue;
        }

        protected override RouteContractEntity GetRecordDetail(RouteContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RouteContractGridModel> GridSearch(RouteContractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);            
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
    }

    public class RouteContractReassignController : PageController<RouteContractReassignEntity>
    {
        private readonly IBLRouteContractReassign _BLLogicClass;

        public RouteContractReassignController(IBLRouteContractReassign bLRouteContractReassign)
        {
            _BLLogicClass = bLRouteContractReassign;
        }

        protected override RouteContractReassignEntity GetRecordDetail(RouteContractReassignEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<RouteContractReassignEntity> GridSearch(RouteContractReassignEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
        protected override RouteContractReassignEntity InternalUpdateExistingDetails(RouteContractReassignEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class RouteContractAssignOTSController : PageController<RouteContractAssignOTSEntity>
    {
        private readonly IBLRouteContractAssignOTS _BLLogicClass;

        public RouteContractAssignOTSController(IBLRouteContractAssignOTS bLRouteContractAssignOTS)
        {
            _BLLogicClass = bLRouteContractAssignOTS;
        }

        protected override RouteContractAssignOTSEntity GetRecordDetail(RouteContractAssignOTSEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RouteContractAssignOTSEntity> GridSearch(RouteContractAssignOTSEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RouteContractAssignOTSEntity InternalUpdateExistingDetails(RouteContractAssignOTSEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class RouteContractRouteController : PageController<RouteContractRouteEntity>
    {
        private readonly IBLRouteContractRoute _BLLogicClass;

        public RouteContractRouteController(IBLRouteContractRoute bLRouteContractRoute)
        {
            _BLLogicClass = bLRouteContractRoute;
        }

        protected override List<RouteContractRouteEntity> GridSearch(RouteContractRouteEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RouteContractRouteEntity GetRecordDetail(RouteContractRouteEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RouteContractRouteEntity InternalUpdateExistingDetails(RouteContractRouteEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class RouteContractAssignProcessMgrController : PageController<RouteContractEntity>
    {
        private readonly IBLRouteContractAssignProcessMgr _BLLogicClass;

        public RouteContractAssignProcessMgrController(IBLRouteContractAssignProcessMgr bLRouteContractAssignProcessMgr)
        {
            _BLLogicClass = bLRouteContractAssignProcessMgr;
        }

        protected override RouteContractEntity GetRecordDetail(RouteContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RouteContractEntity> GridSearch(RouteContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RouteContractEntity InternalUpdateExistingDetails(RouteContractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}
