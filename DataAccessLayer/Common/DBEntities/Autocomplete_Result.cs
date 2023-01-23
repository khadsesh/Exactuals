using System;
namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_par_getcov_signee_Result
    {
        public string system_userid { get; set; }
        public string fullname { get; set; }
        public bool default_signee { get; set; }
    }

    public class npc_sp_par_getstmt_adjconlst_Result
    {
        public int? contract_id { get; set; }
        public string contract_nbr { get; set; }
        public int? stmt_id { get; set; }
        public string obligation { get; set; }
    }

    public class npc_sp_par_getset_stmtprodlst_Result
    {
        public int product_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_constmtexiststmtlst_Result
    {
        public int Pcontract_id { get; set; }
        public int stmt_id { get; set; }
        public string oblig_nbr { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_getque_commentsreasonlst_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_getset_congrpdetail_dept_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_par_getset_conexhiblst_Result
    {
        public string group_id { get; set; }
        public string contract_id { get; set; }
        public int stmt_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_getset_stmttriggerlst_Result
    {
        public int stmt_id { get; set; }
        public string stmt_desc { get; set; }
        public string No_column_name1 { get; set; }
        public string enable_prorate_ind { get; set; }
    }

    public class npc_sp_par_getset_likestmtlst_Result
    {
        public int stmt_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_getset_multi_product_heading_Result
    {
        public string mpm_number { get; set; }
        public string multi_product_heading { get; set; }
    }

    public class npc_sp_par_getset_conlikecontract_Result
    {
        public int contract_id { get; set; }
        public string contract_nbr { get; set; }
    }

    public class npc_sp_par_getset_condetail_terrlst_Result
    {
        public int cont_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_sapglaccount_Result
    {
        public int system_cd { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_res_getset_wga_flags_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_com_getpymtDelivery_syscode_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_par_getset_constklst_Result
    {
        public int stk_role_id { get; set; }
        public string sname { get; set; }
    }

    public class npc_sp_par_getwiz_breakstmtlst_Result
    {
        public int grp_breakeven_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_get_work_state_Result
    {
        public int pay_tax_cd { get; set; }
        public string pay_tax_abbr { get; set; }
        public int usage_ind { get; set; }
        public DateTime created_dt { get; set; }
        public string pay_tax_desc { get; set; }
    }

    public class npc_sp_par_get_eventlst_Result
    {
        public int event_cd { get; set; }
        public string event_desc { get; set; }
    }

    public class npc_sp_par_gettemp_stmtlst_Result
    {
        public int stmt_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_getwiz_TV_presstmtlst_Result
    {
        public int stmt_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_getwiz_TV_rollup_stmtlst_Result
    {
        public int wizard_tv_stmt_id { get; set; }
        public string stmt_desc { get; set; }
        public int major_sort { get; set; }
    }

    public class npc_sp_par_getwiz_TV_sameas_stmtlst_Result
    {
        public int wizard_tv_stmt_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_par_getwiz_TV_stmtlst_Result
    {
        public int stmt_id { get; set; }
        public string stmt_desc { get; set; }
    }

    public class npc_sp_pmq_getperiod_values_Result
    {
        public string period { get; set; }
    }

    public class npc_sp_pmq_getque_lst_Status_Result
    {
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_getset_stmtddlblst_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string mpm_number { get; set; }
    }

    public class npc_sp_par_getset_stmtitmincexcfinsrclst_Result
    {
        public string source_cd { get; set; }
        public string source_desc { get; set; }
    }

    public class npc_sp_stg_gettds_label_cd_Result
    {
        public string label_cd { get; set; }
        public string label_desc { get; set; }
    }

    public class npc_sp_par_get_stmtProdSelection_Result
    {
        public string selection { get; set; }
        public string title { get; set; }
    }

    public class npc_sp_par_getwiz_TV_stmt_prodlst_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_getset_stmtItemIntRateFreqdetail_Result
    {
        public int? financial_index_cd { get; set; }
        public int? index_rate_freq_cd { get; set; }
        public int? index_rate_source_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_par_getset_schAlst_Result
    {
        public int COLUMN_ID { get; set; }
        public string COLUMN_HEADING_3 { get; set; }
        public int column_seq_nbr { get; set; }
        public string column_Cd { get; set; }
    }

    public class npc_sp_par_getset_stmtterrlst_Result
    {
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
    }

    public class npc_sp_res_getrule_gldlst_Result
    {
        public int stk_id { get; set; }
        public int stk_role_id { get; set; }
        public string corporate_nm { get; set; }
    }

    public class npc_sp_par_getset_stmtitmcell_stmtlst_Result
    {
        public int process_stmt_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtcollst_Result
    {
        public int system_cd { get; set; }
        public int column_seq_nbr { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitm_updatesellst_Result
    {
        public int contract_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_pmq_get_hist_lst_Status_Result
    {
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_getstmt_adjprdlst_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_getstmt_adjitmdetailr2mlst_Result
    {
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
    }

    public class npc_sp_par_getstmt_adjDataOriginLst_Result
    {
        public string data_origin_source_cd { get; set; }
        public string data_origin_cd { get; set; }
        public string data_origin_desc { get; set; }
    }

    public class npc_sp_par_getstmt_3rdPartStmtLst_Result
    {
        public int process_stmt_id { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmincexc_salescatlst_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_par_get_batreq_constmtlst_Result
    {
        public int stmt_id { get; set; }
        public string participant_nm { get; set; }
    }

    public class npc_sp_par_get_Email_Status_Result
    {
        public int system_cd { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_gettemp_stmtfeeitmlst_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
    }

    public class npc_sp_par_getque_stmtroutelst_Result
    {
        public int route_id { get; set; }
        public string route_desc { get; set; }
    }

    public class npc_sp_par_getque_userlst_Result
    {
        public string system_userid { get; set; }
        public string fullname { get; set; }
    }

    public class npc_sp_par_getque_rolelst_Result
    {
        public int resp_dept_cd { get; set; }
        public int resp_job_title_cd { get; set; }
        public string dept { get; set; }
        public string job { get; set; }
    }

    public class npc_sp_com_getque_OTS_userlst_Result
    {
        public string system_userid { get; set; }
        public string fullname { get; set; }
        public string default_userid_flag { get; set; }
    }

    public class tp_contract_group_Result
    {
        public int group_id { get; set; }
        public string contract_group_desc { get; set; }
    }

    public class npc_sp_par_getque_stmtlst_periods_Result
    {
        public string day_id { get; set; }
        public string period_end { get; set; }
        public DateTime? max_created_dt { get; set; }
        public Boolean latest_run_ind { get; set; }

    }

    public class npc_get_statements_by_group_and_day_Result
    {
        public int stmt_id { get; set; }
        public string full_desc { get; set; }
    }

    public class npc_sp_res_getTV_pymtstatuslst_Result
    {
        public Boolean selected_ind { get; set; }
        public int system_cd { get; set; }
        public string short_desc { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_res_getTV_guildlst_Result
    {
        public Boolean check_guild { get; set; }
        public int stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public int seq { get; set; }
    }

    public class npc_sp_res_getTV_reportgroup_Result
    {
        public Boolean selected_ind { get; set; }
        public string rpt_group_cd { get; set; }
        public string rpt_desc { get; set; }
    }

    public class npc_sp_res_getTV_r2mgrouplst_Result
    {
        public Boolean check_r2m { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_getTV_r2mlst_Result
    {
        public string check_r2m { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string r2m_group_cd { get; set; }
    }

    public class npc_sp_res_getset_taldetailcontractlst_Result
    {
        public string contract_desc { get; set; }
        public int contract_version_id { get; set; }
        public int seq { get; set; }
        public string version_name { get; set; }
        public int selected_ind { get; set; }
        public int guild_stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public string setup_complete_dt { get; set; }
    }

    public class npc_sp_res_getTV_r2mgrouplst_with_indicator_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public string revenue_usage_ind { get; set; }
        public int seq { get; set; }
    }

    public class npc_sp_res_getset_taltallst_net_Result
    {
        public int talent_mfm_id { get; set; }
        public int guild_stk_role_id { get; set; }
        public int talent_stk_role_id { get; set; }
        public string talen_nm_tax_id { get; set; }
        public string guild_name { get; set; }
    }

    public class npc_sp_res_gettal_payeelst_adj_net_Result
    {
        public int payee_id { get; set; }
        public string payee_nm { get; set; }
    }

    public class npc_sp_res_getTV_preparerlst_Result
    {
        public int selected_ind { get; set; }
        public string res_preparer_userid { get; set; }
        public string preparer_name { get; set; }
    }

    public class npc_sp_res_getTV_calctype_Result
    {
        public int check_calc_type_cd { get; set; }
        public string calc_type_cd { get; set; }
        public string calc_type_desc { get; set; }
    }
    public class npc_sp_res_getTV_procbatchinitiatedby_Result
    {
        public string initiated_userid { get; set; }
        public string initiated_user { get; set; }
    }

    public class npc_sp_res_getset_taldetailoverridecontractlst_Result
    {
        public int contract_version_id { get; set; }
        public string contract_desc { get; set; }
    }

    public class npc_sp_res_getset_taldetailpayeelst_unassigned_net_Result
    {
        public string stk_role_id { get; set; }
        public string value_column { get; set; }
        public string text_column { get; set; }
    }

    public class npc_sp_res_getTV_Selectionlst_Result
    {
        public int sysprod { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_getcon_gldoblmfmlst_Result
    {
        public string mfm_cd { get; set; }
        public string mfm_desc { get; set; }
    }

    public class npc_sp_res_gettal_appmin_talentrolelst_Result
    {
        public int talent_role_id { get; set; }
        public string description { get; set; }
    }

    public class npc_sp_res_gettal_talentrolelst_Result
    {
        public int talent_role_id { get; set; }
        public string description { get; set; }
    }

    public class npc_sp_res_getTVRule_Min_JobCateglst_by_contract_Result
    {
        public int talent_role_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string combinedvalues { get; set; }
        public string new_contract_type_cd { get; set; }
        public string new_contract_type_desc { get; set; }
        public string job_category_cd { get; set; }
        public string contract_type_cd { get; set; }
    }

    public class npc_sp_com_getprd_location_net_Result
    {
        public string pay_tax_desc { get; set; }
        public decimal? days_at_location { get; set; }
        public string pay_tax_abbr { get; set; }
        public string pay_tax_cd { get; set; }
        public int default_st_ind { get; set; }
        public string pay_tax_cd_desc { get; set; }
    }

    public class npc_sp_res_getset_taldetailr2mlst_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_gettal_payeelst2_Result
    {
        public string desc1 { get; set; }
        public int? beneficiary_ind { get; set; }
        public int? payee_id { get; set; }
        public int? payee_stk_role_id { get; set; }
    }

    public class npc_sp_res_getTV_usagepreparerlst_Result
    {
        public int selected_ind { get; set; }
        public string res_preparer_userid { get; set; }
        public string preparer_name { get; set; }
    }
    public class npc_sp_res_getTV_procbatchdetail_r2mgrouplst_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public int seq { get; set; }
    }
    public class npc_sp_res_getTV_usagemfmr2mlst_net_Result
    {
        public int selected_ind { get; set; }
        public string code { get; set; }
        public string description { get; set; }
        public string code_description { get; set; }
    }

    public class npc_sp_res_getTV_procbatchdetailrunlist_net_Result
    {
        public int run_id { get; set; }
        public int run_nbr { get; set; }
        public string r2m_desc { get; set; }
        public string run_nbr_r2m_desc { get; set; }
        public string historical_ind { get; set; }
        public string No_column_name1 { get; set; }
        public string datavalue { get; set; }
    }

    public class npc_sp_res_getr2mgroup_lst_Result
    {
        public string r2m_Group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_getset_prd_freewinoverridelst_Result
    {
        public int system_cd { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_res_getset_proddetail_alloc_excludes_Result
    {
        public string exclude_ind { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
    }

    public class npc_sp_res_getTV_statuslst_Result
    {
        public Boolean selected_ind { get; set; }
        public int system_cd { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_res_getset_talpymtoverridesr2mlst_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_getset_talpymtoverridesruletypelst_Result
    {
        public string rule_type_cd { get; set; }
        public string rule_desc { get; set; }
    }

    public class npc_sp_res_getset_talpymtoverrideslevellst_Result
    {
        public int? level_nbr { get; set; }
    }

    public class npc_sp_res_get_product_payee_list_Result
    {
        public string type { get; set; }
        public string legacy_id { get; set; }
        public int stk_role_id { get; set; }
        public string ssn_taxid { get; set; }
        public string NAME { get; set; }
        public string payee_type_desc { get; set; }
        public int major_sort { get; set; }
        public string complete_string { get; set; }
        public int talent_stk_role_id { get; set; }
    }

    public class npc_sp_res_getset_taldetailguild_Result
    {
        public int guild_stk_role_id { get; set; }
        public string guild_name { get; set; }
    }

    public class npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result
    {
        public int terr_pct_template_id { get; set; }
        public string terr_pct_template_desc { get; set; }
    }

    public class npc_sp_res_getTVRule_Min_alloc_options_Result
    {
        public string name { get; set; }
        public string alloc_salary_ind { get; set; }
        public string alloc_job_category { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtlrevitemlst_Result
    {
        public int? product_item_id { get; set; }
        public string item_cd { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtl_jobcat_Result
    {
        public int? talent_role_id { get; set; }
        public int guild_stk_role_id { get; set; }
        public int new_contract_type_cd { get; set; }
        public string new_contract_type_desc { get; set; }
        public string job_category_cd { get; set; }
        public string contract_type_cd { get; set; }
    }

    public class npc_sp_res_getTVRule_Min_JobCateglst_Result
    {
        public int talent_role_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string new_contract_type_cd { get; set; }
        public string new_contract_type_desc { get; set; }
        public string job_category_cd { get; set; }
        public string contract_type_cd { get; set; }
    }

    public class npc_sp_res_getcon_convernamelst_Result
    {
        public int? version_name_id { get; set; }
        public string version_name { get; set; }
    }

    public class npc_sp_res_getcon_converpriorconlst_Result
    {
        public int? contract_version_id { get; set; }
        public string prior_contract { get; set; }
        public DateTime? version_eff_dt { get; set; }
    }

    public class npc_sp_res_getcon_conparentverlst_Result
    {
        public int? contract_version_id { get; set; }
        public string parent_contract { get; set; }
        public DateTime? version_eff_dt { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtlr2mlst_Result
    {
        public int? market_matrix_id { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtlcalclst_Result
    {
        public string formula_cd { get; set; }
        public string formula_desc { get; set; }
        public string agg_mkt_ind { get; set; }
        public string revenue_based_ind { get; set; }
    }

    public class npc_sp_res_getTVRule_Pen_PenCodeLst_net_Result
    {
        public int? guild_stk_role_id { get; set; }
        public string sname { get; set; }
        public string pension_cd { get; set; }
        public decimal? pension_cd_pct { get; set; }
        public string combined_pension_cd_pct { get; set; }
    }

    public class npc_sp_res_getset_taldetailpayeelookuplst_net_Result
    {
        public string type { get; set; }
        public int? legacy_id { get; set; }
        public int? stk_role_id { get; set; }
        public int? ssn_taxid { get; set; }
        public string name { get; set; }
        public string payee_type_desc { get; set; }
        public int? major_sort { get; set; }
        public string complete_string { get; set; }
        public string legacy_and_stk_role_id { get; set; }
        public int? delivery { get; set; }
        public int? Method { get; set; }
    }

    public class npc_sp_res_getproc_recipientlst_net_Result
    {
        public string fname { get; set; }
        public string mname { get; set; }
        public string lname { get; set; }
        public string FullName { get; set; }
        public string system_userid { get; set; }
        public int? min_daily_hours { get; set; }
        public int job_title_cd { get; set; }
        public int dept_cd { get; set; }
    }

    public class npc_sp_res_getset_prodcontractguild_contractlst_Result
    {
        public int? contract_version_id { get; set; }
        public string prior_contract { get; set; }
        public DateTime? version_eff_dt { get; set; }
    }

    public class npc_sp_com_getera_product_type_Result
    {
        public string era_product_type_cd { get; set; }
        public string era_product_type_desc { get; set; }
    }

    public class npc_sp_com_get_product_mpm_number_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_com_get_product_family_title_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_com_get_product_issue_title_Result
    {
        public string No_column_name1 { get; set; }
        public string mpm_number { get; set; }
    }

    public class npc_sp_com_get_product_ppc_number_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_getresidual_users_Result
    {
        public string system_userid { get; set; }
        public string fullname { get; set; }
    }

    public class npc_sp_res_getprd_updnbrlst_Result
    {
        public string updnbr { get; set; }
    }

    public class npc_sp_res_getprd_prodnbrlst_Result
    {
        public string value { get; set; }
        public string cross_ref_num { get; set; }
    }

    public class npc_sp_res_get_product_availablity_date_r2m_group_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_res_get_product_availablity_date_platform_Result
    {
        public string platform_name { get; set; }
        public int platform_id { get; set; }
    }
    public class npc_sp_res_getTV_usagemfmr2mlst_Result
    {
        public int selected_ind { get; set; }
        public string code { get; set; }
        public string description { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES26dtlzonelst_Result
    {
        public string system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_res_getTV_monitor_offline_actions_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_res_getTV_batchtype_Result
    {
        public int batch_type_cd { get; set; }
        public string batch_type_desc { get; set; }
    }

    public class npc_sp_pmq_get_status_lst_Result
    {
        public int system_cd { get; set; }
        public string status { get; set; }
    }

    public class npc_sp_par_asr_get_all_asr_rules_Result
    {
        public int rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
    }

    public class npc_sp_par_get_asr_contract_group_lst_Result
    {
        public string contract_group_nbr { get; set; }
        public string contract_group_desc { get; set; }
    }

    public class npc_sp_par_get_asr_contract_group_participant_lst_Result
    {
        public int participant_id { get; set; }
        public string participant_name { get; set; }
    }

    public class npc_sp_par_get_asr_job_status_lst_Result
    {
        public int system_cd { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_opsc_get_product_list_Result
    {
        public string productname { get; set; }
    }

    public class npc_sp_par_opsc_get_prod_owner_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }
}