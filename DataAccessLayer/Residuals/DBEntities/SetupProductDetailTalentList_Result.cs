using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_get_product_talent_list_Result
    {
        public int? guild_stk_role_id { get; set; }
        public int? contract_version_id { get; set; }
        public int? talent_mfm_id { get; set; }
        public string payee_legacy_id { get; set; }
        public string talent_ssn { get; set; }
        public int talent_stk_role_id { get; set; }
        public string talent_name { get; set; }
        public int? payee_stk_role_id { get; set; }
        public string contract_dt { get; set; }
        public int? override_contract_version_id { get; set; }
        public int? job_category_cd { get; set; }
        public double? days_worked { get; set; }
        public decimal? init_comp_amt { get; set; }
        public decimal? pt_base_amt { get; set; }
        public decimal? hbsvod_min_amt { get; set; }
        public string pay_tax_cd { get; set; }
        public string city_cd { get; set; }
        public int pay_pension_ind { get; set; }
        public decimal? supp_pen_ceiling_amt { get; set; }
        public decimal? other_pen_ceiling_amt { get; set; }
        public int? participant_ind { get; set; }
        public string wga_team_flg { get; set; }
        public decimal? recoup_amt { get; set; }
        public decimal? appl_min_amt { get; set; }
        public decimal? streaming_min { get; set; }
        public decimal? ffre_min_amt { get; set; }
        public decimal? theatrical_min_amt { get; set; }
        public string pro_rata_pct { get; set; }
        public decimal? units_123 { get; set; }
        public decimal? pickup_ts_units { get; set; }
        public decimal? time_units { get; set; }
        public decimal? salary_units { get; set; }
        public decimal? base_amt { get; set; }
        public decimal? recouped_amt { get; set; }
        public int? auto_calc_ind { get; set; }
        public int? talent_role_id { get; set; }
        public decimal? additional_fees_amt { get; set; }
        public int? base_units { get; set; }
        public decimal? system_appl_min_amt { get; set; }
        public string multiple_payees_ind { get; set; }
        public string payee_nm { get; set; }
        public decimal? system_theatrical_min_amt { get; set; }
        public decimal? system_units_123 { get; set; }
        public decimal? system_pickup_ts_units { get; set; }
        public int? system_base_units { get; set; }
        public string talent_job_category { get; set; }
        public string pay_tax_cd_2 { get; set; }
        public string override_contract_desc { get; set; }
        public string contract_desc { get; set; }
        public string guild_pct { get; set; }
        public string setup_complete_dt { get; set; }
        public string talent_role_desc { get; set; }
        public int? nbr_of_like_talent_roles { get; set; }
        public decimal? pickup_base_amt { get; set; }
        public decimal? system_supp_pen_ceiling_amt { get; set; }
        public decimal? system_other_pen_ceiling_amt { get; set; }
        public string date_of_death { get; set; }
        public decimal? system_pt_base_amt { get; set; }
        public int? star_ind { get; set; }
        public decimal? pension_bf_amt { get; set; }
        public decimal? minor_withholding { get; set; }
        public string r2m_Override { get; set; }
        public string pymt_Override { get; set; }
        public int? guild_sort { get; set; }
        public decimal? system_hbsvod_min_amt { get; set; }
        public decimal? system_ffre_min_amt { get; set; }
    }

    public class npc_sp_res_get_product_talent_list_working_table_Result
    {
        public int? product_id { get; set; }
        public int? guild_stk_role_id { get; set; }
        public int? contract_version_id { get; set; }
        public int? talent_mfm_id { get; set; }
        public string payee_legacy_id { get; set; }
        public string talent_ssn { get; set; }
        public int? talent_stk_role_id { get; set; }
        public string talent_name { get; set; }
        public int? payee_stk_role_id { get; set; }
        public string contract_dt { get; set; }
        public int? override_contract_version_id { get; set; }
        public int? job_category_cd { get; set; }
        public double? days_worked { get; set; }
        public decimal? init_comp_amt { get; set; }
        public decimal? pt_base_amt { get; set; }
        public decimal? hbsvod_min_amt { get; set; }
        public string pay_tax_cd { get; set; }
        public string city_cd { get; set; }
        public int pay_pension_ind { get; set; }
        public decimal? supp_pen_ceiling_amt { get; set; }
        public decimal? other_pen_ceiling_amt { get; set; }
        public int participant_ind { get; set; }
        public string wga_team_flg { get; set; }
        public decimal? recoup_amt { get; set; }
        public decimal? appl_min_amt { get; set; }
        public decimal? streaming_min { get; set; }
        public decimal? ffre_min_amt { get; set; }
        public decimal? theatrical_min_amt { get; set; }
        public string pro_rata_pct { get; set; }
        public decimal? units_123 { get; set; }
        public decimal? pickup_ts_units { get; set; }
        public decimal? base_amt { get; set; }
        public decimal? recouped_amt { get; set; }
        public int? product_talent_list_id { get; set; }
        public string error { get; set; }
        public int guild_sort { get; set; }
    }

    public class npc_sp_res_get_talent_payee_looup_using_empl_id_Result
    {
        public string payee_type { get; set; }
        public string legacy_id { get; set; }
        public int? payee_stk_id { get; set; }
        public int? Payee_stk_role_id { get; set; }
        public string payee_ssn_taxid { get; set; }
        public string payee_name { get; set; }
        public string payee_type_desc { get; set; }
        public int major_sort { get; set; }
        public string complete_string { get; set; }
        public int? talent_stk_id { get; set; }
        public int? talent_stk_role_id { get; set; }
        public string talent_ssn_taxid { get; set; }
        public string talent_name { get; set; }
    }

    public class npc_sp_res_getset_taldetailfielddisplay_All_Result : npc_sp_res_getset_taldetailfielddisplay_net_Result
    {
        public int? contract_version_id { get; set; }
    }

    public class npc_sp_res_upd_product_talent_list_working_table_Result { }

    public class npc_sp_res_updset_product_talent_list_working_table_Result { }
}
