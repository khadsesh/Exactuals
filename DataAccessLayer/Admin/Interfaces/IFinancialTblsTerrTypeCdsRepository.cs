using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IFinancialTblsTerrTypeCdsRepository : IGenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_getfin_typelst_Result> { }

    public interface IFinancialTblsTerrTypeCdsAUDRepository : IGenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_updfin_typedetail_Result> { }

    public interface IFinancialTblsTerrTypeCdsDetailRepository : IGenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_getfin_typedetail_Result> { }

}
