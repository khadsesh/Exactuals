namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getstmt_adjlst_Result
    {
        public string row_label { get; set; }
        public int? row_nbr { get; set; }
        public int? column_seq_nbr { get; set; }
        public int? stmt_id { get; set; }
        public string color_ind { get; set; }
        public string column_label { get; set; }
        public string stmt_item_cd { get; set; }
    }

    public class npc_sp_par_getstmt_adjdispthrlst_Result
    {
        public string day_dt { get; set; }
        public string selected_ind { get; set; }
    }

    public class npc_sp_par_getstmt_adjitmlst_Result
    {
        public int? stmt_id { get; set; }
        public string item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public double? accepted_amount { get; set; }
        public double? total_amount { get; set; }
        public int? accepted_units { get; set; }
        public int? total_units { get; set; }
        public string adjust_item_cd { get; set; }
        public string indicator { get; set; }
    }
}
