namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getfin_intratedetail_Result
    {
        public int? financial_index_common_cd { get; set; }
        public int? index_rate_freq_common_cd { get; set; }
        public int? index_rate_source_common_code { get; set; }               
        public string starting_period { get; set; }
        public decimal? index_rate { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
