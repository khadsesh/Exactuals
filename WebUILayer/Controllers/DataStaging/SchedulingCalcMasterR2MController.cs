using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingCalcMasterR2MController : PageController<SchedulingCalcMasterR2MEntity>
    {
        private readonly IBLSchedulingCalcMasterR2M _BLLogicClass;

        public SchedulingCalcMasterR2MController(IBLSchedulingCalcMasterR2M blSchedulingCalcMasterR2M)
        {
            _BLLogicClass = blSchedulingCalcMasterR2M;
        }

        protected override SchedulingCalcMasterR2MEntity GetRecordDetail(SchedulingCalcMasterR2MEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SchedulingCalcMasterR2MEntity> GridSearch(SchedulingCalcMasterR2MEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingCalcMasterR2MEntity InternalUpdateExistingDetails(SchedulingCalcMasterR2MEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}