using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class ProcessInitiateController : GridController<ProcessInitiateEntity, ProcessInitiateGridModel>
    {
        private readonly IBLProcessInitiate _BLLogicClass;

        public ProcessInitiateController(IBLProcessInitiate bLProcessInitiate)
        {
            _BLLogicClass = bLProcessInitiate;
        }

        protected override List<ProcessInitiateGridModel> GridSearch(ProcessInitiateEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessInitiateEntity GetRecordDetail(ProcessInitiateEntity searchContext, ExceptionMessage message) 
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(ProcessInitiateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override ProcessInitiateEntity InternalUpdateExistingDetails(ProcessInitiateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(ProcessInitiateEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class ProcessInitiateBatchDetailController : PageController<ProcessInitiateBatchDetailEntity>
    {
        private readonly IBLProcessInitiateBatchDetail _BLLogicClass;

        public ProcessInitiateBatchDetailController(IBLProcessInitiateBatchDetail bLProcessInitiateBatchRequest)
        {
            _BLLogicClass = bLProcessInitiateBatchRequest;
        }

        protected override List<ProcessInitiateBatchDetailEntity> GridSearch(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessInitiateBatchDetailEntity GetRecordDetail(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }
    }
}