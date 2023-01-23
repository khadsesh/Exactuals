using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLBatchReqListQueueViewStatus : IBLBatchReqListQueueViewStatus
    {
        private readonly IBatchReqListQueueViewStatusRepository _BatchReqListQueueViewStatusRepo;
        public BLBatchReqListQueueViewStatus(IBatchReqListQueueViewStatusRepository BatchReqListQueueViewStatusRepo)
        {
            _BatchReqListQueueViewStatusRepo = BatchReqListQueueViewStatusRepo;
        }

        public List<BatchReqListQueueViewStatusEntity> GetRecordList(BatchReqListQueueViewStatusEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<BatchReqListQueueViewStatusEntity> ModelData = _BatchReqListQueueViewStatusRepo.GetSPData(new { @preq_id = searchContext.RequestId, @ptype = searchContext.Type }, message);
            return ModelData.EntityList;
        }
        public BatchReqListQueueViewStatusEntity GetRecordDetail(BatchReqListQueueViewStatusEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<BatchReqListQueueViewStatusEntity> ModelData = _BatchReqListQueueViewStatusRepo.GetSPData(new { @preq_id = searchContext.RequestId, @ptype = searchContext.Type }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }

    public class BLBatchReqListQueueViewLog : IBLBatchReqListQueueViewLog
    {
        private readonly IBatchReqListQueueViewLogRepository _BatchRequestViewLogRepo;

        public BLBatchReqListQueueViewLog(IBatchReqListQueueViewLogRepository requestViewLogRepo)
        {
            _BatchRequestViewLogRepo = requestViewLogRepo;
        }

        public List<BatchReqListQueueViewLogEntity> GetRecordList(BatchReqListQueueViewLogEntity searchContext, ExceptionMessage message)
        {
            return _BatchRequestViewLogRepo.GetSPData(new { @preq_id = searchContext.RequestId, @pstmtid = searchContext.StatementCode, @pinitind = searchContext.LastFiftyIndicator, @pshowAll = searchContext.ShowValidationIndicator }, false, message, true).EntityList;
        }
    }

    public class BLBatchReqListQueueViewErrors : IBLBatchReqListQueueViewErrors
    {
        private readonly IBatchReqListQueueViewErrorsRepository _BatchRequestViewErrorsRepo;
        private readonly IBatchReqListQueueViewErrorsUpdateRepository _BatchReqListQueueViewErrorsUpdateRepo;

        public BLBatchReqListQueueViewErrors(IBatchReqListQueueViewErrorsRepository requestViewErrorsRepo, IBatchReqListQueueViewErrorsUpdateRepository batchReqListQueueViewErrorsUpdateRepo)
        {
            _BatchRequestViewErrorsRepo = requestViewErrorsRepo;
            _BatchReqListQueueViewErrorsUpdateRepo = batchReqListQueueViewErrorsUpdateRepo;
        }

        public List<BatchReqListQueueViewErrorsEntity> GetRecordList(BatchReqListQueueViewErrorsEntity searchContext, ExceptionMessage message)
        {
            return _BatchRequestViewErrorsRepo.GetSPData(new { @preq_id = searchContext.RequestId }, false, message, true).EntityList;
        }

        public BatchReqListQueueViewErrorsEntity Update(BatchReqListQueueViewErrorsEntity updateEntity, ExceptionMessage message)
        {
            return _BatchReqListQueueViewErrorsUpdateRepo.SaveUpdateDeleteSPData(new { @preq_id = updateEntity.RequestId, @pmode = updateEntity.Mode }, false, message).Entity;
        }
    }
}