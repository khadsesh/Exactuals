using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Contract Type List
    public class npc_sp_res_getTVRule_Min_JobCateglst_Result
    {
        public int talent_role_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string new_contract_type_cd { get; set; }
        public string new_contract_type_desc { get; set; }
        public string job_category_cd { get; set; }
        public string contract_type_cd { get; set; }
    }

    public class npc_sp_res_getTVRule_Min_JobCateg_detl_Result
    {
        public int talent_role_id { get; set; }
        public string new_contract_type_cd { get; set; }
        public string new_contract_type_desc { get; set; }
        public int? job_category_cd { get; set; }
        public int? contract_type_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
    }

    public class npc_sp_res_updTVRule_Min_JobCateg_detl_Result { }
    #endregion

    #region Minimums Initial Compensation
    public class npc_sp_res_getcon_mindircomplst_Result { }

    public class npc_sp_res_getcon_mindircompdtl_Result
    {
        public int total_pages { get; set; }
        public int guild_role_directors_comp_id { get; set; }
        public string mfm_cd { get; set; }
        public int media_cd { get; set; }
        public int product_length_cd { get; set; }
        public decimal minimum_amt { get; set; }
        public int total_Rows { get; set; }
    }
    public class npc_sp_res_updcon_mindircompdtl_Result { }

    public class npc_sp_res_getcon_mindircomphistlst_Result { }
    #endregion

    #region Initial Compensation by Job Category
    public class npc_sp_res_getTVRule_Min_InitComp_by_MFM_net_Result
    {
        public int guild_role_directors_comp_id { get; set; }
        public int contract_version_id { get; set; }
        public int talent_role_id { get; set; }
        public string mfm_cd { get; set; }
        public int media_cd { get; set; }
        public int? product_length_cd { get; set; }
        public decimal? minimum_amt { get; set; }
        public string media_cd_sort { get; set; }
    }

    public class npc_sp_res_updTVRule_InitComp_by_MFM_MinDetl_net_Result { }

    public class npc_sp_res_getcon_mindircompbyjobcategoryhistlst_Result { }
    #endregion

    #region Minimums By Made For Market
    public class MinimumsByMadeForMarketCommon
    {
        public int contract_version_id { get; set; }
        public int talent_role_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_group_cd { get; set; }
        public string media { get; set; }
        public bool dramatic_ind { get; set; }
        public decimal? budget_amt_from { get; set; }
        public decimal? budget_amt_to { get; set; }
        public decimal? minimum_amt_1 { get; set; }
        public decimal? minimum_amt_2 { get; set; }
        public decimal? minimum_amt_3 { get; set; }
        public decimal? minimum_amt_4 { get; set; }
        public decimal? minimum_amt_5 { get; set; }
        public decimal? minimum_amt_6 { get; set; }
        public decimal? minimum_amt_7 { get; set; }
    }

    public class npc_sp_res_getTVRule_Min_Minlst_by_MFM_net_Result : MinimumsByMadeForMarketCommon
    {
        public decimal? minimum_amt { get; set; }
        public int guild_role_min_id { get; set; }
        public int? media_cd { get; set; }
        public int? product_length_cd { get; set; }
    }

    public class npc_sp_res_updTVRule_Min_by_MFM_MinDetl_net_Result { }

    public class npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net_Result : MinimumsByMadeForMarketCommon
    {
        public string version_eff_dt { get; set; }
        public string version_exp_dt { get; set; }
    }

    #endregion

    #region Minimums
    public class npc_sp_res_getTVRule_Min_Minlst_net_Result
    {
        public int contract_version_id { get; set; }
        public int talent_role_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string media { get; set; }
        public string r2m_group_cd { get; set; }
        public decimal? minimum_amt_1 { get; set; }
        public decimal? minimum_amt_2 { get; set; }
        public decimal? minimum_amt_3 { get; set; }
        public decimal? minimum_amt_4 { get; set; }
        public decimal? minimum_amt_5 { get; set; }
        public decimal? minimum_amt_6 { get; set; }
        public decimal? minimum_amt_7 { get; set; }
        public int guild_role_min_id { get; set; }
        public int? media_cd { get; set; }
        public int? product_length_cd { get; set; }
        public decimal? minimum_amt { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_res_updTVRuleMin_MinDetl_net_Result { }

    public class npc_sp_res_getTVRule_Min_MinHistlst_net_Result : npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net_Result { }
    #endregion    

    #region Minimums Prime Time Base
    public class npc_sp_res_gettvrule_min_ptblst_Result
    {
        public int contract_version_id { get; set; }
        public int talent_role_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string media { get; set; }
        public int drama_ind { get; set; }
        public decimal? base_amt { get; set; }
        public decimal? base_amt_1 { get; set; }
        public decimal? base_amt_2 { get; set; }
        public decimal? base_amt_3 { get; set; }
        public decimal? base_amt_4 { get; set; }
        public decimal? base_amt_5 { get; set; }
        public decimal? base_amt_6 { get; set; }
        public decimal? base_amt_7 { get; set; }
        public int prime_time_base_id { get; set; }
        public int media_cd { get; set; }
        public int product_length_cd { get; set; }

    }
    public class npc_sp_res_gettvrule_min_ptbhistlst_Result
    {
        public int contract_version_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public DateTime version_eff_dt { get; set; }
        public DateTime version_exp_dt { get; set; }
        public string media { get; set; }
        public int drama_ind { get; set; }
        public decimal? base_amt_1 { get; set; }
        public decimal? base_amt_2 { get; set; }
        public decimal? base_amt_3 { get; set; }
        public decimal? base_amt_4 { get; set; }
        public decimal? base_amt_5 { get; set; }
        public decimal? base_amt_6 { get; set; }
        public decimal? base_amt_7 { get; set; }
    }
    public class npc_sp_res_updtvrulemin_ptbdetl_Result { }
    #endregion

    #region Minimums Time And Salary Unit
    public class npc_sp_res_getTVRule_Min_TSUlst_Result
    {
        public int ts_units_id { get; set; }
        public int contract_version_id { get; set; }
        public int contract_type_cd { get; set; }
        public string common_cd { get; set; }
        public decimal? time_units { get; set; }
        public decimal? salary_units { get; set; }
        public decimal? max_time_units { get; set; }
        public decimal? max_salary_units { get; set; }
    }
    public class npc_sp_res_getTVRule_Min_TSUHistlst_Result
    {

        public int contract_version_id { get; set; }
        public string common_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public decimal time_units { get; set; }
        public decimal salary_units { get; set; }
        public decimal max_time_units { get; set; }
        public decimal max_salary_units { get; set; }
    }
    public class npc_sp_res_updTVRuleMin_TSUDetl_Result { }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit
    public class npc_sp_res_getTVRule_Min_AllocJobCateglst_net_Result
    {
        public int? units_321_id { get; set; }
        public int? contract_version_id { get; set; }
        public int? talent_role_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string r2m_group_cd { get; set; }
        public decimal? units_321 { get; set; }
        public decimal? units_321_pct { get; set; }
    }

    public class npc_sp_res_updTVRuleMin_AllocJobCategDetl_Result { }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public class npc_sp_res_getTVRule_Min_AllocJobCategHistlst_Result
    {
        public int? contract_version_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public decimal? units_321 { get; set; }
        public decimal? No_column_name1 { get; set; }
    }
    #endregion
}
