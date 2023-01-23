using System;
namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getTV_procbatchlist_Result
    {
        public string initiated_dt { get; set; }
        public string series { get; set; }
        public string season { get; set; }
        public string picnbr { get; set; }
        public string product_title { get; set; }
        public DateTime? period_ending { get; set; }
        public DateTime? reporting_date { get; set; }
        public int? version_id { get; set; }
        public int? run_nbr { get; set; }
        public int? exhibition_yr { get; set; }
        public int? window_number { get; set; }
        public int? level_nbr { get; set; }
        public int? reference_day_id { get; set; }
        public int? version { get; set; }
        public int? historical_ind { get; set; }
        public string priority_ind { get; set; }
        public string process_status { get; set; }
        public int? error_count { get; set; }
        public string completed_dt { get; set; }
        public string r2m_group { get; set; }
        public string initiated_by { get; set; }
        public int request_id { get; set; }
        public int batch_id { get; set; }
        public string request_trigger { get; set; }
        public string preparer { get; set; }
        public string processing_mode { get; set; }
        public string process_time { get; set; }
        public int? one_third_household_ind { get; set; }
        public string calc_type { get; set; }
        public string created_dt { get; set; }
    }
    public class npc_sp_res_getTV_procbatchdetaillist_Result
    {
        public int seq_nbr { get; set; }
        public int request_mkt_id { get; set; }
        public string mpm_number { get; set; }
        public string episode_title { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string guild_nm { get; set; }
        public string mfm_desc { get; set; }
        public string r2m_group_desc { get; set; }
        public int? version_id { get; set; }
        public int error_count { get; set; }
        public string process_status { get; set; }
        public string calc_complete_dt { get; set; }
        public string calculation { get; set; }
        public string process_time { get; set; }
        public string No_column_name1 { get; set; }
        public string items { get; set; }
        public string Col { get; set; }
    }
    public class npc_sp_res_getTV_procbatchdetailerrorlist_Result
    {
        public int error_nbr { get; set; }
        public int batch_request_mkt_log_id { get; set; }
        public string error_desc { get; set; }
        public string error_cd { get; set; }
    }
    public class npc_sp_res_updbatch_priority_Result { }
    public class npc_sp_res_updbatch_init_Result { }
    public class npc_sp_res_updbatch_delete_Result { }
    public class npc_sp_res_getTV_procbatchdetailprodlist_net_Result
    {
        public int selected_ind { get; set; }
        public int product_id { get; set; }
        public string season_short_nm { get; set; }
        public string product_title { get; set; }
        public string mpm_number { get; set; }
        public string series_short_nm { get; set; }
    }

    public class npc_sp_res_getprd_detail_Result
    {
        public int picnbr { get; set; }
        public string res_comments { get; set; }
        public string revised_by { get; set; }
        public DateTime revised_dt { get; set; }
        public string res_signatory_txt { get; set; }
        public string res_preparer_userid { get; set; }
        public bool dramatic_ind { get; set; }
        public bool active_ind { get; set; }
        public string media_cd { get; set; }
        public string seriesTitle { get; set; }
        public int? ser_picnbr { get; set; }
        public string seasonTitle { get; set; }
        public string season_picnbr { get; set; }
        public string episodeTitle { get; set; }
        public string episode_nbr { get; set; }
        public int? show_type_cd { get; set; }
        public decimal? default_overall_budget_amt { get; set; }
        public string historical_network_run { get; set; }
        public bool? active_mini_series_ind { get; set; }
        public string updnbr { get; set; }
        public string product_type { get; set; }
        public string product_length { get; set; }
        public int? run_time_override { get; set; }
        public int? contract_episode_cnt { get; set; }
        public decimal? contract_episode_hrs { get; set; }
        public int? actual_episode_cnt { get; set; }
        public decimal? actual_episode_hrs { get; set; }
        public int? res_obligation { get; set; }
        public string production_nbr { get; set; }
        public bool? no_rearrange_run_ind { get; set; }
        public int? free_win_override_cd { get; set; }
        public bool? auto_calc_priority_ind { get; set; }
        public string rpt_group_cd { get; set; }
        public string mpm_number { get; set; }
        public bool? revenue_allocation_ind { get; set; }
        public int? new_media_production_cd { get; set; }        
    }

}