using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialDBLocation
    {
        List<FinancialDBLocationEntity> GetFinancialDBLocationList(FinancialDBLocationEntity SearchContext, ExceptionMessage message);
        FinancialDBLocationEntity GetFinancialDBLocationDetail(FinancialDBLocationEntity SearchContext, ExceptionMessage message);
        FinancialDBLocationEntity UpdateFinancialDBLocation(FinancialDBLocationEntity entity, ExceptionMessage message);
        void AddFinancialDBLocation(FinancialDBLocationEntity entity, ExceptionMessage message);
        void DeleteFinancialDBLocation(FinancialDBLocationEntity entity, ExceptionMessage message);
    }
}
