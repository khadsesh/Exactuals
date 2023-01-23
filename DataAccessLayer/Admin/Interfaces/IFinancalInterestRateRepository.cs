using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;


namespace DataAccessLayer.Admin.Interfaces
{
    public interface IFinancialInterestRateSearchRepository : IGenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratelst_Result> { };
    public interface IFinancialInterestRateDetailRepository : IGenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratedetail_Result> { };
    public interface IFinancialInterestRateUpdateDetailRepository : IGenericSPRepository<InterestRateEntity, npc_sp_com_updfin_intratedetail_Result> { };
    public interface IFinancialInterestRateNextDayRepository : IGenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratenextday_Result> { };
    public interface IFinancialInterestRateNextDayEditRepository : IGenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratenextdayedit_Result> { };
}
