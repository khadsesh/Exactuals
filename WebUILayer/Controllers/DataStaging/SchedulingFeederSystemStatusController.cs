using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingFeederSystemStatusController : GridController<SchedulingFeederSystemStatusEntity,SchedulingFeederSystemStatusGridModel >
    {
        private readonly IBLSchedulingFeederSystemStatus _BLLogicClass;

        public SchedulingFeederSystemStatusController(IBLSchedulingFeederSystemStatus blSchedulingFeederSystemStatus)
        {
            _BLLogicClass = blSchedulingFeederSystemStatus;
        }

        protected override SchedulingFeederSystemStatusEntity GetRecordDetail(SchedulingFeederSystemStatusEntity searchModel, ExceptionMessage message)
        {
           SetUserIdentity(message);
           return _BLLogicClass.GetSchedulingFeederSystemDetail(searchModel, message);
            
        }


        protected override List<SchedulingFeederSystemStatusGridModel> GridSearch(SchedulingFeederSystemStatusEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetSchedulingFeederSystemList(searchModel, message);
        }
    }
}
