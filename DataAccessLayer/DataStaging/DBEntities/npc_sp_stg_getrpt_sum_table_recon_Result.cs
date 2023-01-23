namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getrpt_sum_table_recon_Result
    {
        public string source_cd { get; set; }
        public string source_type { get; set; }
        public string run_dt { get; set; }
        public decimal? prev_period_perm_dollar_amt { get; set; }
        public decimal? temp_dollar_amt { get; set; }
        public decimal? error_dollar_amt { get; set; }
        public decimal? perm_dollar_amt { get; set; }
        public decimal? mapped_dollar_amt { get; set; }
        public decimal? unmapped_unflagged_dollar_amt { get; set; }
        public decimal? unmapped_flagged_dollar_amt { get; set; }
        public decimal? perm_adj_dollar_amt { get; set; }
        public decimal? period_adj_dollar_amt { get; set; }
        public decimal? sum_check_dollar_amt { get; set; }
        public string sort1 { get; set; }
        public decimal? paris_adj_itd_dollar_amt { get; set; }
        public decimal? pops_adj_itd_dollar_amt { get; set; }
        public decimal? pops_adj_curr_dollar_amt { get; set; }
        public decimal? pops_adj_prior_per_dollar_amt { get; set; }
        public decimal? paris_adj_curr_dollar_amt { get; set; }
        public decimal? paris_adj_prior_per_dollar_amt { get; set; }
    }
}