using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Product Detail
    public class npc_sp_res_getset_prod_streamingdate_Result
    {
        public string free_streaming_win_dt { get; set; }
        public string first_win_start_dt { get; set; }
        public string sec_win_start_dt { get; set; }
        public string first_non_free_streaming_date { get; set; }
        public string res_comments { get; set; }
        public string photo_begin_dt { get; set; }
        public Boolean free_ind { get; set; }
        public Boolean first_win_ind { get; set; }
        public Boolean sec_win_ind { get; set; }
    }

    public class npc_sp_res_updprd_detail_Result { }

    public class npc_sp_res_updprd_streaming_dt_Result { }

    public class npc_sp_res_getset_proddetail_alloc_excludes_Result
    {
        public bool? exclude_ind { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
    }
    #endregion

    #region Revenue Allocation
    public class npc_sp_res_get_revenue_allocation_indicator_Result
    {
        public Boolean revenue_allocation_ind { get; set; }
        public int product_id { get; set; }
        public string issue_mpm_number { get; set; }
        public string Family_Title { get; set; }
        public string Product_Title { get; set; }
        public string Issue_Title { get; set; }
    }

    public class npc_sp_res_upd_revenue_allocation_indicator_Result { }
    #endregion

    #region Streaming Dates
    public class npc_sp_res_getavail_streaming_dates_list_Result
    {
        public string initiated_dt { get; set; }
        public int product_id { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string mpm_number { get; set; }
        public DateTime? initial_broadcast_date { get; set; }
        public string earliest_streaming_date_for_issue { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string guild_name { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public int? free_window_days { get; set; }
        public string due_date { get; set; }
        public int window_nbr { get; set; }
        public string streaming_window_date_from { get; set; }
        public string streaming_window_date_to { get; set; }
        public int nbr_of_months { get; set; }
        public int nbr_of_weeks { get; set; }
        public int nbr_of_weeks_actual { get; set; }
        public Decimal? window_proration_pct { get; set; }
        public string earliest_possible_free_streaming_window_start { get; set; }
        public string latest_possible_free_streaming_window_end { get; set; }
        public string free_streaming_window_from { get; set; }
        public string free_streaming_window_to { get; set; }
        public string first_available_paid_streaming_window_date { get; set; }
        public string last_available_paid_streaming_window_date { get; set; }
        public string first_non_free_streaming_date { get; set; }
    }
    #endregion

    #region Product Detail Item  Hierarchy
    public class npc_sp_res_getSetTVPrd_ItmHierLst_net_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string node_desc { get; set; }
        public string node { get; set; }
        public int lvl { get; set; }
        public int id { get; set; }
        public int? product_id { get; set; }
        public string extra_info { get; set; }
    }
    public class npc_sp_res_getsetTVPrd_itemIncExcDetl_Result
    {
        public int exclude_id { get; set; }
        public int exclude_ind { get; set; }
        public string exclude_desc { get; set; }
        public int product_id { get; set; }
        public int? product_item_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public string source_cd { get; set; }
        public int? dist_channel_id { get; set; }
        public string stg_label_cd { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_cd { get; set; }
        public string data_origin_desc { get; set; }
    }

    public class npc_sp_res_updsetTVPrd_itemIncExcDetl_net_Result
    {
        public int? No_column_name1 { get; set; }
    }

    public class npc_sp_res_getsetTVPrd_itemAdjDetl_Result
    {
        public int? item_adjust_id { get; set; }
        public int? product_id { get; set; }
        public int? product_item_id { get; set; }
        public int? def_item_id { get; set; }
        public DateTime? eff_dt { get; set; }
        public DateTime? exp_dt { get; set; }
        public string r2m_cd { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public Decimal? adj_amt { get; set; }
        public Decimal? adj_pct { get; set; }
        public string comments { get; set; }
        public int? dist_channel_id { get; set; }
        public string source_cd { get; set; }
        public string stg_label_cd { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_cd { get; set; }
        public string data_origin_desc { get; set; }
    }

    public class npc_sp_res_updsetTVPrd_itemAdjDetl_net_Result
    {
        public int? No_column_name1 { get; set; }
    }

    public class npc_sp_res_getSetTVPrd_ItmHierItmDetl_Result
    {
        public int? product_item_id { get; set; }
        public int? product_id { get; set; }
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public decimal? dist_pct { get; set; }
        public Boolean? No_column_name3 { get; set; }
        public int? animation_template_id { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string db_location_cd { get; set; }
    }

    public class npc_sp_res_updSetTVPrd_ItmHierItmDetl_net_Result { }

    public class npc_sp_res_getSetTVPrd_ItmHierItmDefDetl_Result
    {
        public int? No_column_name1 { get; set; }
        public decimal dist_pct { get; set; }
        public string def_item_cd { get; set; }
    }

    public class npc_sp_res_getSetTVPrd_ItmHierGlItmLst_Result
    {
        public string child_key { get; set; }
        public string parent_key { get; set; }
        public string No_column_name1 { get; set; }
        public int lvl { get; set; }
    }

    public class npc_sp_res_getsetTVPrd_itemlst_Result
    {
        public int? product_item_id { get; set; }
        public int sel { get; set; }
        public string item_cd { get; set; }
        public string item_desc { get; set; }
    }

    public class npc_sp_res_updSetTVPrd_ItmHierItmDefDetl_Result { }

    public class npc_sp_res_updSetTVPrd_ItmHierProdVersion_net_Result
    {
        public int new_item_id_output { get; set; }
    }

    public class npc_sp_res_getSetTVPrd_ItmHierCopyPrdLst_Result
    {
        public int product_id { get; set; }
        public int val { get; set; }
        public string product_title_1 { get; set; }
        public string product_title_2 { get; set; }
    }

    public class npc_sp_res_updSetTVPrd_ItmHierCopyProd_Result { }
    #endregion

    #region Multiple Product List
    public class npc_sp_res_getset_multiple_product_rel_Result
    {
        public int? product_multiple_id { get; set; }
        public string status { get; set; }
        public string mpm_number { get; set; }
        public string product_title { get; set; }
        public string Allocation_Percentage { get; set; }
    }

    public class npc_sp_res_get_multiple_product_detail_Result
    {
        public int? product_multiple_id { get; set; }
        public int product_id { get; set; }
        public int report_product_id { get; set; }
        public string productName { get; set; }
        public decimal No_column_name1 { get; set; }
    }

    public class npc_sp_res_getset_multiple_product_alloc_Result
    {
        public int? product_id { get; set; }
        public decimal totalAllocation { get; set; }
        public string childProductTitle { get; set; }
        public int? report_product_id { get; set; }
    }
    #endregion

    #region Guild/Contract Setup
    public class npc_sp_res_getset_prodcontractguild_pctdetail_mgr_Result
    {
        public string lock_include_ind { get; set; }
        public int? seq { get; set; }
        public string stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public bool include_ind { get; set; }
        public decimal? guild_pct { get; set; }
        public string setup_complete_dt { get; set; }
        public int? contract_version_id { get; set; }
        public string current_date { get; set; }
        public bool no_obligation_ind { get; set; }
    }

    public class npc_sp_res_getset_prodcontractguild_pctdetail_prep_Result
    {
        public string lock_include_ind { get; set; }
        public int? seq { get; set; }
        public string stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public bool include_ind { get; set; }
        public decimal? guild_pct { get; set; }
        public string setup_complete_dt { get; set; }
        public int? contract_version_id { get; set; }
        public string lock_version_ddlb { get; set; }
        public bool no_obligation_ind { get; set; }
    }

    public class npc_sp_res_getset_proddetail_calc_overrides_Result
    {
        public int contract_market_id { get; set; }
        public string group_id { get; set; }
        public string actual_default { get; set; }
        public string override_default { get; set; }
        public string guild { get; set; }
        public string r2m_group_desc { get; set; }
        public string product_length { get; set; }
        public string resulting_default { get; set; }
        public string do_not_pay_ind { get; set; }
        public string formula_cd { get; set; }
        public string formula_desc { get; set; }
        public string market_comment { get; set; }
    }

    public class npc_sp_res_validate_product_guilds_total_Result { }

    public class npc_sp_res_get_product_calc_status_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_check_guild_r2m_status_Result { }

    public class npc_sp_res_get_product_talent_list_working_table_guild_status_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_updset_prodcontractguild_pctdetail_mgr_Result { }

    public class npc_sp_res_updset_prodcontractguild_pctdetail_prep_Result { }
    #endregion

    #region Copy Setup
    public class npc_sp_res_getset_prodepisodecopy_guildlst_Result
    {
        public int contract_version_id { get; set; }
        public string contract_desc { get; set; }
        public int? seq { get; set; }
        public string version_name { get; set; }
        public bool selected_ind { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public string special_agreement_ind { get; set; }
    }

    public class npc_sp_res_getset_prodepisodecopy_episodelst_Result
    {
        public bool selected_ind { get; set; }
        public int product_id { get; set; }
        public string episode_nbr { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string type { get; set; }
        public string photo_begin_dt { get; set; }
    }

    public class npc_sp_res_updset_prod_episodecopy_Result
    {
        public string product_title { get; set; }
        public string guild { get; set; }
        public string msg { get; set; }
        public string type { get; set; }
        public string type_1 { get; set; }
        public string type_2 { get; set; }
        public string corporate_nm { get; set; }
    }
    #endregion

    #region Season - View Episodes
    public class npc_sp_res_getset_prodepisodelst_Result
    {
        public int product_id { get; set; }
        public int series_srch_ind { get; set; }
        public string product_title { get; set; }
        public int? episode_product_id { get; set; }
        public string level_ind { get; set; }
        public int? place_holder1 { get; set; }
        public int? place_holder2 { get; set; }
        public int? place_holder3 { get; set; }
        public int? place_holder4 { get; set; }
        public int? place_holder5 { get; set; }
        public int sort { get; set; }
        public string season_product_title { get; set; }
        public string mpm_number { get; set; }
        public string episode_product_title { get; set; }
        public int? active_ind { get; set; }
        public int revenue_allocation_ind { get; set; }
        public int allocation_exclude_ind { get; set; }
        public string time_slot { get; set; }
        public int? time_slot_override { get; set; }
        public string media_type { get; set; }
        public string show_type { get; set; }
        public int? dramatic_ind { get; set; }
        public int? active_mini_series_ind { get; set; }
        public string analyst { get; set; }
        public decimal? default_overall_budget_amt { get; set; }
        public string rpt_desc { get; set; }
        public string res_signatory_txt { get; set; }
        public string mfm_desc { get; set; }
        public string updnbr { get; set; }
        public string product_type { get; set; }
        public string photo_begin_dt { get; set; }
        public string res_comments { get; set; }
    }
    #endregion

    #region Season - Complete
    public class npc_sp_res_updprd_talcomplete_Result { }
    #endregion

    #region Talent Delete
    public class npc_sp_res_updprd_taldelete_Result
    {
        public int product_id { get; set; }
        public int? talent_mfm_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string guild_name { get; set; }
        public string talent_name { get; set; }
        public string payee_name { get; set; }
        public int? payee_empl_id { get; set; }
        public string sort_order { get; set; }
        public string del_status { get; set; }
        public string del_message { get; set; }
    }
    #endregion

}
