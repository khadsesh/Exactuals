using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;
using System.Collections.Generic;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IFinancialTblsTerritoryCodesListRepository : IGenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_getfin_terrlst_Result> { }
    public interface IFinancialTblsTerritoryCodesDetailRepository: IGenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_getfin_terrdetail_Result> { }
    public interface IFinancialTblsTerritoryCodesDetailAUDRepository : IGenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_updfin_terrdetail_Result> { }
    public interface IFinancialTblsTerritoryCodesCopyMoveRepository: IGenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_updfin_terrlstcm_Result> { }    
}
