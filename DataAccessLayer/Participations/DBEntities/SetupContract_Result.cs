using System;

namespace DataAccessLayer.Participations.DBEntities
{
    #region Territory Hierarchy
    public class npc_sp_par_getset_constmtterrlst_Result
    {
        public string ID { get; set; }
        public string ID2 { get; set; }
        public string lang_cd { get; set; }
        public int contract_id { get; set; }
        public string root_terr { get; set; }
        public int level_no { get; set; }
        public string short_nm { get; set; }
        public string terr_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_conterrhierlst_Result : npc_sp_par_getset_constmtterrlst_Result
    {
    }

    public class npc_sp_par_updcont_terrhiercm_Result
    {
    }

    public class npc_sp_par_getset_constmtterrneww_Result
    {
        public string terr_type_cd { get; set; }
        public string ID { get; set; }
        public string short_nm { get; set; }
        public string parent_name { get; set; }
    }

    public class npc_sp_par_updset_constmtterrassign_Result
    {
    }
    public class npc_sp_par_updset_conterrmassmovedetail_Result
    {
    }
    public class npc_sp_par_getset_constmtterrdetail_Result
    {
        public string contract_group_desc { get; set; }
        public string contract_group_nbr { get; set; }
        public string terr_template_desc { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_constmtterrdetail_Result
    {
    }
    #endregion

    #region Setup Contract Hierarchy
    public class npc_sp_par_getset_conlst_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string desc1 { get; set; }
        public string flag { get; set; }
        public string participant_stk_role_id { get; set; }
        public string id1 { get; set; }
        public int stmt_seq_nbr { get; set; }
        public int group_id { get; set; }
        public int contract_id { get; set; }
        public int? participant_id { get; set; }
        public int? payee_id { get; set; }
        public int lvl { get; set; }
    }
    #endregion

    #region Setup Contract Stmt Frequency
    public class npc_sp_par_getset_constmtfreqlst_Result
    {
        public string first_stmt_dt { get; set; }
        public string contract_group_desc { get; set; }
        public string cal_src { get; set; }
        public string freq { get; set; }
        public string dayid { get; set; }
        public int begin_ind { get; set; }
        public int? daysdue { get; set; }
    }

    public class npc_sp_par_getset_constmtfreqdetail_Result
    {
        public string common_cd { get; set; }
        public int stmt_freq_cd { get; set; }
        public string dayid { get; set; }
        public string cal_source_cd { get; set; }
        public string nbr_of_periods { get; set; }
        public int? days_before_penalty { get; set; }
        public string created_by { get; set; }
        public string Created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string ceated_dt { get; set; }
    }

    public class npc_sp_par_updset_constmtfreqdetail_Result { }
    #endregion

    #region Setup Contract History
    public class npc_sp_par_getque_history_report_Result
    {
        public string contract_nbr { get; set; }
        public string participant { get; set; }
        public string period { get; set; }
        public string executed_dt_1 { get; set; }
        public string assignee_user { get; set; }
        public string action_desc { get; set; }
        public int? contract_id { get; set; }
        public int? day_id { get; set; }
        public string activity_executed_by_userid { get; set; }
        public string executed_dt_2 { get; set; }
        public string contract_group_desc { get; set; }
        public string product_title { get; set; }
        public string release_dt { get; set; }
    }

    public class npc_sp_par_getque_historylst_Result
    {
        public string executed_dt { get; set; }
        public string activity_executed_by { get; set; }
        public string to_user { get; set; }
        public string period_end_dt { get; set; }
        public string status { get; set; }
        public string routing_history_desc { get; set; }
        public int? contract_id { get; set; }
    }
    #endregion

    #region Setup Contract Stmt Copy
    public class npc_sp_par_updset_constmtdetail_Result
    {

    }
    #endregion

    #region Setup Contract Comments
    public class comments_Result
    {
        public string period_end_dt { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }
        public string revised_dt { get; set; }
        public string revised_by { get; set; }
    }

    public class npc_sp_par_getque_commentslst_Result : comments_Result
    {
        public int group_comment_id { get; set; }
        public int group_id { get; set; }
        public string status { get; set; }
        public string comment_desc { get; set; }
    }

    public class npc_sp_par_getque_commentsDetail_Result : comments_Result
    {
        public string contract_group_desc { get; set; }
        public int? reason_type_cd { get; set; }
        public string comment_desc { get; set; }
    }

    public class npc_sp_par_updque_commentsDetail_Result { }
    #endregion

