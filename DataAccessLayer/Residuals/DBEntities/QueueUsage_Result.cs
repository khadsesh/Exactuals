using System;
namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getque_usg_trigrunlst_net_Result
    {
        public int selected_ind { get; set; }
        public int? utrack_id { get; set; }
        public int? product_id { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string mpm_number { get; set; }
        public int? version_id { get; set; }
        public int? run_nbr { get; set; }
        public string r2m_cd { get; set; }
        public DateTime? air_dt { get; set; }
        public string exhibition_year { get; set; }
        public string window_nbr { get; set; }
        public int? level_nbr { get; set; }
        public string reference_day_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string availability_from_date { get; set; }
        public string availability_to_date { get; set; }
        public string call_letter_cd { get; set; }
        public string terr_cd { get; set; }
        public string calc_type { get; set; }
        public int generic_id { get; set; }
        public string guildssubmit { get; set; }
        public string SAG__Status_ { get; set; }
        public string WGA__Status_ { get; set; }
        public string DGA__Status_ { get; set; }
        public string IATSE__Status_ { get; set; }
        public string AFM__Status_ { get; set; }
    }

    public class npc_sp_res_updque_usg_trigrun_submit_Result { }

    public class npc_sp_res_getTV_usagetriggeringrunnbr_Result
    {
        public string mfm_cd { get; set; }
        public int? product_length_cd { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_updTV_usagetriggeringrundetail_Result { }

    public class npc_sp_res_getTV_usage_massdetail_Result
    {
        public int? total_pages { get; set; }
        public int? run_id { get; set; }
        public string r2m_cd { get; set; }
        public int? run_nbr { get; set; }
        public string telecast_dt { get; set; }
        public int? market_id { get; set; }
        public bool? historical_ind { get; set; }
        public string call_letter { get; set; }
        public bool? non_utrack_ind { get; set; }
        public bool? one_third_household_ind { get; set; }
        public int? utrack_id { get; set; }
        public int? sort_id { get; set; }
        public string disable_cancellation_ddlb_ind { get; set; }
        public string disable_historical_ind { get; set; }
        public bool? disable_row_ind { get; set; }
    }

    public class npc_sp_res_updTV_usage_massdetail_Result { }

    public class npc_sp_res_getTV_usagetriggeringrundetail_Result
    {
        public int product_id { get; set; }
        public string r2m_cd { get; set; }
        public int run_nbr { get; set; }
        public bool? historical_ind { get; set; }
        public string telecast_dt { get; set; }
        public bool? non_utrack_ind { get; set; }
        public bool? one_third_household_ind { get; set; }
        public string comment { get; set; }
        public int? utrack_id { get; set; }
        public int? market_id { get; set; }
        public string r2m_cd1 { get; set; }
        public int? run_nbr1 { get; set; }
        public string air_dt { get; set; }
        public string terr_cd { get; set; }
        public string call_letter { get; set; }
        public string start_tm { get; set; }
        public string end_tm { get; set; }
        public string timezone { get; set; }
        public string paris_mrkt { get; set; }
        public string paris_affiliation { get; set; }
        public string created_dt { get; set; }
        public string revised_dt { get; set; }
        public int? cancellation_cd { get; set; }
        public string cancelled_dt { get; set; }
        public string cancelled_by { get; set; }
        public string disable_non_utrack_ind { get; set; }
        public string disable_historical_ind { get; set; }
        public string disable_cancellation_ddlb_ind { get; set; }
        public int? vendor_record_id { get; set; }
        public string call_letter_digital_id { get; set; }
    }

    public class npc_sp_res_updset_usage_interfaced_upload_Result
    {
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public string No_column_name4 { get; set; }
        public string No_column_name5 { get; set; }
        public string No_column_name6 { get; set; }
    }

    public class npc_sp_res_getusage_mktxref_lst_Result
    {
        public int? market_id { get; set; }
        public string call_letter_digital_id { get; set; }
        public string call_letter { get; set; }
        public string city { get; set; }
        public string state { get; set; }
        public string paris_classification { get; set; }
        public string terr_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public Boolean? active_ind { get; set; }
        public string paris_affiliation { get; set; }
        public string paris_mrkt { get; set; }
        public string cust_no { get; set; }
        public string timezone { get; set; }
    }
}