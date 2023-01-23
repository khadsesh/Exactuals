using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getset_statusSer_Result
    {
        public int product_id { get; set; }
        public string season_desc { get; set; }
        public string series_desc { get; set; }
        public string episode_nbr { get; set; }
        public string product_title { get; set; }
        public string mfm_desc { get; set; }
        public DateTime? photo_begin_dt { get; set; }
        public string product_type { get; set; }
        public string show_type { get; set; }
        public bool? res_obligation { get; set; }
        public string res_co_production_ind { get; set; }
        public string res_priority { get; set; }
        public string co_pod_with { get; set; }
        public string res_comments { get; set; }
        public bool? res_conversion_ind { get; set; }
        public bool? res_promo_launch_ind { get; set; }
        public bool? res_low_activity_ind { get; set; }
        public bool? res_pre_mkt_ind { get; set; }
        public bool? res_sag_ind { get; set; }
        public string auto_stat { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string No_column_name1 { get; set; }
        public string lowest_level_ind { get; set; }
        public int? active_episodes { get; set; }
        public string epi_desc { get; set; }
        public int? res_co_prod_stk_role_id { get; set; }
    }

    public class npc_sp_res_getset_statusser_obligation_Result
    {
        public string photoplay { get; set; }
        public int product_id { get; set; }
        public int guild_ctr { get; set; }
        public int guild_stk_role_id { get; set; }
        public string guild_name { get; set; }
        public string auto_status { get; set; }
        public string last_calc { get; set; }
        public string complete_dt { get; set; }
        public decimal appl_min_amt { get; set; }
        public decimal pt_base_amt { get; set; }
        public string auto_stat { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public int lvl { get; set; }
    }

    public class npc_sp_res_getset_statusser_oblig_guild_Result
    {
        public string version_name { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public bool res_claim { get; set; }
        public bool res_pre_paid { get; set; }
        public bool res_wga_royalty { get; set; }
    }

    public class npc_sp_res_getset_statusser_oblig_guildgridDtl_Result
    {
        public string r2m_group_cd { get; set; }
        public string formula_cd { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_res_updset_status_Result
    { }

    public class npc_sp_res_getprd_navigate_Result
    {
        public int? product_id { get; set; }
        public string product_title { get; set; }
        public int? No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_res_updset_status_guild_Result { }
}