    #region Setup Contract group
    public class npc_sp_par_getset_congrpdetail_Result
    {
        public string contract_grp_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public int part_dept_cd { get; set; }
        public Nullable<int> group_status_cd { get; set; }
        public int group_id { get; set; }
        public string abstract_url { get; set; }
        public bool asr_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_congrpdetail_Result
    {
        public int No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_par_getque_stmtstsrtchk_Result
    {
        public string flag { get; set; }
        public string route_status { get; set; }
    }
    #endregion

    #region Setup Contract Contract

    public class npc_sp_par_getset_condetail_Result
    {
        public int? part_dept_cd { get; set; }
        public int? product_count { get; set; }

        public int? terr_template_id { get; set; }
        public int? part_deal_type_cd { get; set; }
        public int? part_contract_type_cd { get; set; }
        public int? financial_status_cd { get; set; }
        public Boolean exhibit_ind { get; set; }
        public Boolean priority_ind { get; set; }
        public Boolean audit_ind { get; set; }
        public Boolean litigation_ind { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string dayid { get; set; }
        public int? days_before_penalty { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string cal_source_cd { get; set; }
        public int? stmt_freq_cd { get; set; }
        public int? reponsible_part_dept_cd { get; set; }
        public int? skill_level_cd { get; set; }
        public Boolean executed_ind { get; set; }
        public int? Crcy_cd { get; set; }
        public int? company_stk_role_id { get; set; }
        public int? Division_cd { get; set; }
        public int? Behalf_cd { get; set; }
        public string sname { get; set; }
        public Boolean deemed_part_ind { get; set; }
        public int? deemed_role_cd { get; set; }
        public decimal? deemed_prebreak_pct { get; set; }
        public decimal? deemed_postbreak_pct { get; set; }
        public decimal? deemed_initial_comp { get; set; }
        public int? exhibit_type_cd { get; set; }
        public string assignee_user_id { get; set; }
        public string photoplay { get; set; }
        public int? nbr_of_breakevens { get; set; }
        public int? contract_status_cd { get; set; }
        public int? like_contract_id { get; set; }
        public string disable_ind { get; set; }
        public string abstract_url { get; set; }
        public int? part_group_type_cd { get; set; }
        public string contract_name { get; set; }
        public string sap_gl_cd { get; set; }
        public string mpm_number { get; set; }
        public string validated_brief { get; set; }

    }

    public class npc_sp_par_updset_condetail_Result
    {
    }
    #endregion

    #region Copy Contract
    public class npc_sp_par_updset_ConCopy_validate_Result
    {
    }

    public class npc_sp_par_updset_ConCopy_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_validate_Copy_to_Diff_Cont_Group_Result
    {
        public int No_column_name1 { get; set; }
    }
    #endregion

    #region Setup Contract Snapshot
    public class npc_sp_par_getset_consnap_sectionlst_Result
    {
        public int section_id { get; set; }
        public string section_cd { get; set; }
        public int include_ind { get; set; }
        public string section_nm { get; set; }
    }
    #endregion

    #region Setup Contract Abstract
    public class npc_sp_par_setUploadAbstract_Result
    {
        public string abstract_url { get; set; }
    }
    #endregion

    #region Setup Contract Override Route
    public class npc_sp_par_getque_groute_info_Result
    {
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public string No_column_name4 { get; set; }
        public string No_column_name5 { get; set; }
    }

    public class npc_sp_par_updque_override_ACR_Result
    {
    }

    public class npc_sp_par_updque_override_FCA_Result
    {
    }
    #endregion

    #region Setup Contract Revision Detail
    public class npc_sp_par_getset_conrevdetail_Result
    {
        public string revision_dt { get; set; }
        public string revision_source { get; set; }
        public string revision_desc { get; set; }
    }

    public class npc_sp_par_updset_conrevdetail_Result
    { }

    #endregion

    #region Setup Contract Payee
    public class npc_sp_par_updset_conpayeedetail_Result
    {

    }
    public class npc_sp_par_getset_conpayeedetail_Result
    {
        public string payee_nm { get; set; }
        public int? payee_stk_role_id { get; set; }
        public int? taxid { get; set; }
        public string payee_item_cd { get; set; }
        public string payee_type_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int? crcy_cd { get; set; }
        public int? pymt_delivery_cd { get; set; }
        public int? pymt_method_cd { get; set; }
        public string wire_acct_nbr_1 { get; set; }
        public string stmt_stk_name { get; set; }
        public int? stmt_mail_addr_id { get; set; }
        public string addr_line1_4 { get; set; }
        public string addr_line2_4 { get; set; }
        public string addr_line3_4 { get; set; }
        public string wire_aba_nbr { get; set; }
        public string wire_acct_nbr_2 { get; set; }
        public int? stmt_contact_stk_role_id { get; set; }
        public string stmt_contact { get; set; }
        public Nullable<int> stmt_contact_addr_id { get; set; }
        public string addr_line1_1 { get; set; }
        public string addr_line2_1 { get; set; }
        public string addr_line3_1 { get; set; }
        public int? pymt_mail_stk_role_id { get; set; }
        public string pymt_stk_mail_nm { get; set; }
        public int? pymt_mail_addr_id { get; set; }
        public string addr_line1_2 { get; set; }
        public string addr_line2_2 { get; set; }
        public string addr_line3_2 { get; set; }
        public int? pymt_contact_stk_role_id { get; set; }
        public string pymt_contact_nm { get; set; }
        public Nullable<int> pymt_contact_addr_id { get; set; }
        public string addr_line1_3 { get; set; }
        public string addr_line2_3 { get; set; }
        public string addr_line3_3 { get; set; }
        public bool pymt_hold_ind { get; set; }
        public string pymt_hold_comment { get; set; }
        public int? stmt_mail_stk_role_id { get; set; }
        public string participant_nm { get; set; }
        public string parent_payee_nm { get; set; }
        public decimal? payee_pct { get; set; }
        public int? pymt_duedate_method_cd { get; set; }
        public bool single_check_ind_default { get; set; }
        public int? stmt_delivery_method_cd { get; set; }
        public int? pymt_delivery_method_cd { get; set; }
        public int? stk_id_1 { get; set; }
        public int? stk_role_cd_1 { get; set; }
        public int? stmt_contact_email_id { get; set; }
        public int? pymt_contact_email_id { get; set; }
        public int? stk_id_2 { get; set; }
        public int? stk_role_cd_2 { get; set; }
        public int? stk_id_3 { get; set; }
        public int? stk_role_cd_3 { get; set; }
        public int? cl_template_cd { get; set; }
        public int? cl_ebsc_sig_cd { get; set; }
        public int? cl_on_behalf_cd { get; set; }
        public string sap_vendor_id { get; set; }
        public int? empl_id { get; set; }
        public string empl_class { get; set; }
        public int? empl_rcd { get; set; }
        public string company { get; set; }
        public int? cl_taxform_cd { get; set; }
        public int? pay_tax_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    #endregion

    #region Setup Contract Statement AUD
    public class npc_sp_par_getset_constmtdetail_Result
    {
        public int stmt_id { get; set; }
        public Nullable<int> selection_ind { get; set; }
        public string stmt_desc { get; set; }
        public string old_obligation_nbr { get; set; }
        public Nullable<int> exhibit_group_id { get; set; }
        public Nullable<int> exhibit_contract_id { get; set; }
        public Nullable<int> exhibit_stmt_id { get; set; }
        public string deal_type { get; set; }
        public string No_column_name1 { get; set; }
        public Nullable<int> font_cd { get; set; }
        public Nullable<int> font_style_cd { get; set; }
        public Nullable<int> font_color_cd { get; set; }
        public Nullable<int> font_size_cd { get; set; }
        public Nullable<int> vertical_alignment_cd { get; set; }
        public Nullable<int> horizontal_alignment_cd { get; set; }
        public int orientation_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int stmt_seq_nbr { get; set; }
        public Nullable<int> fee_template_id { get; set; }
        public Nullable<int> stmt_category_cd { get; set; }
        public string property_title_override { get; set; }
        public string exist_ind { get; set; }
        public Nullable<int> stmt_activity_cd { get; set; }
        public string net_gross_ind { get; set; }
        public Nullable<int> trigger_stmt_id { get; set; }
        public string break_type_ind { get; set; }
        public Nullable<int> like_Stmt_id { get; set; }
        public bool No_column_name2 { get; set; }
        public int paper_size_ind { get; set; }
        public bool multi_product_ind { get; set; }
        public Nullable<int> products_per_page { get; set; }
        public string No_column_name3 { get; set; }
        public int multi_product_sort_ind { get; set; }
        public Nullable<bool> roll_3rdparty_ind { get; set; }
        public string contract_type_override { get; set; }
        public Nullable<bool> stmt_nbr_ind { get; set; }
        public Nullable<int> ovr_episode_cnt { get; set; }
        public Nullable<int> No_column_name4 { get; set; }
        public Nullable<bool> recon_rpt_ind { get; set; }
        public bool total_column_visible { get; set; }
        public Nullable<bool> drilldown_rpt_ind { get; set; }
        public Nullable<bool> recon_rpt_multi_product_ind { get; set; }
        public Nullable<int> Autocreate_Getcell_Cd { get; set; }
        public string Autocreate { get; set; }
        public int esd_stmt_rpt_ind { get; set; }
        public bool participant_ITD_ind { get; set; }
        public Nullable<bool> participant_currentp_ind { get; set; }
        public Nullable<bool> participant_collapse_ind { get; set; }
        public Nullable<int> participant_stmt_package_cd { get; set; }
    }
    #endregion

    #region Setup Contract Product Detail
    public class npc_sp_par_getset_conproddetail_Result
    {
        public string product_title { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public decimal alloc_pct { get; set; }
        public string created_by { get; set; }
        public string No_column_name1 { get; set; }
        public string revised_by { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_par_updset_conproddetail_Result
    { }
    #endregion

    #region CCs
    public class npc_sp_par_getset_conccdetail_Result
    {
        public int stk_id { get; set; }
        public string contract_group_desc { get; set; }
        public string area_cd { get; set; }
        public int group_id { get; set; }
        public int job_code { get; set; }
        public int contract_id { get; set; }
        public int participant_stk_role_id { get; set; }
        public string participant_nm { get; set; }
        public string payee_nm { get; set; }
        public string cc_name { get; set; }
        public int cc_stk_role_id { get; set; }
        public int addr_id { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int payee_id { get; set; }
        public string addr_line1 { get; set; }
        public string addr_line2 { get; set; }
        public string addr_line3 { get; set; }
        public int? cc_contact_stk_role_id { get; set; }
        public string contact_name { get; set; }
        public int? cc_contact_mail_addr_id { get; set; }
        public string Caddr_line1 { get; set; }
        public string Caddr_line2 { get; set; }
        public string Caddr_line3 { get; set; }
        public string oblig_nbr { get; set; }
        public string cc_delivery_method_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string email_Addr { get; set; }
    }

    public class npc_sp_par_updset_conccdetail_Result
    { }
    #endregion

    #region Setup Contract Group Product
    public class npc_sp_par_updset_congrpproddetail_Result
    {
    }
    public class npc_sp_par_getset_congrpproddetail_Result
    {
        public string contract_group_desc { get; set; }
        public int group_id { get; set; }
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string No_column_name1 { get; set; }
        public string exp_dt { get; set; }
        public decimal alloc_pct { get; set; }
        public string multi_product_heading { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int? report_as_product_id { get; set; }
    }

    public class npc_sp_par_getset_conprdassign_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string status { get; set; }
    }

    public class npc_sp_par_updset_conprdassign_Result { }
    #endregion

    #region BCC
    public class npc_sp_par_updset_conbccdetail_Result
    {
    }

    public class npc_sp_par_getset_conbccdetail_Result
    {
        public string oblig_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public string area_cd { get; set; }
        public int group_id { get; set; }
        public int job_code { get; set; }
        public int contract_id { get; set; }
        public string participant_nm { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int bcc_stk_role_id { get; set; }
        public int participant_id { get; set; }
        public int bcc_id { get; set; }
        public int addr_id { get; set; }
        public string addr_line1 { get; set; }
        public string addr_line2 { get; set; }
        public string addr_line3 { get; set; }
        public string bcc_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    #endregion

    #region Setup Contract FSO
    public class npc_sp_par_updset_confsodetail_Result
    {
    }

    public class npc_sp_par_getset_confsodetail_Result
    {
        public string oblig_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public int area_cd { get; set; }
        public int group_id { get; set; }
        public int job_code { get; set; }
        public int contract_id { get; set; }
        public string name { get; set; }
        public string Eff_dt { get; set; }
        public string exp_dt { get; set; }
        public bool stmt_display_ind { get; set; }
        public int fso_job_category_cd { get; set; }
        public int fso_stk_role_id { get; set; }
        public int fso_id { get; set; }
        public int parent_fso_id { get; set; }
        public string fso_reports_to { get; set; }
        public int participant_stk_role_id { get; set; }
        public string participant_name { get; set; }
        public int participant_id { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    #endregion

    #region Contract Product
    public class npc_sp_par_updset_conpartdetail_Result { }

    public class npc_sp_par_getset_congrpprodlst_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
    }
    #endregion

    public class npc_sp_par_getset_conpartdetail_Result
    {
        public string name { get; set; }
        public string buyout_dt { get; set; }
        public int participant_stk_role_id { get; set; }
        public string area_cd { get; set; }
        public int group_id { get; set; }
        public int job_code { get; set; }
        public int contract_id { get; set; }
        public int part_job_category_cd { get; set; }
        public string contract_group_nbr { get; set; }
        public string oblig_nbr { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_getset_contpartflag_Result
    {
        public int cnt { get; set; }
        public string exists_flag { get; set; }
        public string only_part { get; set; }
    }
}