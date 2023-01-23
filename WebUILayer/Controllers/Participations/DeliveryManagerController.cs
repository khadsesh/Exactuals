using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class DeliveryManagerController : GridController<DeliveryManagerEntity, DeliveryManagerGridModel>
    {
        private readonly IBLDeliveryManager _BLLogicClass;

        public DeliveryManagerController(IBLDeliveryManager blDeliveryManager)
        {
            _BLLogicClass = blDeliveryManager;
        }

        protected override List<DeliveryManagerGridModel> GridSearch(DeliveryManagerEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override DeliveryManagerEntity GetRecordDetail(DeliveryManagerEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override DeliveryManagerEntity InternalUpdateExistingDetails(DeliveryManagerEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(newEntity, message);
        }
    }
}
