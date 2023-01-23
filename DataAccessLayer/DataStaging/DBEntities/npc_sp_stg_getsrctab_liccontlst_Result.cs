namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrctab_liccontlst_Result
    {
        public int licensee_contract_id { get; set; }
        public int license_id { get; set; }
        public string license_source_cd { get; set; }
        public string license_cd { get; set; }
        public string license_name { get; set; }
        public string contract_source_cd { get; set; }
        public string contract_cd { get; set; }
        public string contract_desc { get; set; }
        public int contract_id { get; set; }
    }
}
