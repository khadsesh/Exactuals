using System;

namespace DataAccessLayer.Residuals.DBEntities
{
    #region Territory Percentage Templates
    public class npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result
    {
        public int? terr_pct_template_id { get; set; }
        public string terr_pct_template_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_res_updTVRuleTemp_TerrPctTempDetl_Result { }
    #endregion

    #region Territory Percentage List
    public class npc_sp_res_getTVRule_Temp_TerrPctlst_Result
    {
        public int? terr_pct_id { get; set; }
        public int terr_pct_template_id { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_res_getTVRule_Temp_TerrPctDetail_Result
    {
        public int? terr_pct_id { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public Decimal? No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
    }

    public class npc_sp_res_updTVRule_Temp_TerrPctDetl_Result{}
    #endregion
}