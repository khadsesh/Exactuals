using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class RouteQueueController : GridController<RouteQueueEntity, RouteQueueGridModel>
    {
        private readonly IBLRouteQueue _BLLogicClass;

        public RouteQueueController(IBLRouteQueue bLRouteQueue)
        {
            _BLLogicClass = bLRouteQueue;
        }

        protected override RouteQueueEntity GetRecordDetail(RouteQueueEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RouteQueueGridModel> GridSearch(RouteQueueEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RouteQueueEntity InternalUpdateExistingDetails(RouteQueueEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (updatedEntity != null)
                updatedEntity.RevisedBy = message.UserIdentity.UserId;
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class RouteQueueApprovalStmtController : PageController<RouteQueueApprrovalStmtEntity>
    {
        private readonly IBLRouteQueue _BLLogicClass;

        public RouteQueueApprovalStmtController(IBLRouteQueue bLRouteQueue)
        {
            _BLLogicClass = bLRouteQueue;
        }

        protected override RouteQueueApprrovalStmtEntity GetRecordDetail(RouteQueueApprrovalStmtEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RouteQueueApprrovalStmtEntity> GridSearch(RouteQueueApprrovalStmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRouteQueueApprrovalStmtList(searchContext, message);
        }

        protected override RouteQueueApprrovalStmtEntity InternalUpdateExistingDetails(RouteQueueApprrovalStmtEntity updatedEntity, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class RouteQueueHistoricPymtCheckController : PageController<RouteQueueHistoricPymtCheckEntity>
    {
        private readonly IBLRouteQueue _BLLogicClass;

        public RouteQueueHistoricPymtCheckController(IBLRouteQueue bLRouteQueue)
        {
            _BLLogicClass = bLRouteQueue;
        }

        protected override RouteQueueHistoricPymtCheckEntity GetRecordDetail(RouteQueueHistoricPymtCheckEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRouteQueueHistoricPymtCheckDetail(searchModel, message);
        }

        protected override List<RouteQueueHistoricPymtCheckEntity> GridSearch(RouteQueueHistoricPymtCheckEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}
