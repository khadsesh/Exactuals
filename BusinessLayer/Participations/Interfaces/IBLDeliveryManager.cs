using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLDeliveryManager
    {
        List<DeliveryManagerGridModel> GetRecordList(DeliveryManagerEntity searchContext, ExceptionMessage message);
        List<PayeeSearchEntity> GetPayeeList(PayeeSearchEntity searchContext, ExceptionMessage message);
        DeliveryManagerEntity Update(DeliveryManagerEntity updateEntity, ExceptionMessage message);
    }
}