using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialTblsCurrencyRate
    {
        List<FinancialTblsCurrencyRateEntity> GetFinancialTablesCurrencyRates(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message);
        FinancialTblsCurrencyRateEntity GetFinancialTablesCurrencyDetail(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message);
        void AddFinancialTablesCurrencyRate(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message);
        FinancialTblsNextTableEntity GetNextDateInterval(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message);
        FinancialTblsCurrencyRateEntity UpdateFinancialTablesCurrencyRate(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message);
    }
}
