using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLSetupProductTalentList
    {
        List<SetupProductTalentEntity> GetRecordList(SetupProductTalentModelEntity searchContext, ExceptionMessage message);
        SetupProductTalentModelEntity GetRecordDetail(SetupProductTalentModelEntity searchContext, ExceptionMessage message);
        SetupProductTalentModelEntity AddUpdateDelete(SetupProductTalentModelEntity searchContext, ExceptionMessage message);
    }
}