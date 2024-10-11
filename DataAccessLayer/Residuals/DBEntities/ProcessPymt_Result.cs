namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getTV_pymtlst_Result
    {
        public bool selected_ind { get; set; }
        public int tran_id { get; set; }
        public int day_id { get; set; }
        public string series_title { get; set; }
        public string season_title { get; set; }
        public string product_title { get; set; }
        public string mpm_number { get; set; }
        public string guild_nm { get; set; }
        public string pymt_status { get; set; }
        public string talent_ssn { get; set; }
        public string talent_name { get; set; }
        public string payee_ssn { get; set; }
        public int legacy_id { get; set; }
        public string emp_type { get; set; }
        public string payee_name { get; set; }
        public decimal? gross_amt { get; set; }
        public decimal? pensionable_amt { get; set; }
        public string adjustment { get; set; }
        public string release_dt { get; set; }
        public string created_dt { get; set; }
        public int? check_number { get; set; }
        public string check_date { get; set; }
        public string period_ending { get; set; }
        public string reporting_date { get; set; }
        public int? run_nbr { get; set; }
        public int? rearranged_run_nbr { get; set; }
        public string r2m_group { get; set; }
        public string excluded { get; set; }
        public string invoice_number { get; set; }
        public string disb_method { get; set; }
        public string completion_dt { get; set; }
        public string cleared_dt { get; set; }

        public int version_id { get; set; }
        public string payment_method { get; set; }
        public string Pension_Code { get; set; }
        public int? occupation_code { get; set; }
        public string earnings_code { get; set; }
        public int? sap_comp_cd { get; set; }
        public string sap_format { get; set; }
        public string sap_gl_acct { get; set; }
        public string sap_market { get; set; }
        public string sap_mpm { get; set; }
        public string sap_territory { get; set; }
        public string sap_intl_ord { get; set; }
        public int? vendor_id { get; set; }
        public string wbs_element { get; set; }
        public string disbursement_type { get; set; }
    }

    public class npc_sp_res_getTV_pymtdetaillst_Result
    {
        public int? tran_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public string terr_cd { get; set; }
        public decimal? obligation_amt { get; set; }
        public decimal? pension_amt { get; set; }
        public decimal? recouped_amt { get; set; }
        public string adjustments_ind { get; set; }
        public int? obligation_talent_pymt_id { get; set; }
        public string minor_withholding { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public decimal? gross_amt { get; set; }
        public decimal? pensionable_amt { get; set; }
        public decimal? tot_deductions { get; set; }
        public decimal? net_amt { get; set; }
        public string photo_dt { get; set; }
    }    

    public class npc_sp_res_updTV_pymtrerelease_Result
    {
        public string result { get; set; }
        public string series_title { get; set; }
        public string product_title { get; set; }
        public string guild_nm { get; set; }
        public string talent_name { get; set; }
        public string talent_ssn { get; set; }
        public string payee_name { get; set; }
        public string payee_ssn { get; set; }
        public int? legacy_id { get; set; }
        public string emp_type { get; set; }
        public string period_ending { get; set; }
        public int? run_nbr { get; set; }
        public int? rearranged_run_nbr { get; set; }
        public decimal? gross_amt { get; set; }
        public string r2m_cd { get; set; }
        public string error_ind { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string status { get; set; }
    }

    public class npc_sp_res_get_pymt_status_Result { }

    public class npc_sp_res_get_pymt_status_net_Result { }

    public class npc_sp_res_updTV_pymtadjrelease_Result : npc_sp_res_updTV_pymtrerelease_Result { }    

    public class npc_sp_res_updTV_pymthold_net_Result : npc_sp_res_updTV_pymtrerelease_Result { }

    public class npc_sp_res_updTV_pymtunhold_net_Result: npc_sp_res_updTV_pymtrerelease_Result { }

    public class npc_sp_res_updtal_lookup_pymthold_Result: npc_sp_res_updTV_pymtrerelease_Result { }

    public class npc_sp_res_updtal_lookup_pymtUnhold_Result: npc_sp_res_updTV_pymtrerelease_Result { }

}
