namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_updstmt_adjitmreport_Result
    {
    }

    public class npc_sp_par_getstmt_viewhierlst_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string row_desc { get; set; }
        public string flag { get; set; }
        public int? date_type { get; set; }
        public string node_data { get; set; }
        public int? No_column_name1 { get; set; }
        public int lvl { get; set; }
        public int? contract_id { get; set; }
        public string No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public int? day_id { get; set; }
        public string No_column_name4 { get; set; }
        public int? new_file_format { get; set; }
    }

    public class npc_sp_par_HVARDetailReport_Result
    {
        public int? product_id { get; set; }
        public int? contract_id { get; set; }
        public int? day_id { get; set; }
        public int? stmt_id { get; set; }
        public string Name { get; set; }
    }

    public class npc_sp_par_getstmt_adjHVreport_Result
    {
        public string photoplay { get; set; }
        public string run_dt { get; set; }
        public string contract { get; set; }
        public string statement { get; set; }
        public string company_nm { get; set; }
        public string stmt_item { get; set; }
        public string detail_item { get; set; }
        public string current_ind { get; set; }
        public string period_from { get; set; }
        public string period_to { get; set; }
        public string product_title { get; set; }
        public string adj_comments { get; set; }
        public string selection_id { get; set; }
        public string short_nm { get; set; }
        public string gl_cd { get; set; }
        public decimal No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string perm_temp { get; set; }
        public string star { get; set; }
        public string adj_origin_cd { get; set; }
        public string system_code_desc1 { get; set; }
        public string system_code_desc2 { get; set; }
        public string data_origin_cd { get; set; }
        public string data_origin_desc { get; set; }
        public string dist_channel_desc { get; set; }
        public string common_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public int sort_order { get; set; }
        public int main_sort_order { get; set; }
        public int row_seq_nbr { get; set; }
        public string r2m_desc { get; set; }
        public string gen_comp_name { get; set; }
        public string oblig { get; set; }
    }

    public class npc_sp_par_getstmt_adjreport_Result
    {
        public string photoplay { get; set; }
        public string run_dt { get; set; }
        public string contract { get; set; }
        public string statement { get; set; }
        public string company_nm { get; set; }
        public string stmt_item { get; set; }
        public string detail_item { get; set; }
        public string current_ind { get; set; }
        public string period_from { get; set; }
        public string period_to { get; set; }
        public string product_title { get; set; }
        public string adj_comments { get; set; }
        public string sgenno { get; set; }
        public string r2m_desc { get; set; }
        public string short_nm { get; set; }
        public string source_cd { get; set; }
        public string gl_cd { get; set; }
        public decimal No_column_name1 { get; set; }
        public string perm_temp { get; set; }
        public string star { get; set; }
        public string adj_origin_cd { get; set; }
        public string common_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public int sort_order { get; set; }
        public int main_sort_order { get; set; }
        public int row_seq_nbr { get; set; }
        public string oblig { get; set; }
    }

    #region Recreate Excel
    public class npc_sp_par_updrep_build_document_worksheet_Result { }

    public class npc_sp_par_getrep_buildstmt_Result { }
    #endregion

    #region Reports 
    public class npc_sp_par_getstmt_intreport_Result
    {
        public string hdr_photoplay { get; set; }
        public string hdr_participant { get; set; }
        public string hdr_obligation_id { get; set; }
        public decimal? hdr_interest_at { get; set; }
        public int hdr_calculation { get; set; }
        public string index_period_end_dt { get; set; }
        public decimal? idx_rate { get; set; }
        public decimal? adj_rate { get; set; }
        public int nbr_of_days { get; set; }
        public string period_type { get; set; }
        public decimal? factor_amt { get; set; }
        public decimal? participations_amt { get; set; }
        public decimal? direct_cost_amt { get; set; }
        public decimal? term_deal_amt { get; set; }
        public decimal? direct_cost_supv_amt { get; set; }
        public decimal? total_prodcost_amt { get; set; }
        public decimal? period_interest_amt { get; set; }
        public decimal? cumm_interest_amt { get; set; }
        public decimal? producer_share_amt { get; set; }
        public decimal? producer_share_adj_amt { get; set; }
        public decimal? cumm_producer_share_amt { get; set; }
        public decimal? interest_recouped_amt { get; set; }
        public decimal? cumm_interest_recouped_amt { get; set; }
        public decimal? cumm_interest_unrecouped_amt { get; set; }
        public decimal? cumm_principal_recouped_amt { get; set; }
        public decimal? cumm_principal_unrecouped_amt { get; set; }
        public string company_name { get; set; }
        public int hrd_ind { get; set; }
        public int participant_ind { get; set; }
        public decimal? direct_cost_supv_fee { get; set; }
        public string No_Column_Name1 { get; set; }
        public int row_nbr { get; set; }
        public decimal? term_deal_supv_fee { get; set; }
        public decimal? term_deal_supv_amt { get; set; }
        public decimal? ftg_TermDealNoInt_amt { get; set; }
        public decimal? ftg_OverBudgetPenaltyNoInt_amt { get; set; }
        public decimal? dircostadm_rate { get; set; }
        public decimal? grosspartadm_rate { get; set; }
        public decimal? termdealadm_rate { get; set; }
        public decimal? interest_credit_amt { get; set; }
        public decimal? ftg_AdminNoInt_amt { get; set; }
        public string prodcost_from_stmt { get; set; }
        public string report_format_cd_desc { get; set; }
        public decimal? ftg_postbreak_cop_amt { get; set; }
    }

    public class npc_sp_par_stmt_view_report_Result
    {
        public int row_nbr { get; set; }
        public string No_Column_Name1 { get; set; }
        public int column_nbr { get; set; }
        public string column_label { get; set; }
        public int stmt_ind { get; set; }
        public string stmt_item_cd { get; set; }
        public string common_cd { get; set; }
        public int cell_format { get; set; }
        public int row_format { get; set; }
        public int column_Format { get; set; }
        public int row_wrap { get; set; }
        public int column_wrap { get; set; }
        public string mask_Cd { get; set; }
        public int stmt_section_cd { get; set; }
        public string ITD { get; set; }
        public string current_period_amt { get; set; }
        public int section_cd { get; set; }
        public int print_ind { get; set; }
        public string column_type { get; set; }
        public int? prior_period_amt { get; set; }
        public string No_Column_Name2 { get; set; }
        public int? cash_break_even_amt { get; set; }
    }

    public class npc_sp_par_getpa_sch1detail_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string bday_id { get; set; }
        public string eday_id { get; set; }
        public bool current_period_ind { get; set; }
        public bool work_ind { get; set; }
        public bool bysource_ind { get; set; }
        public string selection_id_str { get; set; }
        public int? filter_id { get; set; }
        public int? incl_child_prod_ind { get; set; }
        public string updnbr { get; set; }
    }

    public class npc_sp_par_getset_sch1aprev_Result
    {
        public string desc1 { get; set; }
        public int? col_2 { get; set; }
        public int? col_3 { get; set; }
        public int col3_id { get; set; }
        public int col1 { get; set; }
        public int col2_id { get; set; }
        public int col1_nbr { get; set; }
        public int indent_level { get; set; }
        public bool breakout_ind { get; set; }
        public bool? terr_ind { get; set; }
        public bool? r2m_ind { get; set; }
        public int row_ind { get; set; }
    }

    public class npc_sp_par_getset_stmtitmincexc_salescatdesc_Result
    {
        public int? sales_category_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_stg_getsum_dsparpt_Result
    {
        public int product_id { get; set; }
        public string No_Column_Name1 { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_getstmt_advintreport_Result
    {
        public string hdr_photoplay { get; set; }
        public string hdr_participant { get; set; }
        public string hdr_obligation_id { get; set; }
        public string hdr_interest_at { get; set; }
        public string hdr_calculation { get; set; }
        public int day_id { get; set; }
        public string period_end_dt { get; set; }
        public decimal? period_index_rate { get; set; }
        public decimal? period_adj_rate { get; set; }
        public decimal? nbr_of_days { get; set; }
        public string partial_full { get; set; }
        public decimal? factor { get; set; }
        public decimal? advance_amt { get; set; }
        public decimal? advance_adj_amt { get; set; }
        public decimal? total_principal_amt { get; set; }
        public decimal? period_interest_amt { get; set; }
        public decimal? cumm_interest_amt { get; set; }
        public decimal? participant_shr_amt { get; set; }
        public decimal? participant_shr_adj_amt { get; set; }
        public decimal? adjusted_participant_shr_amt { get; set; }
        public decimal? cumm_participant_shr_amt { get; set; }
        public decimal? cumm_participant_shr_adj_amt { get; set; }
        public decimal? cumm_adjusted_participant_shr_amt { get; set; }
        public decimal? interest_recouped_amt { get; set; }
        public decimal? cumm_interest_recouped_amt { get; set; }
        public decimal? cumm_interest_unrecouped_amt { get; set; }
        public decimal? principal_recouped_amt { get; set; }
        public decimal? cumm_principal_recouped_amt { get; set; }
        public decimal? cumm_principal_unrecouped_amt { get; set; }
        public string company_name { get; set; }
        public int row_nbr { get; set; }
    }

    public class npc_sp_par_getstmt_resintreport_Result
    {
        public string photoplay { get; set; }
        public string Column1 { get; set; }
        public string contract { get; set; }
        public string statement { get; set; }
        public string paid_accrued { get; set; }
        public int guild_stk_role_id { get; set; }
        public string talent_name { get; set; }
        public decimal? Column2 { get; set; }
        public decimal? Column3 { get; set; }
        public decimal? Column4 { get; set; }
        public string company_name { get; set; }
        public int? show_ind { get; set; }
        public int sort { get; set; }
    }

    public class npc_sp_par_getpa_schadetail_Result
    {
        public string photoplay { get; set; }
        public string participant { get; set; }
        public string full_stmt_nbr { get; set; }
        public string Column1 { get; set; }
    }

    public class npc_sp_par_getstmt_hvrreport_Result
    {
        public int period_id { get; set; }
        public int selection_id { get; set; }
        public string No_Column_Name1 { get; set; }
        public string No_Column_Name2 { get; set; }
        public string No_Column_Name3 { get; set; }
        public string No_Column_Name4 { get; set; }
        public string No_Column_Name5 { get; set; }
        public string No_Column_Name6 { get; set; }
        public string No_Column_Name7 { get; set; }
        public string No_Column_Name8 { get; set; }
        public string No_Column_Name9 { get; set; }
        public string No_Column_Name10 { get; set; }
        public string No_Column_Name11 { get; set; }
        public string No_Column_Name12 { get; set; }
    }

    public class npc_sp_par_getstmt_grspartreport_Result
    {
        public string photoplay { get; set; }
        public string participant { get; set; }
        public string obligation { get; set; }
        public string participant_name { get; set; }
        public string statement { get; set; }
        public string pre_postind { get; set; }
        public decimal? Column1 { get; set; }
        public decimal? Column2 { get; set; }
        public decimal? Column3 { get; set; }
        public decimal? Column4 { get; set; }
        public decimal? Column5 { get; set; }
        public decimal? Column6 { get; set; }
        public decimal? Column7 { get; set; }
        public decimal? reportable { get; set; }
        public string company_name { get; set; }
        public string rundatetime { get; set; }
        public string full_stmt_nbr { get; set; }
    }

    public class npc_sp_par_getstmt_schBreport_Result
    {
        public string photoplay { get; set; }
        public string participant { get; set; }
        public string obligation { get; set; }
        public string participant_name { get; set; }
        public string advance_bonus { get; set; }
        public string advance_type { get; set; }
        public string description { get; set; }
        public decimal? amount { get; set; }
        public string date_paid { get; set; }
        public decimal? amount_earned { get; set; }
        public string runDateTime { get; set; }
        public string company_name { get; set; }
    }

    public class npc_sp_par_updpa_getdircostrpt_Result { }

    public class npc_sp_par_getpa_hvactivity_Result
    {
        public string product_title { get; set; }
        public string market { get; set; }
        public string selection { get; set; }
        public string territory { get; set; }
        public string item { get; set; }
        public decimal? curr_mtd_amt { get; set; }
        public decimal? prior_mtd_amt { get; set; }
        public decimal? curr_itd_amt { get; set; }
        public decimal? prior_itd_amt { get; set; }
        public decimal? adjust_amt { get; set; }
    }
    #endregion

    #region Cover Letter Node
    public class npc_sp_par_updcov_CreateLetters_Result { }

    public class npc_sp_par_getcov_letterlst_Result
    {
        public string No_column_name1 { get; set; }
        public string template_name { get; set; }
        public int letter_id { get; set; }
        public int contract_id { get; set; }
        public int payee_id { get; set; }
        public int template_id { get; set; }
        public string payee_type { get; set; }
        public string comment { get; set; }
        public string delivery_number { get; set; }
        public string letter_Date { get; set; }
    }

    public class npc_sp_par_getcov_letterdetail_Result
    {
        public int letter_type { get; set; }
        public int? logo_cd { get; set; }
        public int salutation_cd { get; set; }
        public int closing_cd { get; set; }
        public int? delivery_method_cd { get; set; }
        public string delivery_number { get; set; }
        public string ddate { get; set; }
        public string delivery_comment { get; set; }
        public string system_userid { get; set; }
        public string letter_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updcov_CoverLetter_Result { }

    public class npc_sp_par_getcov_clauses_Result
    {
        public string clause_text { get; set; }
        public int seq_nbr { get; set; }
        public int letter_id { get; set; }
        public bool No_column_name1 { get; set; }
    }

    public class npc_sp_par_getcov_clausetext_Result
    {
        public string clause_Text { get; set; }
        public bool No_column_name1 { get; set; }
    }

    public class npc_sp_par_updcov_letterclauses_Result { }

    public class npc_sp_par_updcov_ClauseSeq_Result { }

    public class npc_sp_par_getcov_MergeVals_Result
    {
        public string MergeField { get; set; }
        public string MergeValue { get; set; }
        public int letter_id { get; set; }
    }

    public class npc_sp_par_updcov_MergeValues_Result { }

    public class npc_sp_par_updcov_copyletter_Result { }

    public class npc_sp_par_getcov_buildletter_Result { }
    #endregion
}
