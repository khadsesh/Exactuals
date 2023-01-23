using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Common
    public class RulesBaseEntity
    {
        public int? total_pages { get; set; }
        public int? contract_rev_pct_id { get; set; }
        public int? contract_rev_min_id { get; set; }
        public int? contract_base_1980_id { get; set; }
        public int? contract_usage_min_id { get; set; }
        public int? contract_talent_ceiling_id { get; set; }
        public int? dist_gross_pct_id { get; set; }
        public int? contract_nwptb_id { get; set; }
        public int? contract_plateau_id { get; set; }
        public int? contract_nwptb_hitchcock_id { get; set; }
        public int? contract_break_amt_wga_id { get; set; }
        public int? contract_zone_pct_id { get; set; }
    }

    public class npc_sp_res_getcon_conhierlst_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string row_desc { get; set; }
        public string flag { get; set; }
        public int? guild_stk_role_id { get; set; }
        public int? version_name_id { get; set; }
        public int? contract_version_id { get; set; }
        public int lvl { get; set; }
        public int lvl2 { get; set; }
        public int? lvl3 { get; set; }
        public int? contract_id { get; set; }
    }

    public class npc_sp_res_getcon_conheader_Result
    {
        public string guild_name { get; set; }
        public string version_name { get; set; }
        public string version_eff_dt { get; set; }
        public string version_exp_dt { get; set; }
        public string air_release_eff_dt { get; set; }
        public string allocation_type { get; set; }
    }

    public class npc_sp_res_getcon_gldoblmfmcalclst_Result
    {
        public int contract_market_id { get; set; }
        public string r2m_group_desc { get; set; }
        public string formula_desc { get; set; }
        public string default_ind { get; set; }
        public string length_formula { get; set; }
        public Boolean? high_budget_ind { get; set; }
        public int market_matrix_id { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtlsel_Result
    {
        public string formula_desc { get; set; }
        public string length_formula { get; set; }
        public string pension_ind { get; set; }
        public string inclusive_ind { get; set; }
        public string agg_mkt_ind { get; set; }
        public string market_comment { get; set; }
        public string formula_cd { get; set; }
        public string high_budget_cd { get; set; }
        public string item_cd { get; set; }
        public string dramatic_ind { get; set; }
        public string default_ind { get; set; }
        public string approved_ind { get; set; }
    }

    public class npc_sp_res_getcon_gldobldtl_Result
    {
        public int? market_matrix_id { get; set; }
        public string calc_type_cd { get; set; }
        public string formula_cd { get; set; }
        public bool? pension_ind { get; set; }
        public bool? inclusive_ind { get; set; }
        public bool? agg_mkt_ind { get; set; }
        public string market_comment { get; set; }
        public string r2m_group_desc { get; set; }
        public string length_fomula { get; set; }
        public string formula_desc { get; set; }
        public decimal? pct_appl_to_overage { get; set; }
        public decimal? onehour_ceiling_pct { get; set; }
        public decimal? onehour_floor_pct { get; set; }
        public decimal? onehour_denominator_amt { get; set; }
        public decimal? longform_ceiling_pct { get; set; }
        public decimal? longform_floor_pct { get; set; }
        public decimal? longform_denominator_amt { get; set; }
        public decimal? le30_denominator { get; set; }
        public decimal? gt30_denominator { get; set; }
        public int? run_plateau { get; set; }
        public int? years_after_air_dt { get; set; }
        public int? deductible_unit_nbr { get; set; }
        public int? deductible_run_nbr { get; set; }
        public decimal? off_camera_announcer_pct { get; set; }
        public int? unit_plateau { get; set; }
        public decimal? obligation_pct { get; set; }
        public decimal? hitchcock_pct_of_appl_min { get; set; }
        public decimal? subscriber_rate_1 { get; set; }
        public decimal? subscriber_rate_2 { get; set; }
        public decimal? subscriber_rate_3 { get; set; }
        public decimal? subscriber_rate_4 { get; set; }
        public decimal? plateau_pct_high { get; set; }
        public decimal? plateau_pct_low { get; set; }
        public int? terr_template_id { get; set; }
        public string high_budget_cd { get; set; }
        public int? product_item_id { get; set; }
        public int? revenue_item_id { get; set; }
        public bool? dramatic_ind { get; set; }
        public bool? default_ind { get; set; }
        public decimal? dramatic_pct { get; set; }
        public decimal? non_dramatic_pct { get; set; }
        public int? threshold_run_nbr { get; set; }
        public int? threshold_episode_nbr { get; set; }
        public int? off_camera_talent_role_id { get; set; }
        public int? subscriber_count { get; set; }
        public decimal? discount_over_sub_cnt { get; set; }
        public decimal? discount_under_sub_cnt { get; set; }
        public decimal? revenue_pct { get; set; }
        public decimal? high_budget_amt { get; set; }
        public int? product_length_threshold { get; set; }
        public int? deductible_bf_item_id { get; set; }
        public int? download_unit_item_id { get; set; }
        public bool? approved_ind { get; set; }

    }

    public class npc_sp_res_updcon_gldobldtl_Result {
        public int? new_contract_market_id { get; set; }
    }

    public class npc_sp_res_updcon_gldoblmfmcopy_Result { }
    #endregion

    #region RES02 
    public class npc_sp_res_getcon_gldoblRES02dtl_Result : RulesBaseEntity
    {
        public decimal? begin_amt { get; set; }
        public decimal? end_amt { get; set; }
        public decimal? incremental_amt { get; set; }
        public decimal? appl_min_pct { get; set; }
        public string product_length { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES02basedtl_Result : RulesBaseEntity
    {
        public string product_length_cd { get; set; }
        public int? begin_day { get; set; }
        public int? end_day { get; set; }
        public decimal? base_amt { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES02dtldtl_Result : npc_sp_res_getcon_gldoblRES02dtl_Result { }
    public class npc_sp_res_getcon_gldoblRES02dtldtlbase_Result : npc_sp_res_getcon_gldoblRES02basedtl_Result { }
    public class npc_sp_res_updcon_gldoblRES02dtldtl_Result { }
    public class npc_sp_res_updcon_gldoblRES02dtldtlbase_Result { }

    #endregion

    #region RES03
    public class npc_sp_res_getcon_gldoblRES03dtl_Result : RulesBaseEntity
    {
        public string from_release_dt { get; set; }
        public string to_release_dt { get; set; }
        public decimal gross_receipts_outright_pct { get; set; }
        public int inclusive_ind { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES03dtldtl_Result : npc_sp_res_getcon_gldoblRES03dtl_Result { }

    public class npc_sp_res_updcon_gldoblRES03dtldtl_Result { }
    #endregion

    #region RES04
    public class npc_sp_res_getcon_gldoblRES04dtl_Result : RulesBaseEntity
    {
        public decimal begin_amt { get; set; }
        public decimal? end_amt { get; set; }
        public decimal? appl_min_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES04dtl_exclusive_Result : RulesBaseEntity
    {
        public string begin_release_dt { get; set; }
        public string end_release_dt { get; set; }
        public decimal? begin_amt { get; set; }
        public decimal? end_amt { get; set; }
        public decimal appl_min_pct { get; set; }
        public int inclusive_ind { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES04dtldtl_Result : npc_sp_res_getcon_gldoblRES04dtl_exclusive_Result { }
    public class npc_sp_res_getcon_gldoblRES04dtldtl_exclusive_Result : npc_sp_res_getcon_gldoblRES04dtl_exclusive_Result { }

    public class npc_sp_res_updcon_gldoblRES04dtldtl_Result { }
    public class npc_sp_res_updcon_gldoblRES04dtldtl_exclusive_Result { }
    #endregion

    #region RES05
    public class npc_sp_res_getcon_gldoblRES05dtl_exclusive_Result : RulesBaseEntity
    {
        public string star_ind { get; set; }
        public string show_type_cd { get; set; }
        public int? from_run_nbr { get; set; }
        public int? to_run_nbr { get; set; }
        public decimal? appl_min_pct { get; set; }
        public decimal? additional_fees_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES05dtl_Result : RulesBaseEntity
    {
        public int? from_run_nbr { get; set; }
        public int? to_run_nbr { get; set; }
        public decimal? appl_min_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES05dtldtl_Result : npc_sp_res_getcon_gldoblRES05dtl_exclusive_Result { }
    public class npc_sp_res_getcon_gldoblRES05dtldtl_exclusive_Result : npc_sp_res_getcon_gldoblRES05dtl_exclusive_Result { }

    public class npc_sp_res_updcon_gldoblRES05dtldtl_Result { }
    public class npc_sp_res_updcon_gldoblRES05dtldtl_exclusive_Result { }
    #endregion

    #region RES06
    public class npc_sp_res_getcon_gldoblRES06dtl_Result : RulesBaseEntity
    {
        public string product_length { get; set; }
        public int? level_nbr { get; set; }
        public decimal? begin_amt { get; set; }
        public decimal? appl_min_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES06dtldtl_Result : npc_sp_res_getcon_gldoblRES06dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES06dtldtl_Result { }
    #endregion

    #region RES07
    public class npc_sp_res_getcon_gldoblRES07dtl_Result : RulesBaseEntity
    {
        public string drama_ind { get; set; }
        public string product_length { get; set; }
        public decimal? begin_amt { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES07dtldtl_Result : npc_sp_res_getcon_gldoblRES07dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES07dtldtl_Result { }
    #endregion

    #region RES08 
    public class npc_sp_res_getcon_gldoblRES08dtlR2M_Result : RulesBaseEntity
    {
        public string mfm_cd { get; set; }
        public string mfm_desc { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES08dtl_Result : RulesBaseEntity
    {
        public string product_length { get; set; }
        public int? from_run_nbr { get; set; }
        public int? to_run_nbr { get; set; }
        public decimal? appl_min_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES08dtlTalCeiling_Result : RulesBaseEntity
    {
        public string work_3_weeks { get; set; }
        public string product_length { get; set; }
        public decimal? ceiling_amt { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES08dtldtl_Result : npc_sp_res_getcon_gldoblRES08dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_getcon_gldoblRES08dtldtlTalCeil_Result : npc_sp_res_getcon_gldoblRES08dtlTalCeiling_Result
    {
        public string product_length_cd { get; set; }
    }
    public class npc_sp_res_updcon_gldoblRES08dtldtl_Result { }
    public class npc_sp_res_updcon_gldoblRES08dtlTalCeil_Result { }
    public class npc_sp_res_updcon_gldoblRES08dtldtlTalCeil_Result { }

    #endregion

    #region RES10
    #endregion

    #region RES11
    #endregion

    #region RES12 
    #endregion

    #region RES13
    public class npc_sp_res_getcon_gldoblRES13dtl_Result : RulesBaseEntity
    {
        public int talent_cnt { get; set; }
        public decimal? dist_gross_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES13dtldtl_Result : npc_sp_res_getcon_gldoblRES13dtl_Result { }
    public class npc_sp_res_updcon_gldoblRES13dtldtl_Result { }

    #endregion

    #region RES15 
    public class npc_sp_res_getcon_gldoblRES15dtl_Result : RulesBaseEntity
    {
        public string product_length { get; set; }
        public string drama_ind { get; set; }
        public decimal? base_amt { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES15dtldtl_Result : npc_sp_res_getcon_gldoblRES15dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES15dtldtl_Result { }
    #endregion

    #region RES17
    public class npc_sp_res_getcon_gldoblRES17dtlplateau_Result : RulesBaseEntity
    {
        public string high_budget_ind { get; set; }
        public string product_length { get; set; }
        public decimal? plateau_amt { get; set; }
        public decimal? additional_fees_amt { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES17dtldtlplateau_Result : npc_sp_res_getcon_gldoblRES17dtlplateau_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES17dtldtlplateau_Result { }
    #endregion

    #region RES18 
    public class npc_sp_res_getcon_gldoblRES18dtl_Result : RulesBaseEntity
    {
    }
    #endregion

    #region RES19
    #endregion

    #region RES22
    public class npc_sp_res_getcon_gldoblRES22dtl_Result : RulesBaseEntity
    {
        public string job_category_desc { get; set; }
        public string product_length { get; set; }
        public decimal? base_amt { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES22dtldtl_Result : npc_sp_res_getcon_gldoblRES22dtl_Result {
        public string product_length_cd { get; set; }
        public int? talent_role_id { get; set; }
    }

    public class npc_sp_res_updcon_gldoblRES22dtldtl_Result { }
    #endregion

    #region RES23
    #endregion

    #region RES24
    public class npc_sp_res_getcon_gldoblRES24dtl_Result : RulesBaseEntity
    {
        public string product_length { get; set; }
        public decimal? base_amt { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES24dtldtl_Result : npc_sp_res_getcon_gldoblRES24dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES24dtldtl_Result { }
    #endregion

    #region RES25
    public class npc_sp_res_getcon_gldoblRES25dtl_Result : RulesBaseEntity
    {
        public string product_length { get; set; }
        public int? from_run_nbr { get; set; }
        public int? to_run_nbr { get; set; }
        public decimal? base_amt { get; set; }

    }
    public class npc_sp_res_getcon_gldoblRES25dtldtl_Result : npc_sp_res_getcon_gldoblRES25dtl_Result { public string product_length_cd { get; set; } }

    public class npc_sp_res_updcon_gldoblRES25dtldtl_Result { }
    #endregion

    #region RES26
    public class npc_sp_res_getcon_gldoblRES26dtl_Result : RulesBaseEntity
    {
        public string show_type_cd { get; set; }
        public string zone_terr_cd { get; set; }
        public decimal? zone_pct { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES26dtldtl_Result : npc_sp_res_getcon_gldoblRES26dtl_Result { }

    public class npc_sp_res_updcon_gldoblRES26dtldtl_Result { }
    #endregion

    #region RES27  
    public class npc_sp_res_getcon_gldoblRES27dtl_Result : RulesBaseEntity
    {
        public decimal? begin_amt { get; set; }
        public decimal? end_amt { get; set; }
        public decimal? incremental_amt { get; set; }
        public decimal? appl_min_pct { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES27dtldtl_Result : npc_sp_res_getcon_gldoblRES27dtl_Result { }

    public class npc_sp_res_updcon_gldoblRES27dtldtl_Result { }
    #endregion

    #region RES28        
    public class npc_sp_res_getcon_gldoblRES28contracttypedtl_Result : RulesBaseEntity
    {
        public int? contract_cap_pct_id { get; set; }
        public int? contract_market_id { get; set; }
        public int? talent_role_id { get; set; }
        public string No_column_name1 { get; set; }
        public decimal? cap_pct { get; set; }

    }

    public class npc_sp_res_getcon_gldoblRES28dtl_Result : RulesBaseEntity
    {
        public string begin_unit { get; set; }
        public string end_unit { get; set; }
        public decimal? appl_min_pct { get; set; }
        public int? inclusive_ind { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES28contracttypedtldtl_Result : npc_sp_res_getcon_gldoblRES28contracttypedtl_Result { }
    public class npc_sp_res_getcon_gldoblRES28dtldtl_Result : npc_sp_res_getcon_gldoblRES28dtl_Result { }

    public class npc_sp_res_updcon_gldoblRES28contracttypedtl_Result { }
    public class npc_sp_res_updcon_gldoblRES28dtldtl_Result { }

    #endregion

    #region RES29
    public class npc_sp_res_getcon_gldoblRES29dtl_Result : RulesBaseEntity
    {
        public int? stream_min_pct_id { get; set; }
        public int? window_no { get; set; }
        public int? nbr_of_months { get; set; }
        public int? nbr_of_weeks { get; set; }
        public string system_code_desc { get; set; }
        public decimal? window_pct { get; set; }
    }

    public class npc_sp_res_getcon_gldoblRES29dtlfreewin_Result : RulesBaseEntity
    {
        public int? free_win_day_id { get; set; }
        public string system_code_desc { get; set; }
        public int? days { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES29dtldtl_Result : npc_sp_res_getcon_gldoblRES29dtl_Result
    {
        public int? apply_pct_to { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES29dtldtlfreewin_Result : npc_sp_res_getcon_gldoblRES29dtlfreewin_Result { public string window_type { get; set; } }

    public class npc_sp_res_updcon_gldoblRES29dtldtlfreewin_Result { }

    public class npc_sp_res_updcon_gldoblRES29dtldtl_Result { }
    #endregion

    #region RES30
    public class npc_sp_res_getcon_exhibtnRES30dtl_Result : RulesBaseEntity
    {
        public int? contract_stream_rev_pct_id { get; set; }
        public int? contract_market_id { get; set; }
        public decimal? placeholder_val { get; set; }
        public decimal? pct { get; set; }
        public int? grace_period { get; set; }
    }
    public class npc_sp_res_upd_contract_stream_rev_pct_RES30dtl_Result { }
    #endregion

    #region RES31
    public class npc_sp_res_get_subs_factorRES31dtl_Result : RulesBaseEntity
    {
        public int? subscriber_factor_id { get; set; }
        public int? contract_market_id { get; set; }
        public int? dom_subscribers_from { get; set; }
        public int? dom_subscribers_to { get; set; }
        public decimal? factor { get; set; }
    }

    public class npc_sp_res_getcon_exhibtnRES31dtl_Result : RulesBaseEntity
    {
        public int? exhibition_year_id { get; set; }
        public int? contract_market_id { get; set; }
        public int? exhibition_year_from { get; set; }
        public int? exhibition_year_to { get; set; }
        public decimal? exhibition_min_pct { get; set; }
        public int? addl_days_due { get; set; }
    }
    public class npc_sp_res_getcon_gldoblRES31dtlTalCeiling_Result
    {
        public int? contract_talent_ceiling_id { get; set; }
        public string work_3_weeks { get; set; }
        public int? product_length_cd { get; set; }
        public string product_length { get; set; }
        public decimal? ceiling_amt { get; set; }
    }
    public class npc_sp_res_upd_contract_exhibition_year_RES31dtl_Result
    {
        public int? Exhibition_Year_From { get; set; }
        public int? Exhibition_Year_To { get; set; }
        public string Message { get; set; }
    }
    public class npc_sp_res_upd_contract_subscriber_factor_RES31dtl_Result
    {
        public int? Dom_Subscribers_From { get; set; }
        public int? Dom_Subscribers_To { get; set; }
        public string Message { get; set; }
    }
    public class npc_sp_res_upd_talent_ceiling_RES31dtl_Result
    {
        public int? Procuct_Length { get; set; }
        public int? Ceiling_Amount { get; set; }
        public string Message { get; set; }
    }
    #endregion
}
