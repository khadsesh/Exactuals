namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getTV_pymtadjlst_Result
    {
        public int adj_id { get; set; }
        public string guild_nm { get; set; }
        public string talent_name { get; set; }
        public string ser_title { get; set; }
        public string sea_title { get; set; }
        public string picnbr { get; set; }
        public string product_title { get; set; }
        public string type { get; set; }
        public string reason_desc { get; set; }
        public string pymt_status { get; set; }
        public decimal adj_amt { get; set; }
        public string include_in_paid_itd_ind { get; set; }
        public string create_pymt_ind { get; set; }
        public string apply_towards_pension_ind { get; set; }
        public string period_ending { get; set; }
        public string reporting_date { get; set; }
        public int? run_nbr { get; set; }
        public int? version_id { get; set; }
        public string talent_ssn { get; set; }
        public string comment { get; set; }
        public string payee_name { get; set; }
        public string no_tax_ind { get; set; }
        public string r2m_group_cd { get; set; }
        public string reporting_group { get; set; }
        public string released_dt { get; set; }
        public string created_dt { get; set; }
        public string revised_dt { get; set; }
        public string ext_case_no { get; set; }
    }

    public class npc_sp_res_getTV_pymtadjdetail_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string talent_mfm_id { get; set; }
        public int No_column_name1 { get; set; }
        public int payee_id { get; set; }
        public int reason_cd { get; set; }
        public string comment { get; set; }
        public string period_ending { get; set; }
        public int? run_nbr { get; set; }
        public bool create_pymt_ind { get; set; }
        public bool apply_towards_pension_ind { get; set; }
        public bool include_in_paid_itd_ind { get; set; }
        public int adj_r2m_id { get; set; }
        public string r2m_group_cd { get; set; }
        public decimal? adj_amt { get; set; }
        public string No_column_name2 { get; set; }
        public int? adj_pct { get; set; }
        public int? version_id { get; set; }
        public string No_column_name3 { get; set; }
        public string r2m_cd { get; set; }
        public string reporting_date { get; set; }
        public bool pay_pension_ind { get; set; }
        public string ext_case_no { get; set; }
    }

    public class npc_sp_res_getTV_r2mgroupVerified_Result
    {
        public int count { get; set; }
    }

    public class npc_sp_res_updTV_pymtadjdetail_Result { }

    public class npc_sp_res_getTV_pymtadjperiod_Result
    {
        public string No_column_name1 { get; set; }
    }
}
