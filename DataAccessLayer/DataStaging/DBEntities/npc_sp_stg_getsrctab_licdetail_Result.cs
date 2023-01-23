namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrctab_licdetail_Result
    {
        public int license_id { get; set; }
        public string license_source_cd { get; set; }
        public string license_cd { get; set; }
        public string license_name { get; set; }
        public string eff_Dt { get; set; }
        public string exp_dt { get; set; }
        public string created_by { get; set; }
        public string created_Dt { get; set; }
        public string revised_by { get; set; }
        public string Revised_dt { get; set; }
        public string max_effdate { get; set; }
    }
}