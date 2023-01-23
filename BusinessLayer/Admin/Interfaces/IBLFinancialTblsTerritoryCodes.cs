using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialTblsTerritoryCodes
    {
        List<FinancialTblsTerritoryCodesEntity> GetFinancialTblsTerritoryTreeList(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
        FinancialTblsTerritoryCodesEntity GetFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
        FinancialTblsTerritoryCodesEntity UpdateFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
        void SaveFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
        void DeleteTerritoryCodes(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
        void CopyMoveTerritoryCodes(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message);
    }
}
