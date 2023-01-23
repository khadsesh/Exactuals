using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getset_taltallst_Result
    {
        public int talent_mfm_id { get; set; }
        public int guild_stk_role_id { get; set; }
        public int talent_stk_role_id { get; set; }
        public string talen_nm { get; set; }
        public string tax_id { get; set; }
        public string guild_name { get; set; }
    }

    public class npc_sp_res_getset_taldetail_net_Result
    {
        public int? contract_version_id { get; set; }
        public int talent_mfm_id { get; set; }
        public string contract_dt { get; set; }
        public int? override_contract_version_id { get; set; }
        public string multiple_payees_ind { get; set; }
        public string payee_nm { get; set; }
        public int? auto_calc_ind { get; set; }
        public int? talent_role_id { get; set; }
        public double? days_worked { get; set; }
        public decimal? init_comp_amt { get; set; }
        public decimal? pt_base_amt { get; set; }
        public decimal? appl_min_amt { get; set; }
        public decimal? additional_fees_amt { get; set; }
        public decimal? theatrical_min_amt { get; set; }
        public string pro_rata_pct { get; set; }
        public string pay_tax_cd { get; set; }
        public string city_cd { get; set; }
        public bool pay_pension_ind { get; set; }
        public decimal? units_123 { get; set; }
        public decimal? pickup_ts_units { get; set; }
        public int? base_units { get; set; }
        public decimal? supp_pen_ceiling_amt { get; set; }
        public decimal? other_pen_ceiling_amt { get; set; }
        public bool? participant_ind { get; set; }
        public decimal? recoup_amt { get; set; }
        public decimal? recouped_amt { get; set; }
        public decimal? system_appl_min_amt { get; set; }
        public decimal? system_theatrical_min_amt { get; set; }
        public decimal? system_units_123 { get; set; }
        public decimal? system_pickup_ts_units { get; set; }
        public int? system_base_units { get; set; }
        public string talent_job_category { get; set; }
        public string No_column_name1 { get; set; }
        public string override_contract_desc { get; set; }
        public int talent_stk_role_id { get; set; }
        public string contract_desc { get; set; }
        public string guild_pct { get; set; }
        public string setup_complete_dt { get; set; }
        public string talent_ssn { get; set; }
        public string talent_name { get; set; }
        public string payee_legacy_id { get; set; }
        public int? job_category_cd { get; set; }
        public string talent_role_desc { get; set; }
        public int nbr_of_like_talent_roles { get; set; }
        public decimal? pickup_base_amt { get; set; }
        public decimal? No_column_name2 { get; set; }
        public decimal? system_supp_pen_ceiling_amt { get; set; }
        public decimal? system_other_pen_ceiling_amt { get; set; }
        public string date_of_death { get; set; }
        public decimal? system_pt_base_amt { get; set; }
        public bool? star_ind { get; set; }
        public decimal? pension_bf_amt { get; set; }
        public decimal? minor_withholding { get; set; }
        public decimal? streaming_min { get; set; }
        public string wga_team_flag { get; set; }
        public decimal? time_units { get; set; }
        public decimal? salary_units { get; set; }
        public string r2m_Override { get; set; }
        public string pymt_Override { get; set; }
        public decimal? hbsvod_min_amt { get; set; }
        public decimal? system_hbsvod_min_amt { get; set; }
        public decimal? ffre_min_amt { get; set; }
        public decimal? system_ffre_min_amt { get; set; }
        public string talent_advance { get; set; }
    }

    public class npc_sp_res_getset_taldetailcontractlst_Result
    {
        public int contract_version_id { get; set; }
        public string contract_desc { get; set; }
        public int? seq { get; set; }
        public string version_name { get; set; }
        public int selected_ind { get; set; }
        public int? guild_stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public string setup_complete_dt { get; set; }
    }

    public class npc_sp_res_getset_prodguildstatus_Result
    {
        public string setup_complete_dt { get; set; }
    }

    public class npc_sp_res_getset_taldetailfielddisplay_net_Result
    {
        public char talent_role_id { get; set; }
        public char days_worked { get; set; }
        public char init_comp_amt { get; set; }
        public char pt_base_amt { get; set; }
        public char appl_min_amt { get; set; }
        public char additional_fees_amt { get; set; }
        public char theatrical_min_amt { get; set; }
        public string pro_rata_pct { get; set; }
        public string pay_tax_cd { get; set; }
        public string city_cd { get; set; }
        public char pay_pension_ind { get; set; }
        public char units_123 { get; set; }
        public char pickup_ts_units { get; set; }
        public char base_units { get; set; }
        public char pen_ceiling_caption { get; set; }
        public char supp_pen_ceiling_amt { get; set; }
        public char other_pen_ceiling_amt { get; set; }
        public char participant_ind { get; set; }
        public char recoup_amt { get; set; }
        public char recouped_amt { get; set; }
        public char job_category_cd { get; set; }
        public char nbr_of_like_talent_roles { get; set; }
        public char pickup_base_amt { get; set; }
        public char base_amt { get; set; }
        public char star_ind { get; set; }
        public char pension_bf_amt { get; set; }
        public char minor_withhold { get; set; }
        public char streaming_min { get; set; }
        public string WGA_team_flag { get; set; }
        public char hbsvod_min_amt { get; set; }
        public char ffre_min_amt { get; set; }
    }

    public class npc_sp_res_getset_talr2mlst_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public string override_pct { get; set; }
        public bool? pay_ind { get; set; }
        public bool? mkt_include_ind { get; set; }
        public bool? No_column_name1 { get; set; }
        public bool? No_column_name2 { get; set; }
    }

    public class npc_sp_res_getset_talpymtoverrideslst_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public string rule_type_desc { get; set; }
        public string pymt_override_desc { get; set; }
        public decimal? override_pymt_amt { get; set; }
        public string override_pymt_pct { get; set; }
        public decimal? additional_pymt_amt { get; set; }
        public string short_nm { get; set; }
        public int? level_nbr { get; set; }
        public int? run_from { get; set; }
        public string rule_type_cd { get; set; }
    }

    public class npc_sp_res_getset_taldetailautocalc_net_Result
    {
        public decimal? pt_base_amt { get; set; }
        public decimal? appl_min_amt { get; set; }
        public decimal? theatrical_min_amt { get; set; }
        public int? units_123 { get; set; }
        public decimal? pickup_ts_units { get; set; }
        public int? base_units { get; set; }
        public decimal? supp_pen_ceiling_amt { get; set; }
        public decimal? other_pen_ceiling_amt { get; set; }
        public decimal? streaming_min { get; set; }
        public decimal? hbsvod_min_amt { get; set; }
        public decimal? ffre_min_amt { get; set; }
    }

    public class npc_sp_res_getset_taldetailguild_Result
    {
        public int guild_stk_role_id { get; set; }
        public string guild_name { get; set; }
    }

    public class npc_sp_res_getset_taldetailpayeelst_net_Result
    {
        public string type { get; set; }
        public string legacy_id { get; set; }
        public int stk_role_id { get; set; }
        public string ssn_taxid { get; set; }
        public string name { get; set; }
        public string payee_type_desc { get; set; }
        public string major_sort { get; set; }
        public string complete_string { get; set; }
    }

    public class npc_sp_res_getset_taldetailoverridecontractlst_Result
    {
        public int contract_version_id { get; set; }
        public string contract_desc { get; set; }
    }

    public class npc_sp_res_getset_taldetailoverridestatus_Result
    {
        public string override_contract_version_reqd_ind { get; set; }
    }

    public class npc_sp_res_getset_taldetailpayeedtllst_Result
    {
        public int? total_pages { get; set; }
        public int? payee_id { get; set; }
        public int? payee_stk_role_id { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string alloc_pct { get; set; }
        public int? pymt_method_cd { get; set; }
        public int? pymt_delivery_cd { get; set; }
        public string description { get; set; }
        public int? legacy_id { get; set; }
        public int hold_payment { get; set; }
    }

    public class npc_sp_res_updset_taldetailpayeedtllst_Result { }

    public class npc_sp_res_updset_taldetail_net_Result
    {
        public int new_talent_mfm_id { get; set; }
    }

    public class npc_sp_res_get_Tal_wga_flags_Result
    {
        public int talent_mfm_id { get; set; }
        public int? job_category_cd { get; set; }
        public string wga_team_flg { get; set; }
    }

    public class npc_sp_res_updset_wga_tal_prorata_Result
    {
        public int talent_mfm_id { get; set; }
        public int? job_category_cd { get; set; }
        public string wga_team_flg { get; set; }
    }

    public class npc_sp_res_getset_taldetailtalentssnmatch_Result
    {
        public int? stk_role_id { get; set; }
        public int? stk_id { get; set; }
        public string talen_nm { get; set; }
    }

    public class npc_sp_res_getset_taldetailr2mdetaillst_Result
    {
        public int? total_pages { get; set; }
        public int talent_mfm_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string override_pct { get; set; }
        public bool? pay_ind { get; set; }
        public bool? mkt_include_ind { get; set; }
    }

    public class npc_sp_res_updset_taldetailr2mdetaillst_Result { }

    public class npc_sp_res_gettal_payeelst_net_Result
    {
        public string No_column_name1 { get; set; }
        public string common_cd { get; set; }
        public string legacy_id_1 { get; set; }
        public string No_column_name2 { get; set; }
        public string ssnId { get; set; }
        public decimal? alloc_pct { get; set; }
        public string hold_payment { get; set; }
        public string description { get; set; }
        public string legacy_id_2 { get; set; }
        public int payee_id { get; set; }
        public int payee_stk_role_id { get; set; }
        public string vendor_id { get; set; }
        public string empl_id { get; set; }
        public string empl_class { get; set; }
        public string empl_rcd { get; set; }
    }

    public class npc_sp_res_gettal_payeedetail_Result
    {
        public int payee_id { get; set; }
        public DateTime payee_eff_dt { get; set; }
        public DateTime? payee_exp_dt { get; set; }
        public int pymt_method_cd { get; set; }
        public int pymt_delivery_cd { get; set; }
        public decimal? alloc_pct { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string description { get; set; }
        public string legacy_id { get; set; }
    }

    public class npc_sp_res_gettal_payeedetail_totalpct_Result
    {
        public decimal? No_column_name1 { get; set; }
    }

    public class npc_sp_res_updtal_payeedetail_Result { }

    public class npc_sp_res_getset_talreportsel_Result
    {
        public bool selected_ind { get; set; }
        public int? product_id { get; set; }
        public string episode_nbr { get; set; }
        public string season_title { get; set; }
        public string episode_title { get; set; }
        public string type { get; set; }
        public string rpt_group_cd { get; set; }
    }

    public class npc_sp_res_getset_talpymtoverridesdtlrunlst_Result
    {
        public int? total_pages { get; set; }
        public int? talent_pymt_override_id { get; set; }
        public int? run_from { get; set; }
        public int? run_to { get; set; }
        public decimal? override_pymt_amt { get; set; }
        public string override_pymt_pct { get; set; }
        public decimal? additional_pymt_amt { get; set; }
    }

    public class npc_sp_res_updset_talpymtoverridesdtlrunlst_Result { }

    public class npc_sp_res_getset_talpymtoverridesdtllevellst_Result
    {
        public int? total_pages { get; set; }
        public int? talent_pymt_override_id { get; set; }
        public int? level_nbr { get; set; }
        public decimal? override_pymt_amt { get; set; }
        public string override_pymt_pct { get; set; }
        public decimal? additional_pymt_amt { get; set; }
    }

    public class npc_sp_res_updset_talpymtoverridesdtllevellst_Result { }

    public class npc_sp_res_getset_talpymtoverridesdtlzonelst_Result
    {
        public int? total_pages { get; set; }
        public int? talent_pymt_override_id { get; set; }
        public int? terr_template_id { get; set; }
        public string zone_terr_cd { get; set; }
        public decimal? override_pymt_amt { get; set; }
        public string override_pymt_pct { get; set; }
        public decimal? additional_pymt_amt { get; set; }
    }

    public class npc_sp_res_updset_talpymtoverridesdtlzonelst_Result { }

    public class npc_sp_res_getset_talent_advance_Result
    {
        public int? advance_id { get; set; }
        public int? talent_mfm_id { get; set; }
        public decimal? advance_amt { get; set; }
        public decimal? remaining_advance_amt { get; set; }
        public string advance_description { get; set; }
        public decimal? total_talent_advance_amount { get; set; }
    }

    public class npc_sp_res_get_talent_advance_earned_Result
    {
        public int? advance_earned_id { get; set; }
        public string date_type { get; set; }
        public DateTime? date { get; set; }
        public string run_nbr { get; set; }
        public int? version_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public decimal? advance_earned_amt { get; set; }
        public string pymt_status { get; set; }
    }

    public class npc_sp_res_get_talent_advance_earned_for_excel_export_Result
    {
        public int? advance_id { get; set; }
        public string Family { get; set; }
        public string Product { get; set; }
        public string Issue { get; set; }
        public string MPM_Number { get; set; }
        public string Guild { get; set; }
        public string Talent { get; set; }
        public decimal? Advance { get; set; }
        public decimal? Balance { get; set; }
        public string Advance_Description { get; set; }
        public string Date_Type { get; set; }
        public DateTime? Date { get; set; }
        public int? Run__ { get; set; }
        public int? Exh_YR { get; set; }
        public int? Window__ { get; set; }
        public int? Level__ { get; set; }
        public int? Version { get; set; }
        public string R2M_Group { get; set; }
        public string R2M { get; set; }
        public decimal? Earned { get; set; }
        public string Payment_Status { get; set; }
    }

    public class npc_sp_res_get_talent_advance_by_advance_id_Result
    {
        public int? advance_id { get; set; }
        public int? talent_mfm_id { get; set; }
        public decimal? advance_amt { get; set; }
        public string advance_description { get; set; }
        public int? advance_r2m_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public bool? exclude { get; set; }
    }

    public class npc_sp_res_getset_talent_advance_for_excel_export_Result
    {
        public int? advance_id { get; set; }
        public string Family { get; set; }
        public string Product { get; set; }
        public string Issue { get; set; }
        public string MPM_Number { get; set; }
        public string Guild { get; set; }
        public string Talent { get; set; }
        public decimal? Advance { get; set; }
        public decimal? Balance { get; set; }
        public string Advance_Description { get; set; }
        public string R2M_Group { get; set; }
        public string R2M { get; set; }
        public string Exclude { get; set; }
    }

    public class npc_sp_com_get_user_application_role_Result
    {
        public string system_userid { get; set; }
        public string fname { get; set; }
        public string lname { get; set; }
        public int? application_role_id { get; set; }
        public int? role_id { get; set; }
        public string role_desc { get; set; }
        public int? application_id { get; set; }
        public string application_desc { get; set; }
    }

    public class npc_sp_res_upd_talent_advance_Result { }
}