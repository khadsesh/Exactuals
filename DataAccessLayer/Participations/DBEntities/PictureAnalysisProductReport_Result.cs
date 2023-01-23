namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getpa_sch1lst_Result
    {
        public int rpt_id { get; set; }
        public int product_id { get; set; }
        public string beg_day_id { get; set; }
        public string end_day_id { get; set; }
        public string calculation { get; set; }
        public string detail { get; set; }
        public bool work_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string rpt_file_name { get; set; }
    }
    public class npc_sp_par_updpa_schreports_Result { }

    public class npc_sp_com_getfly_sellst_Result
    {
        public string No_column_name { get; set; }
        public string selection_id { get; set; }
        public string label_cd { get; set; }
        public string systitle { get; set; }
        public string prod_ln_cd { get; set; }
        public string package { get; set; }
    }
}
