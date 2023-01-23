namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getcal_caldetail_Result
    {
        public string cal_source_cd { get; set; }
        public string cal_source_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public bool paris_mapping_req_ind { get; set; }
        public string created_by { get; set; }
        public string revised_by { get; set; }
        public string created_dt { get; set; }
        public string revised_dt { get; set; }
    }
}