using System;
namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getTVtab_con_formulaLst_Result
    {
        public int? stk_role_id { get; set; }
        public string guild_nm { get; set; }
        public int? seq { get; set; }
        public string formula_cd { get; set; }
        public string formula_type_cd { get; set; }
        public string formula_desc { get; set; }
        public string usage_based_ind { get; set; }
        public string revenue_based_ind { get; set; }
        public string calc_type { get; set; }
        public string agg_mkt_ind { get; set; }
        public string SAG_ind { get; set; }
        public string AFTRA_ind { get; set; }
        public string DGA_ind { get; set; }
        public string WGA_ind { get; set; }
        public string AFM_ind { get; set; }
        public string ACTRA_ind { get; set; }
        public string IATSE_ind { get; set; }
        public string MEAA_ind { get; set; }
        public string NONU_ind { get; set; }
        public string UBCP_ind { get; set; }
    }

    public class npc_sp_res_getTVtab_con_formulaMktMtrxLst_Result
    {
        public int check_matrix { get; set; }
        public int market_matrix_id { get; set; }
        public string matrix { get; set; }
    }

    public class npc_sp_res_getTVtab_con_formulaGuildLst_Result
    {
        public int check_guild { get; set; }
        public int? stk_role_id { get; set; }
        public string corporate_nm { get; set; }
        public int seq { get; set; }
    }

    public class npc_sp_res_getTVtab_con_formulaDetail_Result
    {
        public string formula_cd { get; set; }
        public string formula_desc { get; set; }
        public string formula_type_cd { get; set; }
        public bool? revenue_based_ind { get; set; }
        public bool? usage_based_ind { get; set; }
        public string calc_type_cd { get; set; }
        public bool? agg_mkt_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updTVtab_con_formulaDetail_Result { }

    public class npc_sp_res_getTVtab_con_formula_mktmtrx_Result
    {
        public string formula_cd { get; set; }
        public int market_matrix_id { get; set; }
        public string matrix { get; set; }
    }

    #region Time Slot Conversion
    public class npc_sp_res_getTV_tabtimeslotconvlst_Result
    {
        public int product_length_cd { get; set; }
        public string system_code_desc { get; set; }
        public int run_time { get; set; }
    }

    public class npc_sp_res_getTV_tabtimeslotconvdtl_Result
    {
        public int product_length_cd { get; set; }
        public int run_time { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updTV_tabtimeslotconvdtl_Result { }
    #endregion

    #region Allocation Base List
    public class npc_sp_res_getTV_taballocbaselst_Result
    {
        public int? product_id { get; set; }
        public string r2m_cd { get; set; }
        public int? alloc_base_cd { get; set; }
        public string r2m_desc { get; set; }
        public string alloc_base { get; set; }
        public string override_ind { get; set; }
    }

    public class npc_sp_res_updTV_allocationBaseDtl_Result { }
    #endregion

    #region SAP Market Format Mapping List
    public class npc_sp_res_get_SAP_Market_Format_Mapping_List_Result
    {
        public int? xref_id { get; set; }
        public string r2m_group_cd { get; set; }
        public string format_cd { get; set; }
        public string market_cd { get; set; }
    }

    public class npc_sp_res_upd_SAP_Market_Format_Mapping_List_Result { }
    #endregion

    #region SAP GL Account Mapping List
    public class npc_sp_res_get_SAP_GL_Account_Mapping_List_Result
    {

        public int? xref_id { get; set; }
        public string account { get; set; }
        public string internal_order{ get; set; }
        public int? guild_stk_role_id{ get; set; }
    }
    public class npc_sp_res_upd_SAP_GL_Account_Mapping_List_Result { }
    #endregion

    #region Tables Platform Maintenance
    public class npc_sp_res_getTVtab_con_platformLst_Result
    {
        public int? platform_id { get; set; }
        public string platform_name { get; set; }
    }

    public class npc_sp_res_updTV_platformLst_Result
    {        
    }
    #endregion

    #region Tables Platform Subscriber Maintenance
    public class npc_sp_res_getTVtab_con_platform_subscriber_countLst_Result
    {
        public int? platform_subscriber_count_id { get; set; }
        public int? platform_id { get; set; }
        public string platform_name { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public DateTime eff_dt { get; set; }
        public System.Int64? subscriber_count { get; set; }
    }

    public class npc_sp_res_updTV_platform_subscriber_count_Result
    {       
    }
    #endregion
}
