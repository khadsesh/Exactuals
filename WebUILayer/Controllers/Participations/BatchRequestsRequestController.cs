using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class BatchRequestsRequestController : PageController<BatchRequestsRequestEntity>
    {
        private readonly IBLBatchRequestsRequest _BLLogicClass;

        public BatchRequestsRequestController(IBLBatchRequestsRequest blBatchRequestsRequest)
        {
            _BLLogicClass = blBatchRequestsRequest;
        }

        protected override List<BatchRequestsRequestEntity> GridSearch(BatchRequestsRequestEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override BatchRequestsRequestEntity GetRecordDetail(BatchRequestsRequestEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(BatchRequestsRequestEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (newEntity != null)
                newEntity.UserId = message.UserIdentity.UserId;
            _BLLogicClass.Add(newEntity, message);
        }
    }
}
