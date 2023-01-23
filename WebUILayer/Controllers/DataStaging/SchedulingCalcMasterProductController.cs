using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingCalcMasterProductController : PageController<SchedulingCalcMasterProductAndSourceEntity>
    {
        private readonly IBLSchedulingCalcMasterProductAndSource _BLLogicClass;

        public SchedulingCalcMasterProductController(IBLSchedulingCalcMasterProductAndSource blSchedulingCalcMasterProduct)
        {
            _BLLogicClass = blSchedulingCalcMasterProduct;
        }

        protected override SchedulingCalcMasterProductAndSourceEntity GetRecordDetail(SchedulingCalcMasterProductAndSourceEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SchedulingCalcMasterProductAndSourceEntity> GridSearch(SchedulingCalcMasterProductAndSourceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingCalcMasterProductAndSourceEntity InternalUpdateExistingDetails(SchedulingCalcMasterProductAndSourceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}