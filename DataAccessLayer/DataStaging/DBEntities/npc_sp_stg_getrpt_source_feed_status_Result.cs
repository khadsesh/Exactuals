namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getrpt_source_feed_status_Result
    {
        public string source_cd { get; set; }
        public string source_type { get; set; }
        public string cal_source_cd { get; set; }
        public string period_end_day_id { get; set; }
        public int? schedule_id { get; set; }
        public int? SRC_SCH_ID { get; set; }
        public string load_dt { get; set; }
        public decimal? tds_dollar_amt { get; set; }
        public decimal? error_dollar_amt { get; set; }
        public string sum_dt { get; set; }
        public string current_status { get; set; }
        public string finalize_ind { get; set; }
        public string no_source_ind { get; set; }
        public int? tds_rec_count { get; set; }
    }
}