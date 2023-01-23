using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingFeederSystemController : PageController<SchedulingFeederSystemEntity>
    {
        private readonly IBLSchedulingFeederSystem _BLLogicClass;

        public SchedulingFeederSystemController(IBLSchedulingFeederSystem blSchedulingFeederSystem)
        {
            _BLLogicClass = blSchedulingFeederSystem;
        }

        protected override List<SchedulingFeederSystemEntity> GridSearch(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingFeederSystemEntity GetRecordDetail(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(SchedulingFeederSystemEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(SchedulingFeederSystemEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SchedulingFeederSystemEntity InternalUpdateExistingDetails(SchedulingFeederSystemEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}