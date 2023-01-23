using System;

namespace DataAccessLayer.Participations.DBEntities
{
    #region Setup templates territory
    public class npc_sp_par_gettemp_terrdetail_Result
    {
        public int application_id { get; set; }
        public int terr_template_id { get; set; }
        public string terr_template_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updtemp_terrdetail_Result
    {
    }

    public class npc_sp_par_updtemp_terrsaveas_Result
    {
    }
    #endregion

    #region Setup fee territory
    public class npc_sp_par_gettemp_feelst_Result
    {
        public int fee_template_id { get; set; }
        public string fee_template_desc { get; set; }
        public string No_Column_Name1 { get; set; }
        public string No_Column_Name2 { get; set; }
        public int terr_Template_id { get; set; }
        public Nullable<bool> default_fee_temp_ind { get; set; }
    }

    public class npc_sp_par_gettemp_feesaveas_Result
    {
        public int fee_template_id { get; set; }
        public string fee_template_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updtemp_feesaveas_Result { }

    public class npc_sp_par_gettemp_feedetail_Result
    {
        public string fee_template_desc { get; set; }
        public string No_Column_Name1 { get; set; }
        public string No_Column_Name2 { get; set; }
        public int terr_template_id { get; set; }
        public bool default_fee_temp_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updtemp_feedetail_Result { }

