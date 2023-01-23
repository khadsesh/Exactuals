using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getdsa_console_list_Result
    {
        public string load_ind { get; set; }
        public string source_cd { get; set; }
        public Nullable<int> schedule_id { get; set; }
        public Nullable<int> source_schedule_id { get; set; }
        public string cal_source_cd { get; set; }
        public Nullable<int> day_id { get; set; }
        public string files_ready { get; set; }
        public string request_status { get; set; }
        public Nullable<int> request_id { get; set; }
        public Nullable<bool> rev_matrix_ind { get; set; }
        public string accept_ind { get; set; }
        public string convert_dt { get; set; }
        public string convert_ind { get; set; }
        public string current_status { get; set; }
        public int? display_schedule_id { get; set; }
        public int? display_source_schedule_id { get; set; }
        public float? error_amt { get; set; }
        public int? error_record_count { get; set; }
        public string error_reproc_ind { get; set; }
        public string finalize_ind { get; set; }
        public string load_dt { get; set; }
        public int? product_id { get; set; }
        public string product_title { get; set; }
        public string RequestStatus { get; set; }
        public string resum_ind { get; set; }
        public string SourceStatus { get; set; }
        public string sum_dt { get; set; }
        public decimal? temp_ds_amt { get; set; }
        public string unload_ind { get; set; }
        public string valid_record_count { get; set; }
    }
}
