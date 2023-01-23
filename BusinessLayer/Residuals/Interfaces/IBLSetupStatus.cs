using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLSetupStatus
    {
        List<SetupStatusGridModel> GetRecordList(SetupStatusEntity searchContext, ExceptionMessage message);
        SetupStatusEntity GetRecordDetail(SetupStatusEntity searchContext, ExceptionMessage message);
        SetupStatusEntity Update(SetupStatusEntity searchContext, ExceptionMessage message);
    }
}