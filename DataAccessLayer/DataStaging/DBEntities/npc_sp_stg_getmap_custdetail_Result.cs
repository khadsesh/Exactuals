namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getmap_custdetail_Result
    {
        public string map_ind { get; set; }
        public string data_origin_desc { get; set; }
        public int data_origin_cd { get; set; }
        public string origin_type { get; set; }
        public string data_origin_source_cd { get; set; }
        public string cust_name { get; internal set; }
        public string cust_nbr { get; internal set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
    }
}