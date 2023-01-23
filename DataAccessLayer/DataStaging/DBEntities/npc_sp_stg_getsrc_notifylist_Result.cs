namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_notifylist_Result
    {
        public string system_userid { get; set; }
        public string lname { get; set; }
        public string fname { get; set; }
        public string notify_reason { get; set; }
        public string source_cd { get; set; }
        public int notify_reason_cd { get; set; }
    }
}
