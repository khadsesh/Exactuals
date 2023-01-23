using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialTblsLangCodes
    {
        List<FinancialTblsLangCodesEntity> GetFinancialLangCodesItem(FinancialTblsLangCodesEntity entity, ExceptionMessage message);
        void AddLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message);
        FinancialTblsLangCodesEntity UpdateLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message);
        void DeleteLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message);
        FinancialTblsLangCodesEntity GetFinancialTblsLangCodeDetail(FinancialTblsLangCodesEntity entity, ExceptionMessage message);
    }
}
