using System;

namespace DataAccessLayer.Residuals.DBEntities
{

    #region Process Reports Payments Extract
    public class npc_sp_res_updTV_reports_payments_extract_batch_submit_Result { }

    public class npc_sp_res_getTV_reports_payment_extracts_Result
    {
        public string date_from { get; set; }
        public string date_to { get; set; }
        public string date_type { get; set; }
        public string guilds { get; set; }
        public string market_groups { get; set; }
        public string search_product { get; set; }
        public string statuses { get; set; }
        public string reporting_group { get; set; }
        public string calc_type { get; set; }
        public string stakeholder { get; set; }
        public string check_number { get; set; }
        public string analysts { get; set; }
        public string filename { get; set; }
        public string adjustmentsonly { get; set; }
        public string request_id { get; set; }
        public DateTime? request_date { get; set; }
        public string version_id { get; set; }
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public class npc_sp_res_getTV_reports_payment_extracts_SAG_Result
    {
        public string date_from { get; set; }
        public string date_to { get; set; }
        public string date_type { get; set; }
        public string guilds { get; set; }
        public string market_groups { get; set; }
        public string search_product { get; set; }
        public string statuses { get; set; }
        public string reporting_group { get; set; }
        public string calc_type { get; set; }
        public string stakeholder { get; set; }
        public string check_number { get; set; }
        public string analysts { get; set; }
        public string filename { get; set; }
        public string adjustmentsonly { get; set; }
        public string request_id { get; set; }
        public DateTime? request_date { get; set; }
        public string version_id { get; set; }
    }
    #endregion

    #region Process Reports Forecasting Extract
    public class npc_sp_res_getTV_reports_extract_net_Result { }
    #endregion

    #region Process Reports Re-Bill Extract
    public class npc_sp_res_gettv_reports_nwrebill_email_net_Result { }

    public class npc_sp_res_gettv_reports_nwrebill_prodlst_Result
    {
        public int? pick_ind { get; set; }
        public int? product_id { get; set; }
        public string No_column_name1 { get; set; }
        public string sea_product_title { get; set; }
        public string product_title { get; set; }
        public string photo_dt { get; set; }
        public string No_column_name2 { get; set; }

    }
    #endregion

    #region Process Reports Estimating Extract
    public class npc_sp_res_gettv_reports_estimate_Result { }
    #endregion

    #region Process Reports Audit Reports
    public class npc_sp_res_gettv_reports_calc_adj_rpt_Result { }

    public class npc_sp_res_gettv_reports_revexp_Result
    {
        public string run_date { get; set; }
        public string period_from_dt { get; set; }
        public string period_to_dt { get; set; }
        public string revexp_sort { get; set; }
        public string data_level_ind { get; set; }
        public string data_source_ind { get; set; }
        public string product_title { get; set; }
        public string source_cd { get; set; }
        public string dist_channel { get; set; }
        public string selection_id { get; set; }
        public string item_cd { get; set; }
        public string r2m_cd { get; set; }
        public string terr_cd { get; set; }
        public string period_from_amt { get; set; }
        public string period_to_amt { get; set; }
        public string difference_amt { get; set; }
    }

    public class npc_sp_res_gettv_reports_calc_item_rpt_Result { }

    public class npc_sp_res_gettv_reports_auditrptlst_net_Result
    {

        public int? No_column_name1 { get; set; }
        public int? request_id { get; set; }
        public int? product_id { get; set; }
        public string product_title { get; set; }
        public string begin_day_id { get; set; }
        public string end_day_id { get; set; }
        public string report_desc { get; set; }
        public string report_type { get; set; }
        public string run_date { get; set; }
        public int? audit_req_id { get; set; }
        public string episode_nbr { get; set; }
        public string season_yr { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
    }
    #endregion

    #region Process Reports EP/Paris Payment Comparison
    public class npc_sp_res_gettv_reports_eppymtcompare_email_net_Result { }
    #endregion

    #region Process Reports Pension Extract
    public class npc_sp_res_updTV_reports_pension_extract_batch_submit_Result { }
    #endregion

    #region Process Reports Residuals Status
    public class npc_sp_res_gettv_reports_residuals_status_extract_net_Result { }
    #endregion

    #region Process Reports Obligation Detail Extract
    public class npc_sp_res_updTV_reports_obligation_extract_batch_submit_Result { }

    public class npc_sp_res_getTV_reports_Obligation_extracts_Result
    {
        public string date_from { get; set; }
        public string date_to { get; set; }
        public string period_end { get; set; }
        public string reporting_date { get; set; }
        public string guilds { get; set; }
        public string rpt_grp { get; set; }
        public string calc_type { get; set; }
        public string market_groups { get; set; }
        public string search_product { get; set; }
        public string statuses { get; set; }
        public string analysts { get; set; }
        public string filename { get; set; }
        public string request_id { get; set; }
        public DateTime request_date { get; set; }
        public string version_id { get; set; }
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public class npc_sp_res_getTV_reports_talent_advance_extracts_Result
    {
        public string date_from { get; set; }
        public string date_to { get; set; }
        public string date_type { get; set; }
        public string guilds { get; set; }
        public string market_groups { get; set; }
        public string search_product { get; set; }
        public string advance_type { get; set; }
        public string reporting_group { get; set; }
        public string calc_type { get; set; }
        public string made_for_market { get; set; }
        public string stakeholder { get; set; }
        public string check_number { get; set; }
        public string analysts { get; set; }
        public string filename { get; set; }
        public int? request_id { get; set; }
        public DateTime? request_date { get; set; }
        public string version_id { get; set; }
    }

    public class npc_sp_res_updTV_reports_talent_advance_extract_batch_submit_Result { }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public class npc_sp_res_updTV_reports_guild_revenue_by_worldarea_extract_batch_submit_Result { }

    public class npc_sp_res_getTV_reports_guild_revenue_by_worldarea_extracts_Result
    {
        public string period_end_from { get; set; }
        public string period_end_to { get; set; }
        public string guilds { get; set; }
        public string rpt_grp { get; set; }
        public string market_groups { get; set; }
        public string search_product { get; set; }
        public string filename { get; set; }
        public string request_id { get; set; }
        public DateTime request_date { get; set; }
    }

    #endregion

    #region Process Reports SAP Payment Request Extract
    public class npc_sp_res_updTV_reports_sap_payment_request_batch_submit_Result { }

    public class npc_sp_res_getTV_reports_sap_payment_request_extracts_Result
    {
        public string period_end { get; set; }        
        public string filename { get; set; }
        public string request_id { get; set; }
        public DateTime request_date { get; set; }
    }

    #endregion
}