namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getdsa_console_request_list_Result
    {
        public int request_id { get; set; }
        public string source_cd { get; set; }
        public string product_title { get; set; }
        public string action_task { get; set; }
        public string process_mode { get; set; }
        public string current_status { get; set; }
        public string begin_dt { get; set; }
        public string end_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int status_cd { get; set; }
    }
}