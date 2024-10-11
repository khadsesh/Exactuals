using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_productsel_Result
    {
        public int product_id { get; set; }
        public Nullable<int> product_type_cd { get; set; }
        public string product_type { get; set; }
        public Nullable<int> series_type_cd { get; set; }
        public string series_type { get; set; }
        public bool joint_venture_ind { get; set; }
        public bool co_production_ind { get; set; }
        public Nullable<int> genre_cd { get; set; }
        public bool residuals_forecast_ind { get; set; }
        public string series_desc { get; set; }
        public string season_desc { get; set; }
        public string mfm_cd { get; set; }
        public string mfm_desc { get; set; }
        public string episode_nbr { get; set; }
        public string product_title { get; set; }
        public string init_r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string init_release_dt { get; set; }
        public string photo_begin_dt { get; set; }
        public string photo_end_dt { get; set; }
        public string answer_print_dt { get; set; }
        public string pickup_dt { get; set; }
        public Nullable<int> performance_type_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string product_length_type { get; set; }
        public string performance_type { get; set; }
        public string genre_type { get; set; }
        public bool joint_dist_ind { get; set; }
        public Nullable<int> res_pymt_resp_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string picnbr { get; set; }
        public string rpt_desc { get; set; }
        public Nullable<int> part_episode_cnt { get; set; }
        public Nullable<decimal> package_episode_cnt { get; set; }
        public string preparer { get; set; }
        public string res_signatory_txt { get; set; }
        public string res_comments { get; set; }
        public string product_length { get; set; }
        public string media_type { get; set; }
        public string series_picnbr { get; set; }
        public string season_picnbr { get; set; }
        public string episode_picnbr { get; set; }
        public Nullable<int> dramatic { get; set; }
        public Nullable<int> Active { get; set; }
        public string rss_title_id { get; set; }
        public string rss_prod_no { get; set; }
        public string rss_film_id { get; set; }
        public string show_type_cd { get; set; }
        public Nullable<decimal> default_overall_budget_amt { get; set; }
        public Nullable<int> historical_network_run { get; set; }
        public Nullable<int> active_mini_series_ind { get; set; }
        public string product_type_desc { get; set; }
        public string mpm_number { get; set; }
        public string setup_complete_ind { get; set; }
        public string usage_active_ind { get; set; }
        public string season_yr { get; set; }
        public Nullable<int> run_time_override { get; set; }
        public Nullable<int> contract_episode_cnt { get; set; }
        public Nullable<decimal> contract_episode_hrs { get; set; }
        public Nullable<int> actual_episode_cnt { get; set; }
        public Nullable<decimal> actual_episode_hrs { get; set; }
        public Nullable<bool> res_obligation { get; set; }
        public string setup_started_ind { get; set; }
        public string digital_flag { get; set; }
        public string par_obligation { get; set; }
        public Nullable<int> free_win_override_cd { get; set; }
        public string currency { get; set; }
        public string MPMNumber { get; set; }
        public string talent { get; set; }
        public Boolean? revenue_allocation_ind { get; set; }
        public string eidr_number { get; set; }

        #region  Series Prop
        public string type { get; set; }        
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string season_nbr { get; set; }
        public string season_year { get; set; }
        public string LEVEL { get; set; }        
        public string principal_photography { get; set; }
        public int episode_cnt { get; set; }        
        public string length { get; set; }        
        public string telecast_dt { get; set; }
        public Nullable<DateTime> dom_th_release_dt { get; set; }
        public Nullable<DateTime> foreign_th_release_dt { get; set; }
        public Nullable<DateTime> dom_hv_release_dt { get; set; }
        public Nullable<DateTime> foreign_hv_release_dt { get; set; }        
        public string genre { get; set; }
        public string start_yr { get; set; }
        public string report_group { get; set; }

        public string tv_ind { get; set; }
        public string full_title { get; set; }

        #endregion

        public string new_media_production { get; set; }
    }
}
