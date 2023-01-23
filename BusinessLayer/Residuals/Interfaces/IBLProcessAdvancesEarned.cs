using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessAdvancesEarned
    {
        List<ProcessAdvancesEarnedGridModel> GetRecordList(ProcessAdvancesEarnedEntity searchContext, ExceptionMessage message);
    }
}