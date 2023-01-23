using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class BatchReqListQueueViewStatusController : PageController<BatchReqListQueueViewStatusEntity>
    {
        private readonly IBLBatchReqListQueueViewStatus _BLLogicClass;
        public BatchReqListQueueViewStatusController(IBLBatchReqListQueueViewStatus blViewStatus)
        {
            _BLLogicClass = blViewStatus;
        }
        protected override List<BatchReqListQueueViewStatusEntity> GridSearch(BatchReqListQueueViewStatusEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
        protected override BatchReqListQueueViewStatusEntity GetRecordDetail(BatchReqListQueueViewStatusEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }
    }

    public class BatchRequestListQueueViewLogController : PageController<BatchReqListQueueViewLogEntity>
    {
        private readonly IBLBatchReqListQueueViewLog _BLLogicClass;

        public BatchRequestListQueueViewLogController(IBLBatchReqListQueueViewLog bLBatchRequestViewLog)
        {
            _BLLogicClass = bLBatchRequestViewLog;
        }

        protected override BatchReqListQueueViewLogEntity GetRecordDetail(BatchReqListQueueViewLogEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<BatchReqListQueueViewLogEntity> GridSearch(BatchReqListQueueViewLogEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<BatchReqListQueueViewLogEntity> objData = _BLLogicClass.GetRecordList(searchContext, message);
            RowsLimit = objData.Count;
            return objData;
        }
    }

    public class BatchRequestListQueueViewErrorsController : PageController<BatchReqListQueueViewErrorsEntity>
    {
        private readonly IBLBatchReqListQueueViewErrors _BLLogicClass;

        public BatchRequestListQueueViewErrorsController(IBLBatchReqListQueueViewErrors bLBatchRequestViewErrors)
        {
            _BLLogicClass = bLBatchRequestViewErrors;
        }

        protected override BatchReqListQueueViewErrorsEntity GetRecordDetail(BatchReqListQueueViewErrorsEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<BatchReqListQueueViewErrorsEntity> GridSearch(BatchReqListQueueViewErrorsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override BatchReqListQueueViewErrorsEntity InternalUpdateExistingDetails(BatchReqListQueueViewErrorsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}