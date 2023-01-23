using System;

namespace DataAccessLayer.Participations.DBEntities
{
    #region Assign Templates
    public class npc_sp_par_getwiz_detail_Result
    {
        public Nullable<int> gross_template_id { get; set; }
        public Nullable<int> fee_template_id { get; set; }
        public Nullable<int> net_template_id { get; set; }
        public int? wizard_id { get; set; }
        public string stmt_desc { get; set; }
        public Nullable<int> brk_gross_template_id { get; set; }
        public Nullable<int> brk_net_fixed_template_id { get; set; }
        public Nullable<int> brk_net_rolling_template_id { get; set; }
    }

    public class npc_sp_par_updwiz_detail_Result
    {
        public Nullable<int> wizard_id { get; set; }
    }

    public class npc_sp_par_updwiz_clone_finalized_Result
    {
        public int? clone_wiz_id { get; set; }
    }

    #endregion

    #region Gross Stmt Terms
    public class npc_sp_par_getwiz_grsdetail_Result : npc_sp_par_getwiz_netdetail_Result { }

    public class npc_sp_par_updwiz_grsdetail_Result { }

    public class npc_sp_par_getwiz_grslst_Result : npc_sp_par_getwiz_netlst_Result
    {
        public int gross_id { get; set; }
    }
    #endregion

    #region Net Stmt Terms
    public class npc_sp_par_getwiz_netdetail_Result
    {
        public string stmt_item_desc { get; set; }
        public bool item_exclude_ind { get; set; }
        public Nullable<decimal> minmax_flat_amt { get; set; }
        public Nullable<decimal> minmax_pct { get; set; }
        public string minmax_item_cd { get; set; }
        public Nullable<decimal> minmax_rate { get; set; }
        public int stmt_id { get; set; }
    }

    public class npc_sp_par_getwiz_header_Result
    {
        public Nullable<int> Brk_Net_fixed_template_id { get; set; }
        public Nullable<int> Brk_Net_rolling_template_id { get; set; }
        public string net_fixed { get; set; }
        public string net_rolling { get; set; }
    }

    public class npc_sp_par_getwiz_netlst_Result
    {
        public int net_id { get; set; }
        public int stmt_id { get; set; }
        public int version_id { get; set; }
        public string stmt_item_desc { get; set; }
        public bool item_exclude_ind { get; set; }
        public Nullable<decimal> minmax_flat_amt { get; set; }
        public Nullable<decimal> minmax_pct { get; set; }
        public string minmax_item_cd { get; set; }
        public Nullable<decimal> minmax_rate { get; set; }
    }

    public class npc_sp_par_updwiz_netdetail_Result { }
    #endregion

    #region Royalty Rate Override
    public class npc_sp_par_getwiz_royalty_override_Result
    {
        public Nullable<int> hv_format_cd { get; set; }
        public bool deduct_reserves_ind { get; set; }
        public Nullable<decimal> sell_thru { get; set; }
        public Nullable<decimal> rental { get; set; }
        public string first_time_load { get; set; }
    }

    public class npc_sp_par_getwiz_assignitm_hvcateg_Result
    {
        public string contract_item_cd { get; set; }
        public string gl_item_cd { get; set; }
        public Nullable<int> hv_category_cd { get; set; }
    }

    public class npc_sp_par_getwiz_hvr_override_Result
    {
        public bool? def_ind { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string hv_category { get; set; }
        public string item_category { get; set; }
        public Nullable<int> hv_category_cd { get; set; }
    }

    public class npc_sp_par_updwiz_assignitm_hvcateg_Result
    { }

    public class npc_sp_par_updwiz_royalty_override_Result
    { }
    #endregion

    #region Contract Stmt
    public class npc_sp_par_getwiz_breakevenlst_Result
    {
        public int grp_breakeven_id { get; set; }
        public string stmt_nbr { get; set; }
        public Nullable<int> seq_nbr { get; set; }
        public string action { get; set; }
        public decimal? distfee_pct { get; set; }
        public decimal? hv_royalty_rental_pct { get; set; }
        public decimal? hv_royalty_sellthru_pct { get; set; }
        public bool? prorate { get; set; }
        public string fixed_rolling_ind { get; set; }
        public string stmt_desc { get; set; }
        public string trigger_event { get; set; }
    }

    public class npc_sp_par_getwiz_breakevendetail_Result
    {
        public Nullable<int> distfee_action_cd { get; set; }
        public Nullable<decimal> distfee_pct { get; set; }
        public Nullable<decimal> hv_royalty_sellthru_pct { get; set; }
        public Nullable<decimal> hv_royalty_rental_pct { get; set; }
        public string stmt_desc { get; set; }
        public Nullable<bool> prorate_expenses_ind { get; set; }
        public string gross_net_ind { get; set; }
        public string break_type_cd { get; set; }
        public string disable_fixed { get; set; }
    }

