using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Process Monitor
    public class npc_sp_res_getTV_monitor_productstatus_net_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string row_desc { get; set; }
        public string flag { get; set; }
        public string product_id { get; set; }
        public int lvl { get; set; }
        public int lvl2 { get; set; }
        public int? lvl3 { get; set; }
        public string No_column_name1 { get; set; }
        public string guild_stk_role_id { get; set; }
        public int? day_id { get; set; }
        public int? run_id { get; set; }
        public int? run_nbr_1 { get; set; }
        public int? version_id_1 { get; set; }
        public string period_ending { get; set; }
        public string reporting_date { get; set; }
        public string mpm_number { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string product_title { get; set; }
        public string due_dt { get; set; }
        public string telecast_dt { get; set; }
        public string exhibition_yr { get; set; }
        public string window_number { get; set; }
        public string level_nbr { get; set; }
        public string reference_day_id { get; set; }
        public string platform_name { get; set; }
        public decimal? hbsv_obligation_amt_itd { get; set; }
        public decimal? hbsv_obligation_amt_curr { get; set; }
        public decimal? nw_obligation_amt_itd { get; set; }
        public decimal? nw_obligation_amt_curr { get; set; }
        public decimal? sy_obligation_amt_itd { get; set; }
        public decimal? sy_obligation_amt_curr { get; set; }
        public decimal? bc_obligation_amt_itd { get; set; }
        public decimal? bc_obligation_amt_curr { get; set; }
        public decimal? pt_obligation_amt_itd { get; set; }
        public decimal? pt_obligation_amt_curr { get; set; }
        public decimal? hv_obligation_amt_itd { get; set; }
        public decimal? hv_obligation_amt_curr { get; set; }
        public decimal? oth_obligation_amt_itd { get; set; }
        public decimal? oth_obligation_amt_curr { get; set; }
        public decimal? pymt_amt_curr { get; set; }
        public string preparer { get; set; }
        public string mfm_cd { get; set; }
        public string rearranged_run_nbr { get; set; }
        public string historical_ind { get; set; }
        public string r2m_group_cds { get; set; }
        public string sag__status_ { get; set; }
        public string dga__status_ { get; set; }
        public string wga__status_ { get; set; }
        public string afm__status_ { get; set; }
        public string iatse__status_ { get; set; }
        public string status_desc { get; set; }
        public string r2m_group_cd { get; set; }
        public string calc_status { get; set; }
        public decimal? obligation_amt_itd { get; set; }
        public decimal? obligation_amt_curr { get; set; }
        public string StatusDesc { get; set; }
        public string guild_nm { get; set; }
    }

    public class npc_sp_res_getTV_monitor_product_resort_Result
    {
        public string product_id { get; set; }
        public string guild_str { get; set; }
        public string day_id { get; set; }
        public string run_id { get; set; }
        public string run_nbr { get; set; }
        public string version_id { get; set; }
        public string reporting_date { get; set; }
        public string series_title { get; set; }
        public string product_title { get; set; }
        public int? day_id_rpt_group_ctr { get; set; }
        public string r2m_group_cd_str { get; set; }
    }
    public class npc_sp_res_getTV_monitor_validate_driver_Result
    {
        public string pr_trans_type { get; set; }
        public int? process_id { get; set; }
        public string pr_z_sap_comp_cd { get; set; }
        public string pr_z_sap_format { get; set; }
        public string pr_z_sap_gl_acct { get; set; }
        public string pr_z_sap_market { get; set; }
        public string pr_z_sap_mpm { get; set; }
        public string pr_z_sap_territory { get; set; }
        public string pr_z_sap_intl_ord { get; set; }
        public string vendor_id { get; set; }
        public string error_msg { get; set; }
    }
    public class monitor_actiona_base_Result
    {
        public string series_title { get; set; }
        public string product_title { get; set; }
        public string guild_nm { get; set; }
        public string r2m_group_cd { get; set; }
        public string period_ending { get; set; }
        public int? run_nbr { get; set; }
        public string rearranged_run_nbr { get; set; }
        public string r2m_cd { get; set; }
        public string result { get; set; }
        public string error_ind { get; set; }
    }
    public class npc_sp_res_updTV_monitor_reject_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_defer_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_undefer_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_approve_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_return_to_prep_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_certify_Result : monitor_actiona_base_Result { }
    public class npc_sp_res_updTV_monitor_release_Result : monitor_actiona_base_Result { public string alert_user_ind { get; set; } }
    public class npc_sp_res_updTV_monitor_validate_cleanup_results { }
    public class npc_sp_res_updTV_monitor_validate_results { }
    public class npc_sp_res_updTV_monitor_validate_cleanup_Result { }
    public class npc_sp_res_gettv_monitor_guildrptdetl_Result
    {
        public int? product_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string series_alpha_code { get; set; }
        public string mpm_number { get; set; }
        public string product_title { get; set; }
        public string day_dt { get; set; }
        public string run_Str { get; set; }
        public string r2m_cd { get; set; }
        public int? version_id { get; set; }
        public string No_column_name1 { get; set; }
        public int? run_nbr { get; set; }
        public int? day_id { get; set; }
        public string guild_str { get; set; }
        public string rpt_group_cd { get; set; }
    }
    public class npc_sp_res_upd_guild_merge_batch_request_details_Result { }

    public class npc_sp_res_validate_nextday_record_Result
    {
        public int No_column_name1 { get; set; }
    }
    #endregion

    #region Process Monitor Offline
    public class npc_sp_res_getTV_monitor_offline_net_Result
    {
        public string action_desc { get; set; }
        public string batch_status { get; set; }
        public string period_end { get; set; }
        public string reporting_date { get; set; }
        public DateTime? release_date { get; set; }
        public string reporting_group { get; set; }
        public string pymt_type { get; set; }
        public string obligation_status { get; set; }
        public string calc_type { get; set; }
        public string guilds { get; set; }
        public string mpm_number { get; set; }
        public string family { get; set; }
        public string product { get; set; }
        public string issue { get; set; }
        public string version_id { get; set; }
        public string r2m_groups { get; set; }
        public int? submitted_product_count { get; set; }
        public int? completed_product_count { get; set; }
        public string start_time { get; set; }
        public string end_time { get; set; }
        public string requested_by { get; set; }
        public DateTime? request_date { get; set; }
        public int? request_id { get; set; }
    }

    public class npc_sp_res_updTV_monitor_offline_batch_submit_Result { }

    #endregion
}
