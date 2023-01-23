namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getset_stmtfootnotelst_Result
    {
        public int footnote_id { get; set; }
        public int stmt_id { get; set; }
        public int seq_nbr { get; set; }
        public int combined_order { get; set; }
        public string period_from { get; set; }
        public string period_to { get; set; }
        public string placement_type { get; set; }
        public string note_placement { get; set; }
        public string footnote_desc { get; set; }
    }

    public class npc_sp_par_getset_stmtfootnotedetail_Result
    {
        public string from_day_dt { get; set; }
        public string to_day_dt { get; set; }
        public int? row_nbr { get; set; }
        public int? column_nbr { get; set; }
        public int? product_id { get; set; }
        public string footnote_desc { get; set; }
        public string no_column_name1 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_getset_stmtfootnoteindlst_Result
    {
        public bool selected_ind { get; set; }
        public int row_nbr { get; set; }
        public string row_label { get; set; }
        public bool no_column_name1 { get; set; }
        public int column_nbr { get; set; }
        public string column_label { get; set; }
        public int product_id { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_updset_stmtfootnoteseq_Result { }

    public class npc_sp_par_updset_stmtfootnotedetail_Result { }
}