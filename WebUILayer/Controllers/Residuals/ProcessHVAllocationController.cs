using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class ProcessHVAllocationController : PageController<ProcessHVAllocationEntity>
    {
        private readonly IBLProcessHVAllocation _BLLogicClass;

        public ProcessHVAllocationController(IBLProcessHVAllocation bLProcessHVAllocation)
        {
            _BLLogicClass = bLProcessHVAllocation;
        }

        protected override List<ProcessHVAllocationEntity> GridSearch(ProcessHVAllocationEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessHVAllocationEntity GetRecordDetail(ProcessHVAllocationEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override ProcessHVAllocationEntity InternalUpdateExistingDetails(ProcessHVAllocationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(ProcessHVAllocationEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(ProcessHVAllocationEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}
