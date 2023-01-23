namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_get_batreq_viewstatus_Result
    {
        public string stmt_Desc { get; set; }
        public string last_entry_Dt { get; set; }
        public string first_entry_Dt { get; set; }
        public string prev_entry_Dt { get; set; }
        public string cur_item_Cd { get; set; }
        public string disp_Date { get; set; }
        public int? process_Stmt_id { get; set; }
        public int? group_id { get; set; }
        public int? contract_id { get; set; }
        public string contract_Desc { get; set; }
        public int? stmt_id { get; set; }
        public int? iteration_cnt { get; set; }
        public string task_desc1 { get; set; }
        public string created_dt { get; set; }
        public string curstat { get; set; }
        public int? stmt_id2 { get; set; }
        public string task_desc2 { get; set; }
        public string created_dt2 { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public int? hrs { get; set; }
        public int? mins { get; set; }
        public int? secs { get; set; }
    }

    public class npc_sp_par_get_batreq_viewlog_Result
    {
        public string partname { get; set; }
        public string stmt_Desc { get; set; }
        public int? iteration_nbr { get; set; }
        public string task_Desc { get; set; }
        public string item_cd { get; set; }
        public string process_time { get; set; }
        public string created_time { get; set; }
        public string Disp_date { get; set; }
        public string No_column_name1 { get; set; }
        public int? No_column_name2 { get; set; }
    }

    public class npc_Sp_par_get_batreq_viewerrors_Result
    {
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string error_level { get; set; }
        public string item_cd { get; set; }
        public string system_code_desc { get; set; }
        public string comments { get; set; }
        public string err_Date { get; set; }
    }

    public class npc_sp_par_upd_batreq_oktoprocess_Result { }
}