    public class npc_sp_par_updwiz_brkevndetail_Result { }
    #endregion

    #region Participant Share
    public class PartShareCommon
    {
        public decimal? from_grs_proceeds_amt { get; set; }
        public string from_action_cd { get; set; }
        public decimal? from_plus_amt { get; set; }
        public decimal? to_grs_proceeds_amt { get; set; }
        public string to_action_cd { get; set; }
        public decimal? to_plus_amt { get; set; }
        public string label_line1 { get; set; }
        public string item_cd { get; set; }
        public int? breakeven_Stmt_id { get; set; }
    }

    public class npc_sp_par_getwiz_breaksharelst_Result : PartShareCommon
    {
        public int part_shr_id { get; set; }
        public int? wizard_id { get; set; }
        public decimal? participant_shr_pct { get; set; }
        public string stmt_desc { get; set; }
        public string stmt_desc1 { get; set; }
        public string line_nbr { get; set; }
        public decimal? No_Column_Name1 { get; set; }
        public decimal? No_Column_Name2 { get; set; }
        public decimal? No_Column_Name3 { get; set; }
    }

    public class npc_sp_par_getwiz_breaksharedetail_Result : PartShareCommon
    {
        public decimal? No_Column_Name1 { get; set; }
        public int? from_breakeven_stmt_id { get; set; }
        public int? to_breakeven_stmt_id { get; set; }
        public string label_line2 { get; set; }
        public string label_line3 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public decimal? No_Column_Name2 { get; set; }
        public decimal? paid_every_amt { get; set; }
        public decimal? over_amt { get; set; }
        public string stmt_item_desc { get; set; }
    }

    public class npc_sp_par_getwiz_presentation_template_Result
    {
        public string stmt_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_updwiz_breaksharedetail_Result { }
    #endregion

    #region Bonus
    public class npc_sp_par_getwiz_breakbonuslst_Result
    {
        public int bonus_id { get; set; }
        public Nullable<decimal> bonus_amt { get; set; }
        public string payment_type { get; set; }
        public string common_cd_1 { get; set; }
        public string previously_paid { get; set; }
        public string check_dt { get; set; }
        public string common_cd_2 { get; set; }
        public Nullable<decimal> gross_proceeds_amt { get; set; }
        public int? event_cd { get; set; }
        public string stmt_desc { get; set; }
        public string charge_net_participants { get; set; }
        public Nullable<int> nbr_of_maildays { get; set; }
        public Nullable<int> line_nbr { get; set; }
        public string bonus_label1 { get; set; }
    }

    public class npc_sp_par_getwiz_breakbonusdetail_Result
    {
        public Nullable<decimal> bonus_amt { get; set; }
        public Nullable<int> bonus_item_cd { get; set; }
        public Nullable<decimal> gross_proceeds_amt { get; set; }
        public int? event_cd { get; set; }
        public string bonus_label1 { get; set; }
        public string bonus_label2 { get; set; }
        public string bonus_label3 { get; set; }
        public Nullable<int> participant_stk_role_id { get; set; }
        public Nullable<int> brkeven_stmt_id { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public Nullable<bool> payment_type_ind { get; set; }
        public Nullable<int> advance_type_cd { get; set; }
        public Nullable<bool> charge_net_part_ind { get; set; }
        public Nullable<bool> paid_ind { get; set; }
        public Nullable<int> nbr_of_maildays { get; set; }
        public string check_dt { get; set; }

    }

    public class npc_sp_par_updwiz_breakbonusdetail_Result
    {
    }
    #endregion

    #region Finalize
    public class npc_sp_par_getwiz_stmtdeletion_lst_Result
    {
        public bool checked_ind { get; set; }
        public string statement { get; set; }
        public string net_gross_ind { get; set; }
        public string participant_nm { get; set; }
        public string oblig_ind { get; set; }
        public int stmt_id { get; set; }
    }

    public class npc_sp_par_getwiz_generate_Result { }

    public class npc_sp_par_getwiz_begenerate_Result { }
    #endregion

    #region TV Assign Templates
    public class npc_sp_par_getwiz_TV_detail_Result
    {
        public string tv_Option_cd { get; set; }
        public int tv_Series_template_id { get; set; }
        public string stmt_desc { get; set; }
        public Nullable<int> nbr_of_summary_stmts { get; set; }
        public Nullable<int> tv_summary_template_id { get; set; }
        public Nullable<int> nbr_of_season_stmts { get; set; }
        public Nullable<int> tv_Season_template_id { get; set; }
        public int fee_template_id { get; set; }
        public int? wizard_id { get; set; }
    }

