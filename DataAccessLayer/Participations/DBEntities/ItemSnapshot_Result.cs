namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getset_stmtdrilldownlst_Result
    {
        public string item_cd { get; set; }
        public string parent_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public string common_cd { get; set; }
        public decimal? dollar_amt { get; set; }
        public int seq_nbr { get; set; }
        public int row_seq_nbr { get; set; }
        public string child_item_cd { get; set; }
        public string full_path { get; set; }
    }
}
