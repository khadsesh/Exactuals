using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_productres_detail_Result
    {
        public string type { get; set; }
        public string product_title { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string season_nbr { get; set; }
        public string season_year { get; set; }
        public string LEVEL { get; set; }
        public string product_type { get; set; }
        public string mfm_desc { get; set; }
        public string principal_photography { get; set; }
        public Nullable<int> episode_cnt { get; set; }
        public Nullable<int> part_episode_cnt { get; set; }
        public string length { get; set; }
        public string performance_type { get; set; }
        public Nullable<DateTime> telecast_dt { get; set; }
        public Nullable<DateTime> dom_th_release_dt { get; set; }
        public Nullable<DateTime> foreign_th_release_dt { get; set; }
        public Nullable<DateTime> dom_hv_release_dt { get; set; }
        public Nullable<DateTime> foreign_hv_release_dt { get; set; }
        public Nullable<DateTime> eff_dt { get; set; }
        public Nullable<DateTime> exp_dt { get; set; }
        public int product_id { get; set; }
        public string genre { get; set; }
        public Nullable<decimal> start_yr { get; set; }
        public bool co_production_ind { get; set; }
        public bool joint_venture_ind { get; set; }
        public Nullable<DateTime> answer_print_dt { get; set; }
        public Nullable<DateTime> pickup_dt { get; set; }
        public string res_signatory_txt { get; set; }
        public string episode_nbr { get; set; }
        public string media_type { get; set; }
        public string show_type_cd { get; set; }
        public string report_group { get; set; }
        public string photo_begin_dt { get; set; }
        public int tv_ind { get; set; }
        public string full_title { get; set; }
        public string mpm_number { get; set; }
        public string eidr_number { get; set; }

    }
}