    public class npc_sp_par_updwiz_TV_clone_finalized_Result
    {
        public int No_Column_Name1 { get; set; }
    }

    public class npc_sp_par_updwiz_TV_detail_Result
    {
        public Nullable<int> wizard_id { get; set; }
    }
    #endregion

    #region TV Common Proc
    public class npc_sp_par_getwiz_TV_stmts_Result
    {
        public int wizard_tv_stmt_id { get; set; }
        public int stmt_id { get; set; }
        public string stmt_type_cd { get; set; }
        public int? like_stmt_id { get; set; }
        public int? same_as_stmt_id { get; set; }
        public int? roll_up_stmt_id { get; set; }
        public int? prev_rollup_stmt_id { get; set; }
        public decimal? hv_royalty_sellthru_pct { get; set; }
        public decimal? hv_royalty_rental_pct { get; set; }
        public int? actual_stmt_id { get; set; }
        public int? wizard_stmt_products_id { get; set; }
        public int? product_id { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int? major_sort { get; set; }
        public int obligation_nbr { get; set; }
        public string stmt_desc { get; set; }
        public string same_as { get; set; }
        public string roll_up { get; set; }
        public string product_title { get; set; }
    }
    #endregion

    #region TV Define Stmt 
    public class npc_sp_par_getwiz_TV_stmt_terms_Result : npc_sp_par_getwiz_netlst_Result
    {
        public int wizard_tv_terms_id { get; set; }
        public decimal? No_Column_Name1 { get; set; }
    }

    public class npc_sp_par_getwiz_TV_stmt_terms_detail_Result : npc_sp_par_getwiz_netdetail_Result
    {
        public string stmt_desc { get; set; }
        public Nullable<decimal> No_column_name1 { get; set; }
    }

    public class npc_sp_par_updwiz_TV_stmt_terms_detail_Result { }
    #endregion

    #region TV Royalty Rate Override
    public class npc_sp_par_getwiz_TV_royalty_override_Result : npc_sp_par_getwiz_royalty_override_Result
    { }

    public class npc_sp_par_getwiz_TV_hvr_override_Result : npc_sp_par_getwiz_hvr_override_Result
    { }

    public class npc_sp_par_getwiz_TV_assignitm_hvcateg_Result : npc_sp_par_getwiz_assignitm_hvcateg_Result
    { }

    public class npc_sp_par_getwiz_TV_template_stmtid_Result
    {
        public int template_stmt_id { get; set; }
    }

    public class npc_sp_par_updwiz_TV_assignitm_hvcateg_Result { }

    public class npc_sp_par_updwiz_TV_royalty_override_Result { }
    #endregion

    #region TV Participant Share
    public class npc_sp_par_getwiz_tv_breaksharelst_Result : npc_sp_par_getwiz_breaksharelst_Result
    { }

    public class npc_sp_par_getwiz_TV_breaksharedetail_Result : npc_sp_par_getwiz_breaksharedetail_Result
    {
        public int wizard_tv_stmt_id { get; set; }
    }

    public class npc_sp_par_updwiz_tv_breaksharedetail_Result { }
    #endregion

    #region TV Bonus
    public class npc_sp_par_getwiz_tv_breakbonuslst_Result : npc_sp_par_getwiz_breakbonuslst_Result
    {
        public bool? No_Column_Name1 { get; set; }
        public string bonus_date_opr { get; set; }
        public string common_cd_3 { get; set; }
        public string Bonus_date_constant { get; set; }
        public int? Plus_nbr_of_years { get; set; }
        public int? Plus_nbr_of_months { get; set; }
        public int? Plus_nbr_of_days { get; set; }
        public int? Every_nbr_of_years { get; set; }
        public int? Every_nbr_of_months { get; set; }
        public int? Every_nbr_of_days { get; set; }
    }

    public class npc_sp_par_getwiz_TV_breakbonusdetail_Result : npc_sp_par_getwiz_breakbonusdetail_Result
    {
        public int wizard_tv_stmt_id { get; set; }
        public bool? No_Column_Name1 { get; set; }
        public int bonus_date_item_cd { get; set; }
        public string bonus_date_constant { get; set; }
        public int? plus_nbr_of_years { get; set; }
        public int? plus_nbr_of_months { get; set; }
        public int? plus_nbr_of_days { get; set; }
        public int? every_nbr_of_years { get; set; }
        public int? every_nbr_of_months { get; set; }
        public int? every_nbr_of_days { get; set; }
        public string Bonus_date_Opr { get; set; }
        public decimal? max_bonus_amt { get; set; }
    }

    public class npc_sp_par_updwiz_TV_breakbonusdetail_Result { }
    #endregion

