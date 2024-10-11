using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class BatchRequestModifyQueueController : PageController<BatchRequestModifyQueueEntity>
    {
        private readonly IBLBatchRequestModifyQueue _BLLogicClass;

        public BatchRequestModifyQueueController(IBLBatchRequestModifyQueue blBatchRequestModifyQueue)
        {
            _BLLogicClass = blBatchRequestModifyQueue;
        }

        protected override BatchRequestModifyQueueEntity GetRecordDetail(BatchRequestModifyQueueEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<BatchRequestModifyQueueEntity> GridSearch(BatchRequestModifyQueueEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (searchContext != null)
                searchContext.currentUser = message.UserIdentity.UserId;
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override BatchRequestModifyQueueEntity InternalUpdateExistingDetails(BatchRequestModifyQueueEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(BatchRequestModifyQueueEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

    }
}
