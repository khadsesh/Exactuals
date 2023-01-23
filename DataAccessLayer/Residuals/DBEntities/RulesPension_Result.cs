using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Pension Percent
    public class npc_sp_res_getTVRule_Pen_PenPctLst_Result
    {
        public int? pension_pct_id { get; set; }
        public int? contract_version_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string No_column_name1 { get; set; }
        public string r2m_group_desc { get; set; }
        public string show_type { get; set; }
        public decimal? No_column_name2 { get; set; }
        public decimal? No_column_name3 { get; set; }
        public decimal? No_column_name4 { get; set; }
        public decimal? total_pct { get; set; }
        public string pension_cd { get; set; }
        public string No_column_name5 { get; set; }
        public int? No_column_name6 { get; set; }
    }

    public class npc_sp_res_updTVRulePen_PenPctDetl_Result { }

    public class npc_sp_res_getTVRule_Pen_PenPctHistLst_Result
    {
        public int? pension_pct_id { get; set; }
        public int? contract_version_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string mfm_desc { get; set; }
        public string r2m_group_desc { get; set; }
        public string show_type { get; set; }
        public DateTime version_eff_dt { get; set; }
        public DateTime version_exp_dt { get; set; }
        public string air_release_eff_dt { get; set; }
        public decimal? pension_pct { get; set; }
        public decimal? H_and_W_pct { get; set; }
        public decimal? IACF_pct { get; set; }
        public decimal? total_pct { get; set; }
        public string pension_cd { get; set; }
    }
    #endregion

    #region Pension Ceiling
    public class npc_sp_res_getTVRule_Pen_PenCeilingLst_Result
    {
        public int contract_version_id { get; set; }
        public string ctype_desc { get; set; }
        public string mfm_desc { get; set; }
        public string pension_group { get; set; }
        public string show_type { get; set; }
        public bool season_ind { get; set; }
        public decimal? ceiling_amt_1 { get; set; }
        public decimal? ceiling_amt_2 { get; set; }
        public decimal? ceiling_amt_3 { get; set; }
        public decimal? ceiling_amt_4 { get; set; }
        public decimal? ceiling_amt_5 { get; set; }
        public decimal? ceiling_amt_6 { get; set; }
        public decimal? ceiling_amt_7 { get; set; }
        public int pension_ceiling_id { get; set; }
        public int? pension_group_cd { get; set; }
        public int? talent_role_id { get; set; }
        public int? product_length_cd { get; set; }
        public decimal? ceiling_amt { get; set; }
        public string No_column_name1 { get; set; }
        public int? No_column_name2 { get; set; }
    }

    public class npc_sp_res_updTVRulePen_PenCeilingDetl_Result { }

    public class npc_sp_res_getTVRule_Pen_PenCeilingHistLst_Result
    {
        public int contract_version_id { get; set; }
        public string new_contract_type_desc { get; set; }
        public string mfm_desc { get; set; }
        public string pension_group { get; set; }
        public string show_type { get; set; }
        public bool season_ind { get; set; }
        public DateTime version_eff_dt { get; set; }
        public DateTime version_exp_dt { get; set; }
        public decimal? ceiling_amt_1 { get; set; }
        public decimal? ceiling_amt_2 { get; set; }
        public decimal? ceiling_amt_3 { get; set; }
        public decimal? ceiling_amt_4 { get; set; }
        public decimal? ceiling_amt_5 { get; set; }
        public decimal? ceiling_amt_6 { get; set; }
        public decimal? ceiling_amt_7 { get; set; }
    }
    #endregion

    #region Pension Codes
    public class npc_sp_res_getTVRule_Pen_PenCodeLst_Result
    {
        public int? guild_stk_role_id { get; set; }
        public string sname { get; set; }
        public string pension_cd { get; set; }
        public string occupation_code { get; set; }
        public decimal? pension_cd_pct { get; set; }
    }

    public class npc_sp_res_getTVRulePen_PenCodeDetl_Result
    {
        public int? guild_stk_role_id { get; set; }
        public string sname { get; set; }
        public string pension_cd { get; set; }
        public decimal? pension_cd_pct { get; set; }
        public string occupation_code { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updTVRulePen_PenCodeDetl_Result { }
    #endregion
}