    #region TV Finalize
    public class npc_sp_par_getwiz_TV_stmtdeletion_lst_Result : npc_sp_par_getwiz_stmtdeletion_lst_Result { }

    public class npc_sp_par_getwiz_tv_generate_Result { }
    #endregion

    #region TV Assign Product
    public class npc_sp_par_getwiz_TV_stmt_prodlst_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_updwiz_TV_stmt_prodlst_Result { }
    #endregion


    #region TV Wizard Contract Statement
    public class npc_sp_par_getwiz_TV_stmts_lst_Result
    {
        public int wizard_tv_stmt_id { get; set; }
        public int stmt_id { get; set; }
        public string stmt_type_cd { get; set; }
        public string like_stmt_id { get; set; }
        public string same_as_stmt_id { get; set; }
        public int roll_up_stmt_id { get; set; }
        public int prev_roll_up_stmt_id { get; set; }
        public decimal? hv_royalty_sellthru_pct { get; set; }
        public decimal? hv_royalty_rental_pct { get; set; }
        public int actual_stmt_id { get; set; }
        public int wizard_stmt_products_id { get; set; }
        public int product_id { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int major_sort { get; set; }
        public string obligation_nbr { get; set; }
        public string stmt_desc { get; set; }
        public string same_as { get; set; }
        public int? roll_up { get; set; }
        public string product_title { get; set; }
        public Nullable<decimal> alloc_pct { get; set; }
        public Nullable<decimal> stmt_pct { get; set; }
        public Nullable<decimal> actual_pct { get; set; }
        public string like_stmt { get; set; }
        public string fee_template { get; set; }
        public int wizard_interest_item_id { get; set; }
    }

    public class npc_sp_par_getwiz_TV_stmt_detail_Result
    {
        public string stmt_desc { get; set; }
        public int roll_up_stmt_id { get; set; }
        public string same_as_stmt_id { get; set; }
        public string like_stmt_id { get; set; }
        public int stmt_id { get; set; }
        public int fee_template_id { get; set; }
    }

    public class npc_sp_par_updwiz_TV_stmt_detail_Result { }
    #endregion

    #region TV Update Percent

    public class npc_sp_par_getwiz_TV_stmtprodpct_Result
    {
        public int wizard_stmt_products_id { get; set; }
        public int stmt_template { get; set; }
        public int product_id { get; set; }
        public string product_title { get; set; }
        public decimal? alloc_pct { get; set; }
        public Nullable<decimal> stmt_pct { get; set; }
        public Nullable<decimal> actual_pct { get; set; }
        public string alloc_pct_item_cd { get; set; }
    }


    public class npc_sp_par_updwiz_TV_stmtprodpct_Result
    { }

    #endregion

    #region TV Update Interest
    public class npc_sp_par_getwiz_TV_stmt_interest_Result
    {
        public int? version_id { get; set; }
        public int? stmt_id { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public int? item_Category_cd { get; set; }
        public string No_Column_Name1 { get; set; }
        public string No_Column_Name2 { get; set; }
        public int? company_stk_role_id { get; set; }
        public int? report_format_cd { get; set; }
        public int? interest_formula_mid_ind { get; set; }
        public int? days_in_year_360_ind { get; set; }
        public int? financial_index_cd { get; set; }
        public int? index_rate_freq_cd { get; set; }
        public int? index_rate_source_cd { get; set; }
        public decimal? flat_rate { get; set; }
        public string margin_operator1 { get; set; }
        public decimal? margin_rate1 { get; set; }
        public string margin_operator2 { get; set; }
        public decimal? margin_rate2 { get; set; }
        public decimal? minimum_rate { get; set; }
        public decimal? maximum_rate { get; set; }
        public decimal? max_Rate1 { get; set; }
        public decimal? max_Rate2 { get; set; }
        public string max_operator1 { get; set; }
        public string max_operator2 { get; set; }
        public string adjrate { get; set; }
        public string dircost { get; set; }
        public string No_Column_Name3 { get; set; }
        public string dircostadmfee { get; set; }
        public string grspart { get; set; }
        public bool include_grosspart_ind { get; set; }
        public string grspartadmfee { get; set; }
        public string producershr { get; set; }
        public string producershradj { get; set; }
        public string No_Column_Name4 { get; set; }
        public string overbudcostnoint { get; set; }
        public string corporate_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string common_cd { get; set; }
        public bool exclude_ind { get; set; }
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
        public bool No_Column_Name5 { get; set; }
        public string No_Column_Name6 { get; set; }
        public bool No_Column_Name7 { get; set; }
    }

    public class npc_sp_par_updwiz_TV_stmt_interest_item_Result { }
    #endregion
}