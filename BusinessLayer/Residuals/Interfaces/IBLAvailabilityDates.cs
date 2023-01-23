using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLAvailabilityDates
    {
        List<AvailabilityDatesGridModel> GetRecordList(AvailabilityDatesEntity searchContext, ExceptionMessage message);
        AvailabilityDatesEntity Update(AvailabilityDatesEntity updateEntity, ExceptionMessage message);
    }
}