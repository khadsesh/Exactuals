using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_srcdetail_Result
    {
        public string source_cd { get; set; }
        public string source_desc { get; set; }
        public bool financial_ind { get; set; }
        public Nullable<int> qty_type_cd { get; set; }
        public string feeder_system_cd { get; set; }
        public Nullable<int> source_type_cd { get; set; }
        public Nullable<int> frequency_cd { get; set; }
        public Nullable<DateTime> eff_dt { get; set; }
        public Nullable<DateTime> exp_dt { get; set; }
        public Nullable<int> srccnt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public bool period_close_ind { get; set; }
        public Nullable<int> recon_source_type_cd { get; set; }
        public Nullable<bool> dup_allowed_ind { get; set; }
        public string source_filename { get; set; }
        public string gl_source_cd { get; set; }
        public Nullable<bool> calc_source_ind { get; set; }
        public Nullable<bool> local_currency_ind { get; set; }
        public bool rev_matrix_ind { get; set; }
    }
}


