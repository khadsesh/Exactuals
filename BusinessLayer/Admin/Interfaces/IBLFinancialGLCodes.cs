using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialGLCodes
    {
        List<FinancialGLCodesEntity> GetFinancialGLCodesItem(FinancialGLCodesEntity SearchContext, ExceptionMessage message);
        FinancialGLCodesEntity GetFinancialGLCodesDetail(FinancialGLCodesEntity SearchContext, ExceptionMessage message);
        void AddFinancialGLCodes(FinancialGLCodesEntity entity, ExceptionMessage message);
        FinancialGLCodesEntity UpdateFinancialGLCodes(FinancialGLCodesEntity entity, ExceptionMessage message);
        List<FinancialGLUpdateCodesEntity> GetFinancialGLUpdateGLCodesItem(FinancialGLCodesEntity SearchContext, ExceptionMessage message);
        FinancialGLCodesEntity UpdateFinancialUpdateGLCodes(FinancialGLCodesEntity entity, ExceptionMessage message);
    }
}
