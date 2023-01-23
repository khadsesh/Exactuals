using System;

namespace DataAccessLayer.Participations.DBEntities
{

    #region Setup Stmt Main
    public class npc_sp_par_getset_stmtlst_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string lvl_desc { get; set; }
        public int lvl_nbr { get; set; }
        public int stmtid { get; set; }
        public int stmt_seq_nbr { get; set; }
    }
    public class npc_sp_par_getset_stmtsrch_Result
    {
        public int part_dept_cd { get; set; }
        public int group_id { get; set; }
        public int PARTCD { get; set; }
        public int contract_id { get; set; }
        public int stmt_id { get; set; }
        public string Obligation_Nbr { get; set; }
        public string contract_group_desc { get; set; }
        public string stmt_desc { get; set; }
        public string stk_name { get; set; }
    }
    public class npc_sp_par_getset_stmtitmlst_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string descr { get; set; }
        public string flag { get; set; }
        public string id1 { get; set; }
        public int? minmax_id { get; set; }
        public int? recoup_stmt_id { get; set; }
        public string recoup_item_cd { get; set; }
        public int? recoup_seq_nbr { get; set; }
        public int? version_id { get; set; }
        public int? lvl { get; set; }
        public string ind { get; set; }
    }

    public class npc_sp_par_getset_stmtproddetail_Result
    {
        public string contract_group_desc { get; set; }
        public string full_stmt_nbr { get; set; }
        public string product_title { get; set; }
        public int stmt_id { get; set; }
        public int product_id { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public decimal alloc_pct { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    public class npc_sp_par_updset_stmtproddetail_Result
    { }

    public class npc_sp_par_getset_stmtassigneddocuments_Result
    {
        public int stmt_document_cd { get; set; }
        public string document { get; set; }
    }
    public class npc_sp_par_getset_stmtunassigneddocuments_Result
    {
        public int stmt_document_cd { get; set; }
        public string document { get; set; }
    }
    public class npc_sp_par_updset_stmtdocumentsassignremove_Result
    { }

    public class npc_sp_par_getset_stmtseldetail_Result
    {
        public int stmt_id { get; set; }
        public int range_id { get; set; }
        public string prod_nbr_type { get; set; }
        public int from_product_nbr { get; set; }
        public int to_product_nbr { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    public class npc_sp_par_updset_stmtseldetail_Result
    { }

    public class npc_sp_par_getset_stmtincexcdetail_Result
    {
        public int? include_ind { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string source_cd { get; set; }
        public string product_title { get; set; }
        public int stmt_id { get; set; }
        public string version_id { get; set; }
        public string row_nbr { get; set; }
        public string column_nbr { get; set; }
        public string product_id { get; set; }
        public string exclude_desc { get; set; }
        public string period_from_dt { get; set; }
        public string period_to_date { get; set; }
        public bool video_ind { get; set; }
        public string stg_label_cd { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_desc { get; set; }
        public string coll_type_cd { get; set; }
        public string rev_type_cd { get; set; }
        public string dist_channel_id { get; set; }
        public string selection_id { get; set; }
        public string label_cd { get; set; }
        public string data_origin_cd { get; set; }
    }
    public class npc_sp_par_updset_stmtincexcdetail_Result
    { }

    public class npc_sp_par_getstmt_adjitmdetail_Result
    {
        public Boolean total_only_ind { get; set; }
        public int adjust_id { get; set; }
        public int stmt_id { get; set; }
        public string adjust_item_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string adjust_eff_day_id { get; set; }
        public string adjust_exp_day_id { get; set; }
        public string process_eff_day_id { get; set; }
        public bool temp_ind { get; set; }
        public int? adjust_reason_cd { get; set; }
        public string adjust_reason_desc { get; set; }
        public decimal? adjust_amt { get; set; }
        public decimal? adjust_units { get; set; }
        public int? product_id { get; set; }
        public string product_title { get; set; }
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string source_cd { get; set; }
        public string adjust_comment { get; set; }
        public bool? video_ind { get; set; }
        public string selection_id { get; set; }
        public string label_cd { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_desc { get; set; }
        public int? coll_type_cd { get; set; }
        public int? rev_type_cd { get; set; }
        public int? dist_channel_id { get; set; }
        public string data_origin_cd { get; set; }
    }

    public class npc_sp_par_updstmt_adjitmdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    #endregion

    #region Setup Stmt Item Hierarchy
    public class npc_sp_par_getset_stmtitmdetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string item_category_desc { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string db_location_desc { get; set; }
        public int item_category_cd { get; set; }
        public string db_location_cd { get; set; }
        public string event_cd { get; set; }
        public string event_desc { get; set; }
        public int version_id { get; set; }
        public string DCONSTANT { get; set; }
        public string NCONSTANT { get; set; }
        public string SCONSTANT { get; set; }
        public int? rpt_as_scha_column { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public int total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public string expr { get; set; }
    }

    public class npc_sp_par_updset_stmtitmdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmgrspartdetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc_1 { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public bool third_party_ind { get; set; }
        public string deemed_part_base_amt { get; set; }
        public string stmt_item_desc_2 { get; set; }
        public string grspartpre { get; set; }
        public string stmt_item_desc_3 { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }

    }
    public class npc_sp_par_updset_stmtitmgrspartdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmbondetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc_1 { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int advance_type_cd { get; set; }
        public decimal advance_amt { get; set; }
        public int participant_stk_role_id { get; set; }
        public string sname { get; set; }
        public int? days_to_pay_nbr { get; set; }
        public bool admin_fee_ind { get; set; }
        public int pymt_action_cd { get; set; }
        public int? contact_stk_role_id { get; set; }
        public string check_dt { get; set; }
        public string stmt_item_desc_2 { get; set; }
        public int? contact_nm { get; set; }
        public string expr { get; set; }
    }

    public class npc_sp_par_updset_stmtitmbondetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmhvrdetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public DateTime eff_dt { get; set; }
        public DateTime exp_dt { get; set; }
        public int HV_format_cd { get; set; }
        public bool deduct_reserves_ind { get; set; }
        public bool taxes_ind { get; set; }
        public bool duties_ind { get; set; }
        public bool advertising_ind { get; set; }
        public bool hvrevaldeval_ind { get; set; }
        public bool hvmfgpkg { get; set; }
        public bool hvmastering_ind { get; set; }
        public bool hvfreightship_ind { get; set; }
        public bool legal_ind { get; set; }
        public bool royalguild_ind { get; set; }
        public bool other_ind { get; set; }
    }

    public class npc_sp_par_getset_itmhvrlist_Result
    {
        public string def_ind { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string hv_category { get; set; }
        public string item_category { get; set; }
        public int hv_category_cd { get; set; }
    }

    public class npc_sp_par_updset_stmtitmhvrdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_updset_stmtitemassign_Result
    {
        public string child_item_cd { get; set; }
        public string item_desc { get; set; }
        public string common_cd { get; set; }
        public int parent_level_nbr { get; set; }
        public bool? GLIND { get; set; }
    }

    public class npc_sp_par_getset_stmtitmresdetail_Result
    {
        public string stmt_item_cd { get; set; }
        public int item_category_cd { get; set; }
        public string item_category_desc { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string db_location_cd { get; set; }
        public int residuals_amount_type_cd { get; set; }
        public bool residuals_paid_ind { get; set; }
        public int? r2m_group_cd { get; set; }
        public int? residuals_guild_stk_role_id { get; set; }
        public bool participant_ind { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }
    }

    public class npc_sp_par_updset_stmtitmresdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmcelldetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string column_label { get; set; }
        public string cell_item_cd { get; set; }
        public int cell_column_content_cd { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }
        public int cell_stmt_id { get; set; }
        public int? asof_month { get; set; }
        public int cell_stmt_group_id { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }
        public string cell_stmt_group_desc { get; set; }
    }

    public class npc_sp_par_updset_stmtitmcelldetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class sp_par_expression_Result
    {
        public string No_column_name1 { get; set; }
        public int No_column_name2 { get; set; }
    }
    public class npc_sp_par_getSet_stmtitmexpression_validate_Result
    {
        public string failed_item_codes { get; set; }
    }

    public class npc_sp_par_updSet_stmtitmexpression_Result
    {
    }

    public class npc_sp_par_getset_stmtitmtermdealdetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string td_share_item_cd { get; set; }
        public string db_location_cd { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }
    }

    public class npc_sp_par_updset_stmtitmtermdealdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitm_updateseldet_Result
    {
        public int stmt_id { get; set; }
        public bool No_column_name1 { get; set; }
        public string obligation_nbr { get; set; }
        public string sname { get; set; }
        public string stmt_desc { get; set; }

    }

    public class npc_sp_par_updset_stmt_copy_attr_Result
    {
        public string StatementDesc { get; set; }
        public string Item_Description { get; set; }
        public string Comments { get; set; }
        public string error_ind { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public string No_column_name4 { get; set; }

    }
    public class npc_sp_par_updset_stmt_Item_copy_Result
    {
        public string obligation_nbr { get; set; }
        public string child_item { get; set; }
        public string Validation_result { get; set; }
        public string No_column_name1 { get; set; }

        public string Statement { get; set; }
        public string Item_Description { get; set; }
        public string Comments { get; set; }
        public string error_ind { get; set; }
    }

    public class npc_sp_par_updset_stmt_Item_copy_update_Result
    {
        public string stmt_id { get; set; }
        public string obligation_nbr { get; set; }
        public string child_item { get; set; }
        public string Validation_result_Statement { get; set; }
        public string Item_Description { get; set; }
        public string Comments { get; set; }
        public bool error_ind { get; set; }
    }

    public class npc_sp_par_getset_stmtitmhvrratelst_Result
    {
        public int HV_format_cd { get; set; }
        public string common_cd { get; set; }
        public string terr_cd { get; set; }
        public string TerrBrk { get; set; }
        public string LicBrk { get; set; }
        public decimal? No_column_name1 { get; set; }
        public decimal? No_column_name2 { get; set; }
        public decimal? No_column_name3 { get; set; }
        public decimal? No_column_name4 { get; set; }
        public decimal? No_column_name5 { get; set; }
        public decimal? No_column_name6 { get; set; }
        public decimal? No_column_name7 { get; set; }
        public decimal? No_column_name8 { get; set; }
        public decimal? No_column_name9 { get; set; }
        public decimal? No_column_name10 { get; set; }
        public decimal? No_column_name11 { get; set; }
        public decimal? No_column_name12 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmhvrratedetail_Result
    {
        public string terr_cd { get; set; }
        public bool terr_break_ind { get; set; }
        public bool license_break_ind { get; set; }
        public decimal? No_column_name1 { get; set; }
        public decimal? No_column_name2 { get; set; }
        public decimal? No_column_name3 { get; set; }
        public decimal? No_column_name4 { get; set; }
        public decimal? No_column_name5 { get; set; }
        public decimal? No_column_name6 { get; set; }
        public decimal? No_column_name7 { get; set; }
        public decimal? No_column_name8 { get; set; }
        public decimal? No_column_name9 { get; set; }
        public decimal? No_column_name10 { get; set; }
        public decimal? No_column_name11 { get; set; }
        public decimal? No_column_name12 { get; set; }
    }

    public class npc_sp_par_updset_stmtitmhvrratedetail_Result
    {
    }

    public class npc_sp_par_getset_stmtitmduedetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int item_category_cd { get; set; }
        public string db_location_cd { get; set; }
        public bool adv_bonus_ind { get; set; }
        public int advance_type_cd { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
    }

    public class npc_sp_par_updset_stmtitmduedetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmcalcfeedetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string db_location_cd { get; set; }
        public int? rpt_as_scha_column_1 { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public bool wizard_ind { get; set; }
        public string rpt_as_scha_column_2 { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }

    }

    public class npc_sp_par_updset_stmtitmcalcfeedetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtfeehdr_Result
    {
        public string row_label { get; set; }
        public string item_cd { get; set; }
        public string fee_template_desc { get; set; }
        public string item_cd1 { get; set; }
        public string column_label { get; set; }
    }

    public class npc_sp_par_getset_stmtfeelst_Result
    {
        public string item_cd { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_group_cd { get; set; }
        public string short_nm { get; set; }
        public string period_begin { get; set; }
        public string period_end { get; set; }
        public double? period_begin_amt { get; set; }
        public double? period_end_amt { get; set; }
        public string fee_pct { get; set; }
        public string indicator { get; set; }
        public int stmt_fee_id { get; set; }
        public string terr_cd { get; set; }
        public int? fee_numerator { get; set; }
        public int? fee_denominator { get; set; }
        public int? fee_period_id { get; set; }
    }

    public class npc_sp_par_getset_stmtfeedetail_Result
    {
        public string fee_item_cd { get; set; }
        public string terr_cd { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_group_cd { get; set; }
        public decimal? fee_pct { get; set; }
        public int stmt_id { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public int stmt_fee_id { get; set; }
        public string terr_type_cd { get; set; }
        public string short_nm { get; set; }
        public string indicator { get; set; }
        public int fee_template_id { get; set; }
        public string item_id { get; set; }
        public string item_desc { get; set; }
        public int fee_id { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int? fee_numerator { get; set; }
        public int? fee_denominator { get; set; }
        public string period_end { get; set; }
        public decimal? period_end_amt { get; set; }
    }

    public class npc_sp_par_updset_stmtfeedetail_Result { }

    public class npc_sp_par_updset_stmtfeereplace_Result { }

    public class npc_sp_par_getcont_terrlst_Result
    {
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
    }

    public class npc_sp_par_getset_stmtdrilldownheader_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string expression { get; set; }
        public double? dollar_amt { get; set; }
    }

    public class npc_sp_par_getset_stmtdrilldowndetail_Result
    {
        public string item_type { get; set; }
        public string item_cd { get; set; }
        public double? item_value { get; set; }
        public string item_desc { get; set; }
        public int sort { get; set; }
    }

    public class npc_sp_par_getset_stmtsumtabledetail_Result
    {
        public string product_title { get; set; }
        public string product_title_1 { get; set; }
        public string item_type { get; set; }
        public string item_cd { get; set; }
        public string source_cd { get; set; }
        public string gl_code { get; set; }
        public string terr_desc { get; set; }
        public string r2m_cd { get; set; }
        public double? dollar_amt { get; set; }
        public string sel { get; set; }
        public string dist_channel_cd { get; set; }
        public string lic { get; set; }
        public string coll_type { get; set; }
        public string rev_type { get; set; }
        public string data_origin { get; set; }
        public string day_id { get; set; }
        public string r2m_desc { get; set; }
        public string product_title_2 { get; set; }
    }

    public class npc_sp_par_getset_stmtsumtableitemdetail_Result
    {
        public int day_id { get; set; }
        public string product_title { get; set; }
        public string episode_nbr { get; set; }
        public int product_id { get; set; }
        public string sysprod { get; set; }
        public int pit1800_id { get; set; }
        public string op_prod_num { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string op_market { get; set; }
        public string sap_mrkt_desc { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public string op_country { get; set; }
        public string sap_terr_desc { get; set; }
        public int? blocked_ind { get; set; }
        public string item_cd { get; set; }
        public double? dollar_amt { get; set; }
        public double? adj_dollar_amt { get; set; }
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public string gl_desc { get; set; }
        public int? source_schedule_id { get; set; }
        public int? eff_day_id { get; set; }
        public int? exp_day_id { get; set; }
        public string adj_note_txt { get; set; }
        public int? op_load_day_id { get; set; }
        public DateTime? op_adj_trx_dt { get; set; }
        public string created_by { get; set; }
        public DateTime? created_dt { get; set; }
    }

    public class npc_sp_par_getset_stmtItemIntdetail_Result
    {
        public int version_id { get; set; }
        public int stmt_id { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string item_Category_cd { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string company_stk_role_id { get; set; }
        public int? report_format_cd { get; set; }
        public bool interest_formula_mid_ind { get; set; }
        public bool days_in_year_360_ind { get; set; }
        public int? financial_index_cd { get; set; }
        public int? index_rate_freq_cd { get; set; }
        public int? index_rate_source_cd { get; set; }
        public string margin_operator1 { get; set; }
        public decimal? margin_rate1 { get; set; }
        public string margin_operator2 { get; set; }
        public decimal? margin_rate2 { get; set; }
        public string adjrate { get; set; }
        public string dircost { get; set; }
        public string No_column_name3 { get; set; }
        public string dircostadmfee { get; set; }
        public string grspart { get; set; }
        public bool include_grosspart_ind { get; set; }
        public string grspartadmfee { get; set; }
        public string producershr { get; set; }
        public string producershradj { get; set; }
        public string No_column_name4 { get; set; }
        public string overbudcostnoint { get; set; }
        public string corporate_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string common_cd { get; set; }
        public bool exclude_from_calc_ind { get; set; }
        public bool total_only_ind { get; set; }
        public string dircostadm_rate { get; set; }
        public string grosspartadm_rate { get; set; }
        public string termdealcosts { get; set; }
        public string termdealadmfee { get; set; }
        public string termdealadm_rate { get; set; }
        public bool include_dircost_ind { get; set; }
        public bool include_dircostfee_ind { get; set; }
        public bool include_grosspartfee_ind { get; set; }
        public bool include_termdeal_ind { get; set; }
        public bool include_termdealfee_ind { get; set; }
        public decimal? minimum_rate { get; set; }
        public decimal? maximum_rate { get; set; }
        public decimal? flat_rate { get; set; }
        public string No_column_name5 { get; set; }
        public string No_column_name6 { get; set; }
        public decimal? max_Rate1 { get; set; }
        public decimal? max_Rate2 { get; set; }
        public string max_operator1 { get; set; }
        public string max_operator2 { get; set; }
        public string No_column_name7 { get; set; }
        public string No_column_name8 { get; set; }
        public int? No_column_name13 { get; set; }
        public string No_column_name19 { get; set; }
        public string No_column_name20 { get; set; }
        public string No_column_name22 { get; set; }
        public string No_column_name23 { get; set; }
        public int? No_column_name24 { get; set; }
        public string No_column_name25 { get; set; }
        public string No_column_name26 { get; set; }
        public string No_column_name27 { get; set; }
        public string No_column_name29 { get; set; }
        public string No_column_name30 { get; set; }
        public string No_column_name33 { get; set; }
        public string No_column_name36 { get; set; }
        public string No_column_name37 { get; set; }
        public string No_column_name38 { get; set; }
        public string No_column_name39 { get; set; }
        public string No_column_name40 { get; set; }
        public string No_column_name49 { get; set; }
        public string No_column_name55 { get; set; }
    }

    public class npc_sp_par_updset_stmtitemintdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtitmminmaxdetail_Result
    {
        public int? minmax_id { get; set; }
        public int stmt_id { get; set; }
        public string item_cd { get; set; }
        public string minmax_desc { get; set; }
        public int? alloc_rule_cd { get; set; }
        public int min_ind { get; set; }
        public int? expression_id { get; set; }
        public string expression { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public double? minmax_flat_amt { get; set; }
    }

    public class npc_sp_par_updset_stmtitmminmaxdetail_Result { }

    public class npc_sp_par_getstmt_adjitmhistlst_Result
    {
        public int? adjust_id { get; set; }
        public int? stmt_id { get; set; }
        public string adjust_item_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string adjust_eff_day_id { get; set; }
        public string adjust_exp_day_id { get; set; }
        public string process_eff_day_id { get; set; }
        public int? product_id { get; set; }
        public string product_title { get; set; }
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string source_cd { get; set; }
        public string temp_ind { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string video_ind { get; set; }
        public string adjust_comment { get; set; }
        public string D_S_ind { get; set; }
        public string adj_reason { get; set; }
        public string revenue_type { get; set; }
        public string collection_type { get; set; }
        public string license_source { get; set; }
        public string dist_channel { get; set; }
        public string HRP_ind { get; set; }
    }

    public class npc_sp_par_getstmt_adjitmmasslst_Result
    {
        public int? stmt_id { get; set; }
        public string item_cd { get; set; }
        public string full_stmt_nbr { get; set; }
        public string stmt_category_desc { get; set; }
        public string part_desc { get; set; }
        public int? stmt_category_cd { get; set; }
        public string adjust_ind { get; set; }
    }

    public class npc_sp_par_updstmt_adjitmmasslst_Result
    {
    }

    public class npc_sp_par_updstmt_adjitmhistmakeperm_Result
    {
    }

    public class npc_sp_com_getmkt_itemeventlist_Result
    {
        public string event_cd { get; set; }
        public string event_desc { get; set; }
        public int TypeCd { get; set; }
        public string TypeDesc { get; set; }
        public int FreqCd { get; set; }
        public string FreqDesc { get; set; }
        public int EVENT_ID { get; set; }
    }

    public class npc_sp_par_getset_stmtitmeventdetail_Result
    {
        public string event_cd { get; set; }
        public string event_desc { get; set; }
        public int event_type_cd { get; set; }
        public int event_freq_cd { get; set; }
        public bool input_req_ind { get; set; }
        public string expression_desc { get; set; }
        public int? every_nbr { get; set; }

    }

    public class npc_sp_par_updset_stmtitmeventdetail_Result { }

    public class npc_sp_par_getset_stmtitmallocdetail_Result
    {
        public string minmax_desc { get; set; }
        public int? product_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string terr_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public double? fee_pct { get; set; }
        public double? alloc_amt { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_stmtitmallocdetail_Result { }

    public class npc_sp_par_getset_stmtitmadvdetail_Result
    {
        public string event_cd { get; set; }
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string stmt_item_desc_1 { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int advance_type_cd { get; set; }
        public decimal advance_amt { get; set; }
        public int participant_stk_role_id { get; set; }
        public string sname { get; set; }
        public string part_share_item_cd { get; set; }
        public int days_to_pay_nbr { get; set; }
        public bool admin_fee_ind { get; set; }
        public bool recoup_interest_ind { get; set; }
        public int? pymt_action_cd { get; set; }
        public decimal? static_rate { get; set; }
        public int? financial_index_cd { get; set; }
        public int? index_rate_source_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string day_id { get; set; }
        public string margin_operator1 { get; set; }
        public decimal? margin_rate1 { get; set; }
        public string margin_operator2 { get; set; }
        public decimal? margin_rate2 { get; set; }
        public string report_text { get; set; }
        public int? days_in_year_nbr { get; set; }
        public int? contact_stk_role_id { get; set; }
        public int days_before_penalty { get; set; }
        public string check_dt { get; set; }
        public string stmt_item_desc_2 { get; set; }
        public string contact_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_par_updset_stmtitmadvdetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getstmt_itmdellst_Result
    {
        public string full_stmt_nbr { get; set; }
        public string stmt_desc { get; set; }
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string destination { get; set; }
    }

    public class npc_sp_par_getset_stmtitmtotaldetail_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public int item_category_cd { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public bool? exclude_from_calc_ind { get; set; }
        public int total_only_ind { get; set; }
        public bool? wizard_ind { get; set; }
        public int? rpt_as_scha_column { get; set; }
        public int version_id { get; set; }
        public string row_operation_cd { get; set; }
        public int row_nbr { get; set; }
        public int from_Seq_nbr { get; set; }
        public string from_row_label { get; set; }
        public int to_seq_nbr { get; set; }
        public string to_row_label { get; set; }
    }

    public class npc_sp_par_getset_stmtitmtotalformatlst_Result
    {
        public int stmt_id { get; set; }
        public int row_nbr { get; set; }
        public string stmt_section { get; set; }
        public string row_label { get; set; }
        public int row_seq_nbr { get; set; }

    }
    public class npc_sp_par_updset_stmtitmtotaldetail_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_updset_stmtitmrecoupassign_Result { }

    public class npc_sp_par_getset_stmtitmrecoupdetail_Result
    {
        public string item_desc { get; set; }
        public string oblig_nbr { get; set; }
        public string recoup_desc { get; set; }
        public decimal? recoup_pct { get; set; }
        public int? stmt_id { get; set; }
        public string stmt_item_cd { get; set; }
        public int? recoup_stmt_id { get; set; }
        public string recoup_item_cd { get; set; }
    }

    public class npc_sp_par_updset_stmtitmrecoupdetail_Result
    { }

    public class npc_sp_par_getset_itmhvrdetail_Result
    {
        public string contract_item_cd { get; set; }
        public string gl_item_cd { get; set; }
        public int? hv_category_cd { get; set; }
    }

    public class npc_sp_par_updset_itmhvrdetail_Result { }
    #endregion

    #region Setup Stmt Format
    public class npc_sp_par_getset_stmtformatlst_Result
    {
        public string descr { get; set; }
        public string col3 { get; set; }
        public string col1 { get; set; }
        public string col2 { get; set; }
        public string col4 { get; set; }
        public string row_nbr { get; set; }
    }

    public class npc_sp_par_getset_stmtrowdetail_Result
    {
        public string stmt_id { get; set; }
        public string row_nbr { get; set; }
        public string row_seq_nbr { get; set; }
        public string row_label { get; set; }
        public string stmt_section_cd { get; set; }
        public string stmt_section_desc { get; set; }
        public string print_ind { get; set; }
        public string insert_item_cd { get; set; }
        public string insert_item_content_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public bool page_break_ind { get; set; }
        public bool carry_forward_ind { get; set; }
        public bool start_recalc_ind { get; set; }
    }
    public class npc_sp_par_updset_stmtrowdetail_Result { }

    public class npc_sp_par_getset_stmtcoldetail_Result
    {
        public string stmt_id { get; set; }
        public string column_nbr { get; set; }
        public string column_seq_nbr { get; set; }
        public string column_label { get; set; }
        public string column_content_cd { get; set; }
        public string column_content_desc { get; set; }
        public string datatype_cd { get; set; }
        public string datatype_desc { get; set; }
        public bool print_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    public class npc_sp_par_updset_stmtcoldetail_Result { }

    public class npc_sp_par_getset_stmtcellformatdetail_Result
    {
        public string stmt_id { get; set; }
        public string row_nbr { get; set; }
        public string column_nbr { get; set; }
        public string font_cd { get; set; }
        public string font_style_cd { get; set; }
        public string font_color_cd { get; set; }
        public string horizontal_alignment_cd { get; set; }
        public string vertical_alignment_cd { get; set; }
        public string wrap_text_ind { get; set; }
        public string underline_type_cd { get; set; }
        public string font_size_cd { get; set; }
        public string mask_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    public class npc_sp_par_updset_stmtcellformatdetail_Result { }

    public class npc_sp_par_getset_stmtassignitmlst_Result
    {
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
    }
    public class npc_sp_par_updset_stmtassignitmlst_Result { }

    public class npc_sp_par_getset_stmtprevhdr_Result
    {
        public string oblig_nbr { get; set; }
        public string company_nm { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_type { get; set; }
        public int? division_cd { get; set; }
        public int? behalf_cd { get; set; }
        public int? crcy_cd { get; set; }
        public int? corporate_ind { get; set; }
        public string participant_desc { get; set; }
        public string flag { get; set; }
        public int contract_id { get; set; }
        public int group_id { get; set; }
        public int stmt_id { get; set; }
        public string stmt_type_cd { get; set; }
        public string init_release_dt { get; set; }
        public string curr_desc { get; set; }
        public string div_desc { get; set; }
        public string behalf_desc { get; set; }
        public string stmt_type { get; set; }
        public string property_title_override { get; set; }
        public string periodfrom { get; set; }
        public string periodto { get; set; }
        public string stmt_desc { get; set; }
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_getset_stmtformatprev_Result
    {
        public string format_desc { get; set; }
        public string underline_val { get; set; }
        public string font_val { get; set; }
        public string font_style_val { get; set; }
        public string font_size_val { get; set; }
        public string font_color_val { get; set; }
        public string vertical_align_val { get; set; }
        public string horizontal_align_val { get; set; }
        public int row_nbr { get; set; }
        public string row_label { get; set; }
        public int column_nbr { get; set; }
        public string column_label { get; set; }
        public string No_column_name1 { get; set; }
        public string stmt_item_cd { get; set; }
        public string common_cd { get; set; }
        public string cell_format { get; set; }
        public string row_format { get; set; }
        public string column_format { get; set; }
        public int row_wrap { get; set; }
        public int column_wrap { get; set; }
        public int print_ind { get; set; }
    }

    public class npc_sp_par_getset_stmtcolexcludelst_Result
    {
        public string exclude_id { get; set; }
        public string version_id { get; set; }
        public string exclude_desc { get; set; }
        public string Perspective { get; set; }
        public string Market_source { get; set; }
        public string terr_cd { get; set; }
        public string Financial_source { get; set; }
        public string Product { get; set; }
        public string label_desc { get; set; }
        public string data_origin_desc { get; set; }
        public int? common_Cd_1 { get; set; }
        public int? common_cd_2 { get; set; }
        public string dist_channel_Desc { get; set; }
    }

    public class npc_sp_par_updset_stmtcellformatreseq_Result { }

    public class npc_sp_par_getset_stmtitmreftlst_Result
    {
        public string row_label { get; set; }
        public int row_nbr { get; set; }
        public int column_nbr { get; set; }
        public int stmt_ind { get; set; }
        public int ref_ind { get; set; }
        public string column_label { get; set; }
        public string item_cd { get; set; }
    }

    public class npc_sp_par_updset_stmtitmreflst_Result { }

    public class npc_sp_par_getset_refstmt_Result
    {
        public int ref_stmt_id { get; set; }
        public string oblig { get; set; }
    }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public class npc_sp_par_getset_schA_tree_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string desc1 { get; set; }
        public string No_column_name1 { get; set; }
        public string id1 { get; set; }
        public int lvl { get; set; }
        public int column_seq_nbr { get; set; }
    }

    public class npc_sp_par_getset_schacoldetail_Result
    {
        public int column_id { get; set; }
        public int column_type_cd { get; set; }
        public string column_heading_1 { get; set; }
        public string column_heading_2 { get; set; }
        public string column_heading_3 { get; set; }
        public string column_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_schacoldetail_Result
    { }

    public class npc_sp_par_getset_schAlst_Result
    {
        public int column_seq_nbr { get; set; }
        public string COLUMN_ID { get; set; }
        public string COLUMN_HEADING_3 { get; set; }
        public string column_Cd { get; set; }
    }

    public class npc_sp_par_updset_schareseq_Result
    { }

    public class npc_sp_par_getset_scha_rptlvl_Result
    {
        public int row_id { get; set; }
        public int row_seq_nbr { get; set; }
        public string lvl1_r2m_group_desc { get; set; }
        public string lvl2_terr_nm { get; set; }
        public string lvl2_r2m_group_desc { get; set; }
        public string lvl3_terr_nm { get; set; }
        public string lvl3_r2m_group_desc { get; set; }
        public string det_lvl { get; set; }
    }

    public class npc_sp_par_getset_scha_rowdetail_Result
    {
        public int row_id { get; set; }
        public string lvl1_r2m_group_cd { get; set; }
        public string lvl2_r2m_group_cd { get; set; }
        public string lvl3_r2m_group_cd { get; set; }
        public string lvl1_terr_cd { get; set; }
        public string lvl2_terr_cd { get; set; }
        public bool terr_detail_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_scharowdetail_Result
    {
    }
    #endregion

    #region Setup Adjustment Report Document Selection
    public class npc_sp_par_getset_stmtassigneddocuments_ovridind_Result
    {
        public string overridden_ind { get; set; }
    }

    public class npc_sp_par_updset_stmtdocumentperiod_Result
    {
    }
    #endregion

    #region Setup Stmt 3rd Party Participations
    public class npc_sp_par_Getstmt_3rdpartlst_Result
    {
        public bool Exclude_ind { get; set; }
        public int process_stmt_id { get; set; }
        public string part_name { get; set; }
        public string obligation_nmbr { get; set; }
        public bool Deemed_ind { get; set; }
        public int? Deemed_stmt_id { get; set; }
        public string Deemed_Participant_name { get; set; }
        public string Deemed_item_cd { get; set; }
        public decimal? Prebreak_pct { get; set; }
        public decimal? Postbreak_pct { get; set; }
        public decimal? No_column_name9 { get; set; }
        public int? deemed_initial_comp { get; set; }
        public int? Part_shr_stmt_id { get; set; }
        public string Part_Shr_Participant_name { get; set; }
        public string part_shr_item_cd { get; set; }
        public decimal? Part_Shr_pct { get; set; }
        public int? stmt_episodes_cnt { get; set; }
        public int? ThirdParty_episodes_cnt { get; set; }
        public string  stmt_episodes_item_cd { get; set; }
        public string ThirdParty_episodes_item_cd { get; set; }
        public int contract_id { get; set; }
    }

    public class npc_sp_par_Getstmt_3rdpartDetail_Result
    {
        public int Stmt_id { get; set; }
        public int ThirdParty_contract_id { get; set; }
        public int Thirdparty_stmt_id { get; set; }
        public bool Exclude_ind { get; set; }
        public bool Bonus_only_ind { get; set; }
        public bool Deemed_ind { get; set; }
        public decimal? Deemed_prebreak_pct { get; set; }
        public decimal? Deemed_postbreak_pct { get; set; }
        public int? Deemed_stmt_id { get; set; }
        public string Deemed_item_cd { get; set; }
        public int Part_shr_stmt_id { get; set; }
        public string part_shr_item_cd { get; set; }
        public decimal? Part_Shr_pct { get; set; }
        public int? stmt_episodes_cnt { get; set; }
        public int? ThirdParty_episodes_cnt { get; set; }
        public string stmt_episodes_item_cd { get; set; }
        public string ThirdParty_episodes_item_cd { get; set; }
        public decimal? deemed_initial_comp { get; set; }
    }

    public class npc_sp_par_Updstmt_3rdpartDetail_Result
    { }
    #endregion
}