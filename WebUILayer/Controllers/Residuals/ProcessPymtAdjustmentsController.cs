using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class ProcessPymtAdjustmentController : GridController<ProcessPymtAdjustmentsEntity, ProcessPymtAdjustmentsGridModel>
    {
        private readonly IBLProcessPymtAdjustments _BLLogicClass;

        public ProcessPymtAdjustmentController(IBLProcessPymtAdjustments bLProcessPaymentAdjustments)
        {
            _BLLogicClass = bLProcessPaymentAdjustments;
        }
        protected override ProcessPymtAdjustmentsEntity GetRecordDetail(ProcessPymtAdjustmentsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<ProcessPymtAdjustmentsGridModel> GridSearch(ProcessPymtAdjustmentsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<ProcessPymtAdjustmentsGridModel> objData = _BLLogicClass.GetRecordList(searchContext, message);
            this.RowsLimit = objData.Count;
            return objData;
        }

        protected override void InternalUpdateNewDetails(ProcessPymtAdjustmentsEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override ProcessPymtAdjustmentsEntity InternalUpdateExistingDetails(ProcessPymtAdjustmentsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(ProcessPymtAdjustmentsEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}