    public class npc_sp_par_gettemp_terrhierlst_Result
    {
        public string ID { get; set; }
        public string ID2 { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_nm { get; set; }
        public string terr_cd { get; set; }
        public int level_no { get; set; }
        public string root_terr { get; set; }
        public int terr_Template_id { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_updtemp_terrhiercm_Result
    {
    }

    public class npc_sp_par_gettemp_terrnewlst_Result
    {
        public string terr_type_cd { get; set; }
        public string ID { get; set; }
        public string short_nm { get; set; }
        public string parent_name { get; set; }
    }

    public class npc_sp_par_updtemp_terrnewcopy_Result
    {
    }

    public class npc_sp_par_gettemp_terrhierdetail_Result
    {
        public string terr_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_type_desc { get; set; }
        public string terr_nm { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
    public class npc_sp_par_updtemp_terrhierdetail_Result
    {
    }
    #endregion

    #region Setup templates stmt template
    public class npc_sp_par_getwiz_lst_Result
    {
        public int version_id { get; set; }
        public string stmt_item_desc { get; set; }
        public int wizard_seq_nbr { get; set; }
    }

    public class npc_sp_par_updset_wizseq_Result { }
    #endregion

    #region Setup templates List Management Exception Report
    public class npc_sp_par_gettemp_chgmgrdetail_Result
    {
        public string change_desc { get; set; }
        public string exist_item_cd { get; set; }
        public string new_item_cd { get; set; }
        public bool incexc_compare_ind { get; set; }
        public bool incexc_update_ind { get; set; }
        public bool minmax_compare_ind { get; set; }
        public bool minmax_update_ind { get; set; }
        public string cell_row_label { get; set; }
        public string cell_column_label { get; set; }
        public string cell_item_cd { get; set; }
        public int? cell_row_nbr { get; set; }
        public int? column_seq_nbr { get; set; }
        public bool col_incexc_compare_ind { get; set; }
        public bool col_incexc_update_ind { get; set; }
        public bool matches_are_excep_ind { get; set; }
        public string terr_name { get; set; }
        public string exist_terr_cd { get; set; }
        public string new_terr_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string refreshed_by { get; set; }
        public string refreshed_dt { get; set; }
        public string changes_applied_ind { get; set; }
    }

    public class npc_sp_par_gettemp_chgmgr_report_Result
    {
        public string stmt_nbr { get; set; }
        public string contract_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public string participant { get; set; }
        public string stmt_desc { get; set; }
        public int template_chgmgr_detail_id { get; set; }
        public int template_chgmgr_id { get; set; }
        public bool exception_ind { get; set; }
        public bool selected_ind { get; set; }
        public int? contract_id { get; set; }
        public string parent_terr_cd { get; set; }
        public string child_terr_cd { get; set; }
        public int stmt_id { get; set; }
        public int? version_id { get; set; }
        public string rep_section { get; set; }
        public int sort { get; set; }
        public int? sort2 { get; set; }
        public int? sort3 { get; set; }
        public string item_desc { get; set; }
        public string item_cd { get; set; }
        public string item_category { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public bool? exclude_from_calc { get; set; }
        public bool? total_only_ind { get; set; }
        public bool? wizard_ind { get; set; }
        public string rpt_as_scha_column { get; set; }
        public string db_location_cd { get; set; }
        public string mode { get; set; }
        public string col01 { get; set; }
        public string col02 { get; set; }
        public string col03 { get; set; }
        public string col04 { get; set; }
        public string col05 { get; set; }
        public string col06 { get; set; }
        public string col07 { get; set; }
        public string col08 { get; set; }
        public string col09 { get; set; }
        public string col10 { get; set; }
        public string col11 { get; set; }
        public string col12 { get; set; }
        public string col13 { get; set; }
        public string col14 { get; set; }
        public string col15 { get; set; }
        public string col16 { get; set; }
        public string col17 { get; set; }
        public string col18 { get; set; }
        public string col19 { get; set; }
        public string col20 { get; set; }
        public string col21 { get; set; }
        public string col22 { get; set; }
        public string col23 { get; set; }
        public string col24 { get; set; }
        public string col25 { get; set; }
        public string col26 { get; set; }
        public string col27 { get; set; }
        public string col28 { get; set; }
        public string col29 { get; set; }
        public string col30 { get; set; }
        public string col31 { get; set; }
        public string col32 { get; set; }
        public string col33 { get; set; }
        public string col34 { get; set; }
        public string col35 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string col36 { get; set; }
        public string col37 { get; set; }
        public string col38 { get; set; }
        public string col39 { get; set; }
        public string col40 { get; set; }
        public string item_category_desc { get; set; }
        public int major_sort { get; set; }
    }
    #endregion

    #region Setup Templates Templates Mgmt
    public class npc_sp_par_gettemp_chgmgrlst_Result
    {
        public int template_chgmgr_id { get; set; }
        public string change_desc { get; set; }
        public int exception_count { get; set; }
        public string created_dt { get; set; }
        public string refreshed_dt { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_gettemp_chgmgrdetail_terrflyoff_Result
    {
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
    }

    public class npc_sp_par_updtemp_chgmgrdetail_Result
    { }

    public class npc_sp_par_gettemp_chgmgrdetail_validate_Result
    { }

    public class npc_sp_par_gettemp_chgmgrdetail_itemflyoff_Result
    {
        public string row_label { get; set; }
        public int row_nbr { get; set; }
        public int column_nbr { get; set; }
        public string column_label_1 { get; set; }
        public string nothing { get; set; }
        public string column_label_2 { get; set; }
        public string item_cd { get; set; }
    }
    #endregion

    #region Setup Templates List Mgmt
    public class npc_sp_par_gettemp_chgmgrdetaillst_count_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_par_gettemp_chgmgrdetaillst_Result
    {
        public int? template_chgmgr_detail_id { get; set; }
        public bool selected_ind { get; set; }
        public string contract_group_desc { get; set; }
        public string oblig_nbr { get; set; }
        public string participant_name { get; set; }
        public string stmt_desc { get; set; }
        public string added_on { get; set; }
        public bool exception_ind { get; set; }
        public int? contract_id { get; set; }
        public int? stmt_id { get; set; }
        public int? major_sort { get; set; }
        public string disable_selection_ind { get; set; }
    }

    public class npc_sp_par_updtemp_chgmgr_selection_Result
    { }
    #endregion

    #region Setup Fee Item
    public class npc_sp_par_gettemp_feeitemlst_Result
    {
        public string stmt_item_cd { get; set; }
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_group_cd { get; set; }
        public string short_nm { get; set; }
        public string period_begin { get; set; }
        public string period_end { get; set; }
        public string fee_pct { get; set; }
        public int fee_template_id { get; set; }
        public int fee_id { get; set; }
        public string fee_numerator { get; set; }
        public string fee_denominator { get; set; }
    }

    public class npc_sp_par_gettemp_feeitemdetail_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string terr_cd { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_group_cd { get; set; }
        public decimal? No_Column_Name1 { get; set; }
        public int fee_template_id { get; set; }
        public int fee_id { get; set; }
        public string terr_type_cd { get; set; }
        public string short_nm { get; set; }
        public int terr_template_id { get; set; }
        public string stmt_item_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int? fee_numerator { get; set; }
        public int? fee_denominator { get; set; }
        public string fee_end_day_id { get; set; }
    }

    public class npc_sp_par_updtemp_feeitemdetail_Result { }
    #endregion

}