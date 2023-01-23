using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialTblsTerrTypeCds
    {
        List<FinancialTblsTerrTypeCdsEntity> GetFinancialTerrTypeCdsItem(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message);

        void AddTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message);
        FinancialTblsTerrTypeCdsEntity UpdateTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message);
        void DeleteTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message);
        FinancialTblsTerrTypeCdsEntity GetFinancialTerrTypeCdsDetail(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message);
    }
}
