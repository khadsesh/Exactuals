using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialGLSource
    {
        List<FinancialGLSourceEntity> GetFinancialGLSourceItem(FinancialGLSourceEntity SearchContext, ExceptionMessage message);
        FinancialGLSourceEntity GetFinancialGLSourceDetail(FinancialGLSourceEntity SearchContext, ExceptionMessage message);
        void AddFinancialGLSource(FinancialGLSourceEntity entity, ExceptionMessage message);
        FinancialGLSourceEntity UpdateFinancialGLSource(FinancialGLSourceEntity entity, ExceptionMessage message);
    }
}
