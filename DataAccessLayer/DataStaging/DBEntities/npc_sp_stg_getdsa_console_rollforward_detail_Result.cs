using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getdsa_console_rollforward_detail_Result
    {
        public string from_period_end_dt { get; set; }
        public Nullable<int> next_month_day_id { get; set; }
        public string next_month_end_dt { get; set; }
        public Nullable<int> next_qtr_day_id { get; set; }
        public string next_qtr_end_dt { get; set; }
        public string disable_qtr_end_ind { get; set; }
    }
}
