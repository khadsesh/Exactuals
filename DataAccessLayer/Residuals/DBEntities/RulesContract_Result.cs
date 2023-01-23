namespace DataAccessLayer.Residuals.DBEntities
{
    #region Rules Contract Due Dates
    public class npc_sp_res_getcon_converduedatelst_Result
    {
        public int? contract_version_due_date_id { get; set; }
        public string r2m_group_desc { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public int days_due { get; set; }
        public string system_code_desc_1 { get; set; }
        public string system_code_desc_2 { get; set; }
    }

    public class npc_sp_res_getcon_converduedate_Result
    {
        public string r2m_group_cd { get; set; }
        public bool? revenue_based_ind { get; set; }
        public bool? usage_based_ind { get; set; }
        public int days_due { get; set; }
        public int? date_type_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int? calc_freq_cd { get; set; }
    }

    public class npc_sp_res_updcon_converduedate_Result { }
    #endregion

    #region Rules Contract Pension Groups
    public class npc_sp_res_getcon_conpengrplst_Result
    {
        public string mfm_r2m { get; set; }
        public string pension_group { get; set; }
        public int? pension_group_cd { get; set; }
    }

    public class npc_sp_res_getcon_conpengrpdetl_Result
    {
        public int? pension_group_id { get; set; }
        public int? market_matrix_id { get; set; }
        public string mfm_r2m { get; set; }
        public string pension_group { get; set; }
        public int? pension_group_cd { get; set; }
    }

    public class npc_sp_res_updcon_conpengrpdetl_Result { }
    #endregion

    #region Rules Contract Allocation
    public class npc_sp_res_getcon_converalloclst_Result
    {
        public int contract_alloc_option_id { get; set; }
        public string mfm_desc { get; set; }
        public string product_type { get; set; }
        public string product_length { get; set; }
        public string begin_release_dt { get; set; }
        public string end_release_dt { get; set; }
        public string allocation_option { get; set; }
    }

    public class npc_sp_res_getcon_converallocdetail_Result
    {
        public string mfm_cd { get; set; }
        public int? product_type_cd { get; set; }
        public string begin_release_dt { get; set; }
        public string end_release_dt { get; set; }
        public int? allocation_option_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int? product_length_cd { get; set; }
    }

    public class npc_sp_res_updcon_converallocdetail_Result { }
    #endregion

    #region Rules Contract Hierarchy
    public class npc_sp_res_getcon_conguilddetaillst_Result
    {
        public string reporting_name { get; set; }
        public string guild_eff_dt { get; set; }
        public decimal? pymt_min_threshold_amt { get; set; }
        public string test_pymt_cd_1 { get; set; }
        public string comment { get; set; }
        public int? test_pymt_cd_2 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updcon_conguilddetail_Result { }

    public class npc_sp_res_getcon_condetail_Result
    {
        public string No_column_name1 { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string comment { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updcon_condetail_net_Result { }

    public class npc_sp_res_getcon_converdetail_Result
    {
        public int?  version_name_id { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string release_dt { get; set; }
        public string comment { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public bool? basic_guild_ind { get; set; }
        public string air_release_exp_dt { get; set; }
        public int? parent_contract_version_id { get; set; }
        public string min_ceiling_ratio { get; set; }
        public int? allocation_option_cd { get; set; }
        public string pension_ceiling_ratio_ind { get; set; }
        public int? pension_ceiling_base_cd { get; set; }
    }

    public class npc_sp_res_updcon_converdetail_net_Result { }
    #endregion
}
