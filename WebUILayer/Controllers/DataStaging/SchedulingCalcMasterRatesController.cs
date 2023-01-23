using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;


namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingCalcMasterRatesController : PageController<SchedulingCalcMasterRatesEntity>
    {
        private readonly IBLSchedulingCalcMasterRates _BLLogicClass;

        public SchedulingCalcMasterRatesController(IBLSchedulingCalcMasterRates blSchedulingCalcMasterRates)
        {
            _BLLogicClass = blSchedulingCalcMasterRates;
        }

        protected override SchedulingCalcMasterRatesEntity GetRecordDetail(SchedulingCalcMasterRatesEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SchedulingCalcMasterRatesEntity> GridSearch(SchedulingCalcMasterRatesEntity searchModel, ExceptionMessage message)
        {

            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SchedulingCalcMasterRatesEntity newEntity, ExceptionMessage message)
        {

            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SchedulingCalcMasterRatesEntity InternalUpdateExistingDetails(SchedulingCalcMasterRatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SchedulingCalcMasterRatesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}
