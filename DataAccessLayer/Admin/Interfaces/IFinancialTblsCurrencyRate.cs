using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IFinancialTblsCurrencyRateRepository : IGenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_getfin_excratelst_Result> { }
    public interface IFinancialTblsCurrencyRateDetailRepository : IGenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_getfin_excratedetail_Result> { }
    public interface IFinancialTblsCurrencyRateDetailAUDRepository : IGenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_updfin_excratedetail_Result> { }
    public interface IFinancialTblsCurrencyRateNextDayRepository : IGenericSPRepository<FinancialTblsNextTableEntity, npc_sp_com_getfin_excratenextday_Result> { }

}
