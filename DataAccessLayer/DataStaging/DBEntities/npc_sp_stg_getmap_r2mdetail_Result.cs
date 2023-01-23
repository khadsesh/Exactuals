using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getmap_r2mdetail_Result
    {
        public string Radio_Button { get; set; }
        public string fdr_r2m_cd { get; set; }
        public string fdr_r2m_desc { get; set; }
        public string fdr_eff_dt { get; set; }
        public string paris_r2m_cd { get; set; }
        public string paris_r2m_desc { get; set; }
        public string map_r2m_xref_eff_dt { get; set; }
        public string map_r2m_xref_exp_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string server_date { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string map { get; set; }
        public string mrkt_cd { get; set; }
        public DateTime? r2m_xref_eff_dt { get; set; }
    }
}