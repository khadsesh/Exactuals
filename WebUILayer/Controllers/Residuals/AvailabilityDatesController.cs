using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class AvailabilityDatesController : GridController<AvailabilityDatesEntity, AvailabilityDatesGridModel>
    {
        private readonly IBLAvailabilityDates _BLLogicClass;

        public AvailabilityDatesController(IBLAvailabilityDates bLAvailabilityDates)
        {
            _BLLogicClass = bLAvailabilityDates;
        }

        protected override List<AvailabilityDatesGridModel> GridSearch(AvailabilityDatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override AvailabilityDatesEntity GetRecordDetail(AvailabilityDatesEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override AvailabilityDatesEntity InternalUpdateExistingDetails(AvailabilityDatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}