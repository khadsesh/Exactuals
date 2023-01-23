using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Rules Minimums Contract Type List
    public class RulesMinimumsContractTypeListRepository : GenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_getTVRule_Min_JobCateglst_Result>, IRulesMinimumsContractTypeListRepository
    {
        public RulesMinimumsContractTypeListRepository() : base(ResProcNames.RulesMinimumsContractTypeList)
        {
        }
        protected override List<RulesMinimumsContractTypeListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_JobCateglst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsContractTypeListEntity
                    {
                        TalentRoleId = a.talent_role_id,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        NewContractTypeCode = a.new_contract_type_cd,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        JobCategoryDescription = a.job_category_cd,
                        ContractTypeDescription = a.contract_type_cd
                    }).ToList();
        }
    }

    public class RulesMinimumsContractTypeListDetailRepository : GenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_getTVRule_Min_JobCateg_detl_Result>, IRulesMinimumsContractTypeListDetailRepository
    {
        public RulesMinimumsContractTypeListDetailRepository() : base(ResProcNames.RulesMinimumsContractTypeListDetail)
        {
        }
        protected override List<RulesMinimumsContractTypeListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_JobCateg_detl_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsContractTypeListEntity
                    {
                        TalentRoleId = a.talent_role_id,
                        NewContractTypeCode = a.new_contract_type_cd,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        JobCategoryCode = a.job_category_cd,
                        ContractTypeCode = a.contract_type_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class RulesMinimumsContractTypeListAUDRepository : GenericSPRepository<RulesMinimumsContractTypeListEntity, npc_sp_res_updTVRule_Min_JobCateg_detl_Result>, IRulesMinimumsContractTypeListAUDRepository
    {
        public RulesMinimumsContractTypeListAUDRepository() : base(ResProcNames.RulesMinimumsContractTypeListAUD)
        {
        }
    }
    #endregion

    #region Rules Minimums Initial Compensation
    public class RulesMinimumInitialCompensationListRepository : GenericSPRepository<RulesMinimumInitialCompensationEntity, npc_sp_res_getcon_mindircomplst_Result>, IRulesMinimumInitialCompensationListRepository
    {
        public RulesMinimumInitialCompensationListRepository() : base(ResProcNames.RulesMinimumInitialCompensationList)
        {
        }
    }

    public class RulesMinimumInitialCompensationDetailRepository : GenericSPRepository<RulesMinimumInitialCompensationDetailEntity, npc_sp_res_getcon_mindircompdtl_Result>, IRulesMinimumInitialCompensationDetailRepository
    {
        public RulesMinimumInitialCompensationDetailRepository() : base(ResProcNames.RulesMinimumInitialCompensationDetail)
        {
        }

        protected override List<RulesMinimumInitialCompensationDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_mindircompdtl_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumInitialCompensationDetailEntity
                    {
                        TotalPages = a.total_pages,
                        GuildRoleDirectorsCompId = a.guild_role_directors_comp_id,
                        MfmCode = a.mfm_cd,
                        MediaCode = a.media_cd,
                        ProductLengthCode = a.product_length_cd,
                        MinimumAmount = a.minimum_amt,
                        TotalRows = a.total_Rows
                    }).ToList();
        }
    }

    public class RulesMinimumInitialCompensationAUDRepository : GenericSPRepository<RulesMinimumInitialCompensationDetailEntity, npc_sp_res_updcon_mindircompdtl_Result>, IRulesMinimumInitialCompensationAUDRepository
    {
        public RulesMinimumInitialCompensationAUDRepository() : base(ResProcNames.RulesMinimumInitialCompensationAUD)
        {
        }
    }

    public class RulesMinimumInitialCompensationHistoryListRepository : GenericSPRepository<RulesMinimumInitialCompensationEntity, npc_sp_res_getcon_mindircomphistlst_Result>, IRulesMinimumInitialCompensationHistoryListRepository
    {
        public RulesMinimumInitialCompensationHistoryListRepository() : base(ResProcNames.RulesMinimumInitialCompensationHistoryList)
        {
        }
    }
    #endregion

    #region Rules Initial Compensation By Job Category
    public class RulesInitialCompByJobCategoryRepository : GenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result>, IRulesInitialCompByJobCategoryRepository
    {
        public RulesInitialCompByJobCategoryRepository() : base(ResProcNames.RulesInitialCompByJobCategoryList) { }
    }

    public class RulesInitialCompByJobCategoryAUDListRepository : GenericSPRepository<RulesInitialCompByJobCategoryAUDEntity, npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result>, IRulesInitialCompByJobCategoryAUDListRepository
    {
        public RulesInitialCompByJobCategoryAUDListRepository() : base(ResProcNames.RulesInitialCompByJobCategoryList)
        {
        }

        protected override List<RulesInitialCompByJobCategoryAUDEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesInitialCompByJobCategoryAUDEntity
                    {
                        GuildRoleDirectorsCompId = a.guild_role_directors_comp_id,
                        ContractVersionId = a.contract_version_id,
                        TalentRoleId = a.talent_role_id,
                        MFMCode = a.mfm_cd,
                        MediaCode = a.media_cd,
                        ProductLengthCode = a.product_length_cd,
                        MinimumAmount = a.minimum_amt,
                        MediaCodeSort = a.media_cd_sort
                    }).ToList();
        }
    }

    public class RulesInitialCompByJobCategoryAUDRepository : GenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_updTVRule_InitComp_by_MFM_MinDetl_net_Result>, IRulesInitialCompByJobCategoryAUDRepository
    {
        public RulesInitialCompByJobCategoryAUDRepository() : base(ResProcNames.RulesInitialCompByJobCategoryAUD) { }
    }

    public class RulesInitialCompByJobCategoryHistoryRepository : GenericSPRepository<RulesInitialCompByJobCategoryEntity, npc_sp_res_getcon_mindircompbyjobcategoryhistlst_Result>, IRulesInitialCompByJobCategoryHistoryRepository
    {
        public RulesInitialCompByJobCategoryHistoryRepository() : base(ResProcNames.RulesInitialCompByJobCategoryHistory) { }
    }
    #endregion

    #region Rules Minimums By Made For Market
    public class RulesMinimumsByMadeForMarketRepository : GenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_getTVRule_Min_Minlst_by_MFM_net_Result>, IRulesMinimumsByMadeForMarketRepository
    {
        public RulesMinimumsByMadeForMarketRepository() : base(ResProcNames.RulesMinimumsByMadeForMarketList, true)
        {
        }

        protected override List<RulesMinimumsByMadeForMarketGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_Minlst_by_MFM_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsByMadeForMarketGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        TalentRoleId = a.talent_role_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        MFMCode = a.mfm_cd,
                        R2MGroupCode = a.r2m_group_cd,
                        Media = a.media,
                        DramaticIndicator = a.dramatic_ind,
                        BudgetAmountFrom = a.budget_amt_from,
                        BudgetAmountTo = a.budget_amt_to,
                        MinimumAmount = a.minimum_amt,
                        MinimumAmountForLessThan15 = a.minimum_amt_1,
                        MinimumAmountFor15 = a.minimum_amt_2,
                        MinimumAmountFor30 = a.minimum_amt_3,
                        MinimumAmountFor60 = a.minimum_amt_4,
                        MinimumAmountFor90 = a.minimum_amt_5,
                        MinimumAmountFor120 = a.minimum_amt_6,
                        MinimumAmountForGreaterThan120 = a.minimum_amt_7,
                        GuildRoleMinimumId = a.guild_role_min_id,
                        MediaCode = a.media_cd,
                        ProductLengthCode = a.product_length_cd
                    }).ToList();
        }
    }

    public class RulesMinimumsByMadeForMarketAUDRepository : GenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_updTVRule_Min_by_MFM_MinDetl_net_Result>, IRulesMinimumsByMadeForMarketAUDRepository
    {
        public RulesMinimumsByMadeForMarketAUDRepository() : base(ResProcNames.RulesMinimumsByMadeForMarketAUD)
        {
        }
    }

    public class RulesMinimumsByMadeForMarketHistoryRepository : GenericSPRepository<RulesMinimumsByMadeForMarketGridModel, npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net_Result>, IRulesMinimumsByMadeForMarketHistoryRepository
    {
        public RulesMinimumsByMadeForMarketHistoryRepository() : base(ResProcNames.RulesMinimumsByMadeForMarketHistory, true)
        {
        }
        protected override List<RulesMinimumsByMadeForMarketGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsByMadeForMarketGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        VersionEffectiveDate = a.version_eff_dt,
                        VersionExpirationDate = a.version_exp_dt,
                        MFMCode = a.mfm_cd,
                        R2MGroupCode = a.r2m_group_cd,
                        Media = a.media,
                        DramaticIndicator = a.dramatic_ind,
                        BudgetAmountFrom = a.budget_amt_from != null ? a.budget_amt_from : Convert.ToDecimal(0.00),
                        BudgetAmountTo = a.budget_amt_to != null ? a.budget_amt_to : Convert.ToDecimal(0.00),
                        MinimumAmountForLessThan15 = a.minimum_amt_1 != null ? a.minimum_amt_1 : Convert.ToDecimal(0.00),
                        MinimumAmountFor15 = a.minimum_amt_2 != null ? a.minimum_amt_2 : Convert.ToDecimal(0.00),
                        MinimumAmountFor30 = a.minimum_amt_3 != null ? a.minimum_amt_3 : Convert.ToDecimal(0.00),
                        MinimumAmountFor60 = a.minimum_amt_4 != null ? a.minimum_amt_4 : Convert.ToDecimal(0.00),
                        MinimumAmountFor90 = a.minimum_amt_5 != null ? a.minimum_amt_5 : Convert.ToDecimal(0.00),
                        MinimumAmountFor120 = a.minimum_amt_6 != null ? a.minimum_amt_6 : Convert.ToDecimal(0.00),
                        MinimumAmountForGreaterThan120 = a.minimum_amt_7 != null ? a.minimum_amt_7 : Convert.ToDecimal(0.00),
                    }).ToList();
        }
    }
    #endregion

    #region Rules Minimums Prime Time Base
    public class RulesMinimumsPrimeTimeBaseRepository : GenericSPRepository<RulesMinimumsPrimeTimeBaseGridModel, npc_sp_res_gettvrule_min_ptblst_Result>, IRulesMinimumsPrimeTimeBaseRepository
    {
        public RulesMinimumsPrimeTimeBaseRepository() : base(ResProcNames.RulesMinimumsPrimeTimeBaseList, true)
        {
        }

        protected override List<RulesMinimumsPrimeTimeBaseGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettvrule_min_ptblst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsPrimeTimeBaseGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractCode = a.talent_role_id,
                        NewContractTypeDesc = a.new_contract_type_desc,
                        Media = a.media,
                        DramaIndicator = a.drama_ind,
                        BaseAmount = a.base_amt,
                        BaseAmountLessThan15 = a.base_amt_1 != null ? a.base_amt_1 : Convert.ToDecimal(0.00),
                        BaseAmount15 = a.base_amt_2 != null ? a.base_amt_2 : Convert.ToDecimal(0.00),
                        BaseAmount30 = a.base_amt_3 != null ? a.base_amt_3 : Convert.ToDecimal(0.00),
                        BaseAmount60 = a.base_amt_4 != null ? a.base_amt_4 : Convert.ToDecimal(0.00),
                        BaseAmount90 = a.base_amt_5 != null ? a.base_amt_5 : Convert.ToDecimal(0.00),
                        BaseAmount120 = a.base_amt_6 != null ? a.base_amt_6 : Convert.ToDecimal(0.00),
                        BaseAmountGreaterThan120 = a.base_amt_7 != null ? a.base_amt_7 : Convert.ToDecimal(0.00),
                        PrimeTimeBaseId = a.prime_time_base_id,
                        MediaCode = a.media_cd,
                        ProductLengthCode = a.product_length_cd,
                    }).ToList();
        }
    }

    public class RuleMinimumsPrimeTimeBaseAUDRepository : GenericSPRepository<RulesMinimumsPrimeTimeBaseEntity, npc_sp_res_updtvrulemin_ptbdetl_Result>, IRuleMinimumsPrimeTimeBaseAUDRepository
    {
        public RuleMinimumsPrimeTimeBaseAUDRepository() : base(ResProcNames.RulesMinimumsPrimeTimeBaseAUD)
        {
        }
    }

    public class RulesMinimumsPrimeTimeBaseHistoryRepository : GenericSPRepository<RulesMinimumsPrimeTimeBaseGridModel, npc_sp_res_gettvrule_min_ptbhistlst_Result>, IRulesMinimumsPrimeTimeBaseHistoryRepository
    {
        public RulesMinimumsPrimeTimeBaseHistoryRepository() : base(ResProcNames.RulesMinimumsPrimeTimeBaseHistoryList, true)
        {
        }

        protected override List<RulesMinimumsPrimeTimeBaseGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettvrule_min_ptbhistlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsPrimeTimeBaseGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        NewContractTypeDesc = a.new_contract_type_desc,
                        VersionEffectiveDateFormatted = a.version_eff_dt != null ? a.version_eff_dt.ToString("MM/dd/yyyy") : null,
                        VersionExpirationDateFormatted = a.version_exp_dt != null ? a.version_exp_dt.ToString("MM/dd/yyyy") : null,
                        Media = a.media,
                        DramaIndicator = a.drama_ind,
                        BaseAmountLessThan15 = a.base_amt_1 != null ? a.base_amt_1 : Convert.ToDecimal(0.00),
                        BaseAmount15 = a.base_amt_2 != null ? a.base_amt_2 : Convert.ToDecimal(0.00),
                        BaseAmount30 = a.base_amt_3 != null ? a.base_amt_3 : Convert.ToDecimal(0.00),
                        BaseAmount60 = a.base_amt_4 != null ? a.base_amt_4 : Convert.ToDecimal(0.00),
                        BaseAmount90 = a.base_amt_5 != null ? a.base_amt_5 : Convert.ToDecimal(0.00),
                        BaseAmount120 = a.base_amt_6 != null ? a.base_amt_6 : Convert.ToDecimal(0.00),
                        BaseAmountGreaterThan120 = a.base_amt_7 != null ? a.base_amt_7 : Convert.ToDecimal(0.00)
                    }).ToList();
        }
    }

    #endregion

    #region Rules Minimums Time and Salary Units
    public class RulesMinimumsTimeSalaryUnitsRepository : GenericSPRepository<RulesMinimumsTimeSalaryUnitsGridModel, npc_sp_res_getTVRule_Min_TSUlst_Result>, IRulesMinimumsTimeSalaryUnitsRepository
    {
        public RulesMinimumsTimeSalaryUnitsRepository() : base(ResProcNames.RulesMinimumsTimeSalaryUnitsList)
        {
        }

        protected override List<RulesMinimumsTimeSalaryUnitsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_TSUlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsTimeSalaryUnitsGridModel
                    {
                        TimeSalaryUnitsId = a.ts_units_id,
                        ContractVersionId = a.contract_version_id,
                        ContractTypeCode = a.contract_type_cd,
                        CommonCode = a.common_cd,
                        TimeUnits = a.time_units != null ? a.time_units : Convert.ToDecimal(0.00),
                        SalaryUnits = a.salary_units != null ? a.salary_units : Convert.ToDecimal(0.00),
                        MaxTimeUnits = a.max_time_units != null ? a.max_time_units : Convert.ToDecimal(0.00),
                        MaxSalaryUnits = a.max_salary_units != null ? a.max_salary_units : Convert.ToDecimal(0.00)
                    }).ToList();
        }
    }

    public class RuleMinimumsTimeSalaryUnitsAUDRepository : GenericSPRepository<RulesMinimumsTimeSalaryUnitsEntity, npc_sp_res_updTVRuleMin_TSUDetl_Result>, IRuleMinimumsTimeSalaryUnitsAUDRepository
    {
        public RuleMinimumsTimeSalaryUnitsAUDRepository() : base(ResProcNames.RulesMinimumsTimeSalaryUnitsAUD)
        {
        }
    }

    public class RulesMinimumsTimeSalaryUnitsHistoryListRepository : GenericSPRepository<RulesMinimumsTimeSalaryUnitsGridModel, npc_sp_res_getTVRule_Min_TSUHistlst_Result>, IRulesMinimumsTimeSalaryUnitsHistoryListRepository
    {
        public RulesMinimumsTimeSalaryUnitsHistoryListRepository() : base(ResProcNames.RulesMinimumsTimeSalaryUnitsHistoryList)
        {
        }

        protected override List<RulesMinimumsTimeSalaryUnitsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_TSUHistlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsTimeSalaryUnitsGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        CommonCode = a.common_cd,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        TimeUnits = a.time_units,
                        SalaryUnits = a.salary_units,
                        MaxTimeUnits = a.max_time_units,
                        MaxSalaryUnits = a.max_salary_units
                    }).ToList();
        }
    }
    #endregion

    #region Rules Minimums
    public class RulesMinimumsRepository : GenericSPRepository<RulesMinimumsGridModel, npc_sp_res_getTVRule_Min_Minlst_net_Result>, IRulesMinimumsRepository
    {
        public RulesMinimumsRepository() : base(ResProcNames.RulesMinimumsList, true)
        {
        }

        protected override List<RulesMinimumsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_Minlst_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        TalentRoleId = a.talent_role_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        R2MGroupCode = a.r2m_group_cd,
                        Media = a.media,
                        MinimumAmount = a.minimum_amt,
                        MinimumAmountForLessThan15 = a.minimum_amt_1,
                        MinimumAmountFor15 = a.minimum_amt_2,
                        MinimumAmountFor30 = a.minimum_amt_3,
                        MinimumAmountFor60 = a.minimum_amt_4,
                        MinimumAmountFor90 = a.minimum_amt_5,
                        MinimumAmountFor120 = a.minimum_amt_6,
                        MinimumAmountForGreaterThan120 = a.minimum_amt_7,
                        GuildRoleMinimumId = a.guild_role_min_id,
                        MediaCode = a.media_cd,
                        ProductLengthCode = a.product_length_cd,
                        SystemCodeDescription = a.system_code_desc
                    }).ToList();
        }
    }

    public class RulesMinimumsAUDRepository : GenericSPRepository<RulesMinimumsEntity, npc_sp_res_updTVRuleMin_MinDetl_net_Result>, IRulesMinimumsAUDRepository
    {
        public RulesMinimumsAUDRepository() : base(ResProcNames.RulesMinimumsAUD)
        {
        }
    }

    public class RulesMinimumsHistoryRepository : GenericSPRepository<RulesMinimumsGridModel, npc_sp_res_getTVRule_Min_MinHistlst_net_Result>, IRulesMinimumsHistoryRepository
    {
        public RulesMinimumsHistoryRepository() : base(ResProcNames.RulesMinimumsHistory, true)
        {
        }

        protected override List<RulesMinimumsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_MinHistlst_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        VersionEffectiveDate = a.version_eff_dt,
                        VersionExpirationDate = a.version_exp_dt,
                        R2MGroupCode = a.r2m_group_cd,
                        Media = a.media,

                        MinimumAmountForLessThan15 = a.minimum_amt_1 != null ? a.minimum_amt_1 : Convert.ToDecimal(0.00),
                        MinimumAmountFor15 = a.minimum_amt_2 != null ? a.minimum_amt_2 : Convert.ToDecimal(0.00),
                        MinimumAmountFor30 = a.minimum_amt_3 != null ? a.minimum_amt_3 : Convert.ToDecimal(0.00),
                        MinimumAmountFor60 = a.minimum_amt_4 != null ? a.minimum_amt_4 : Convert.ToDecimal(0.00),
                        MinimumAmountFor90 = a.minimum_amt_5 != null ? a.minimum_amt_5 : Convert.ToDecimal(0.00),
                        MinimumAmountFor120 = a.minimum_amt_6 != null ? a.minimum_amt_6 : Convert.ToDecimal(0.00),
                        MinimumAmountForGreaterThan120 = a.minimum_amt_7 != null ? a.minimum_amt_7 : Convert.ToDecimal(0.00),
                    }).ToList();
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit  
    public class RulesMinimumsAllocationJobCatListRepository : GenericSPRepository<RulesMinimumsAllocationJobCatEntity, npc_sp_res_getTVRule_Min_AllocJobCateglst_net_Result>, IRulesMinimumsAllocationJobCatListRepository
    {
        public RulesMinimumsAllocationJobCatListRepository() : base(ResProcNames.RulesMinimumsAllocationJobCatList)
        {
        }

        protected override List<RulesMinimumsAllocationJobCatEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_AllocJobCateglst_net_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsAllocationJobCatEntity
                    {
                        UnitsId = a.units_321_id,
                        ContractVersionId = a.contract_version_id,
                        TalentRoleId = a.talent_role_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        R2mGroupCode = a.r2m_group_cd,
                        Units = a.units_321,
                        UnitsPercentage = a.units_321_pct,
                    }).ToList();
        }
    }

    public class RulesMinimumsAllocationJobCatAUDRepository : GenericSPRepository<RulesMinimumsAllocationJobCatEntity, npc_sp_res_updTVRuleMin_AllocJobCategDetl_Result>, IRulesMinimumsAllocationJobCatAUDRepository
    {
        public RulesMinimumsAllocationJobCatAUDRepository() : base(ResProcNames.RulesMinimumsAllocationJobCatAUD)
        {
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit  History
    public class RulesMinimumsAllocationJobCatHistoryListRepository : GenericSPRepository<RulesMinimumsAllocationJobCatHistoryEntity, npc_sp_res_getTVRule_Min_AllocJobCategHistlst_Result>, IRulesMinimumsAllocationJobCatHistoryListRepository
    {
        public RulesMinimumsAllocationJobCatHistoryListRepository() : base(ResProcNames.RulesMinimumsAllocationJobCatHistoryList)
        {
        }

        protected override List<RulesMinimumsAllocationJobCatHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Min_AllocJobCategHistlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesMinimumsAllocationJobCatHistoryEntity
                    {
                        ContractVersionId = a.contract_version_id,
                        NewContractTypeDescription = a.new_contract_type_desc,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        Units = a.units_321,
                        UnitsPercentage = a.No_column_name1,
                    }).ToList();
        }
    }
    #endregion
}