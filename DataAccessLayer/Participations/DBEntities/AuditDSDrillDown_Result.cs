namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_get_min_historical_date_Result
    {
        public int day_id { get; set; }
    }

    public class npc_submit_drill_down_request_Result { }

    public class npc_get_data_staging_drill_down_list_Result
    {
        public int request_id { get; set; }
        public string completed_ind { get; set; }
        public string username { get; set; }
        public string submit_date { get; set; }
        public string obligation_id { get; set; }
        public string stmt_desc { get; set; }
        public string the_file_name { get; set; }
        public string charm_sharepoint_url { get; set; }
    }

    public class npc_get_last_obligated_statement_date_Result
    {
        public int? last_obligated_day_id { get; set; }
    }

    public class npc_validate_mpm_number_Result
    {
        public int? m_count { get; set; }
    }
}