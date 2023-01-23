using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{    
    public interface IFinancialTblsLangCodesRepository : IGenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_getfin_langlst_Result> { }
    public interface IFinancialTblsLangCodesAUDRepository : IGenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_updfin_langdetail_Result> { }
    public interface IFinancialTblsLangCodesDetailRepository : IGenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_getfin_langdetail_Result> { }
}
