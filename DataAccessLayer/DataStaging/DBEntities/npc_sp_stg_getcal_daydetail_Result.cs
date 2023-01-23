namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getcal_daydetail_Result
    {
        public string dayid { get; set; }
        public int day_id { get; set; }
        public int? paris_day_id { get; set; }
        public string paris_desc { get; set; }
        public string day_desc { get; set; }
        public bool year_end_ind { get; set; }
        public bool year_end_close_ind { get; set; }
        public bool holiday_ind { get; set; }
        public bool qtr_end_ind { get; set; }
        public bool qtr_end_close_ind { get; set; }
        public bool month_end_ind { get; set; }
        public bool mth_end_close_ind { get; set; }
        public bool week_end_ind { get; set; }
        public bool week_end_close_ind { get; set; }
        public string created_by { get; set; }
        public string revised_by { get; set; }
        public string created_dt { get; set; }
        public string revised_dt { get; set; }
    }
}