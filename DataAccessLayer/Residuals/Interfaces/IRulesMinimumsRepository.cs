using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Rules Minimums Contract Type List
    public interface IRulesMinimumsContractTypeListRepository : IGenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_getTVRule_Min_JobCateglst_Result> { }
    public interface IRulesMinimumsContractTypeListDetailRepository : IGenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_getTVRule_Min_JobCateg_detl_Result> { }
    public interface IRulesMinimumsContractTypeListAUDRepository : IGenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_updTVRule_Min_JobCateg_detl_Result> { }
    #endregion

    #region Rules Minimums Initial Compensation
    public interface IRulesMinimumInitialCompensationListRepository : IGenericSPRepository<RulesMinimumInitialCompensationEntity, npc_sp_res_getcon_mindircomplst_Result> { }
    public interface IRulesMinimumInitialCompensationDetailRepository : IGenericSPRepository<RulesMinimumInitialCompensationDetailEntity, npc_sp_res_getcon_mindircompdtl_Result> { }
    public interface IRulesMinimumInitialCompensationAUDRepository : IGenericSPRepository<RulesMinimumInitialCompensationDetailEntity, npc_sp_res_updcon_mindircompdtl_Result> { }
    public interface IRulesMinimumInitialCompensationHistoryListRepository : IGenericSPRepository<RulesMinimumInitialCompensationEntity, npc_sp_res_getcon_mindircomphistlst_Result> { }
    #endregion

    #region Rules Minimums By Made For Market
    public interface IRulesMinimumsByMadeForMarketRepository : IGenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_getTVRule_Min_Minlst_by_MFM_net_Result> { }
    public interface IRulesMinimumsByMadeForMarketAUDRepository : IGenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_updTVRule_Min_by_MFM_MinDetl_net_Result> { }
    public interface IRulesMinimumsByMadeForMarketHistoryRepository : IGenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net_Result> { }
    #endregion

    #region Rules Initial Compensation By Job Category
    public interface IRulesInitialCompByJobCategoryRepository : IGenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result> { }
    public interface IRulesInitialCompByJobCategoryAUDListRepository : IGenericSPRepository<RulesInitialCompByJobCategoryAUDEntity, npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result> { }
    public interface IRulesInitialCompByJobCategoryAUDRepository : IGenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_updTVRule_InitComp_by_MFM_MinDetl_net_Result> { }
    public interface IRulesInitialCompByJobCategoryHistoryRepository : IGenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_getcon_mindircompbyjobcategoryhistlst_Result> { }
    #endregion

    #region Rules Minimums
    public interface IRulesMinimumsRepository : IGenericSPRepository<RulesMinimumsGridModel, npc_sp_res_getTVRule_Min_Minlst_net_Result> { }
    public interface IRulesMinimumsAUDRepository : IGenericSPRepository<RulesMinimumsEntity, npc_sp_res_updTVRuleMin_MinDetl_net_Result> { }
    public interface IRulesMinimumsHistoryRepository : IGenericSPRepository<RulesMinimumsGridModel, npc_sp_res_getTVRule_Min_MinHistlst_net_Result> { }
    #endregion

    #region Rules Minimums Prime Time Base
    public interface IRulesMinimumsPrimeTimeBaseRepository : IGenericSPRepository<RulesMinimumsPrimeTimeBaseGridModel, npc_sp_res_gettvrule_min_ptblst_Result> { }
    public interface IRuleMinimumsPrimeTimeBaseAUDRepository : IGenericSPRepository<RulesMinimumsPrimeTimeBaseEntity, npc_sp_res_updtvrulemin_ptbdetl_Result> { }
    public interface IRulesMinimumsPrimeTimeBaseHistoryRepository : IGenericSPRepository<RulesMinimumsPrimeTimeBaseGridModel, npc_sp_res_gettvrule_min_ptbhistlst_Result> { }
    #endregion

    #region Rules Minimums Time and Salary Units
    public interface IRulesMinimumsTimeSalaryUnitsRepository : IGenericSPRepository<RulesMinimumsTimeSalaryUnitsGridModel, npc_sp_res_getTVRule_Min_TSUlst_Result> { }
    public interface IRuleMinimumsTimeSalaryUnitsAUDRepository : IGenericSPRepository<RulesMinimumsTimeSalaryUnitsEntity, npc_sp_res_updTVRuleMin_TSUDetl_Result> { }
    public interface IRulesMinimumsTimeSalaryUnitsHistoryListRepository : IGenericSPRepository<RulesMinimumsTimeSalaryUnitsGridModel, npc_sp_res_getTVRule_Min_TSUHistlst_Result> { }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit
    public interface IRulesMinimumsAllocationJobCatListRepository : IGenericSPRepository<RulesMinimumsAllocationJobCatEntity, npc_sp_res_getTVRule_Min_AllocJobCateglst_net_Result> { }
    public interface IRulesMinimumsAllocationJobCatAUDRepository : IGenericSPRepository<RulesMinimumsAllocationJobCatEntity, npc_sp_res_updTVRuleMin_AllocJobCategDetl_Result> { }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public interface IRulesMinimumsAllocationJobCatHistoryListRepository : IGenericSPRepository<RulesMinimumsAllocationJobCatHistoryEntity, npc_sp_res_getTVRule_Min_AllocJobCategHistlst_Result> { }
    #endregion
}
