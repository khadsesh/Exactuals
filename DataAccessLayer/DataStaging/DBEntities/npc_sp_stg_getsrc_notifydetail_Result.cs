namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_notifydetail_Result
    {
        public string source_cd { get; set; }
        public int notify_reason_cd { get; set; }
        public string system_userid { get; set; }
        public string lname { get; set; }
        public string fname { get; set; }
        public string email { get; set; }
        public string created_by { get; set; }
        public string revised_by { get; set; }
        public string created_dt { get; set; }
        public string revised_dt { get; set; }
    }
}
