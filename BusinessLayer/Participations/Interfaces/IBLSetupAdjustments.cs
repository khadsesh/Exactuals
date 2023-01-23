using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLSetupAdjustments
    {
        List<SetupAdjustmentsEntity> GetRecordList(SetupAdjustmentsEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupAdjustmentItemList
    {
        List<SetupAdjustmentItemListEntity> GetRecordList(SetupAdjustmentItemListEntity searchContext, ExceptionMessage message);
    }
}
