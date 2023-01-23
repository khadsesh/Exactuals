using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrcst_StatusLstNw_Result
    {     
        public string source_cd { get; set; }
        public string feeder_system_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string Frequency { get; set; }
        public string schedule_Date { get; set; }
        public DateTime? source_schedule_date_time { get; set; }
        public string SourceType { get; set; }
        public string CurrentStatus { get; set; }
        public DateTime? created_dt { get; set; }
        public string QuantityType { get; set; }
        public float control_dollar_amt { get; set; }
        public float control_unit_amt { get; set; }
        public int control_count { get; set; }
        public float actual_dollar_amt { get; set; }
        public float actual_unit_amt { get; set; }
        public int actual_count { get; set; }
        public float failed_dollar_amt { get; set; }
        public float failed_unit_amt { get; set; }
        public int failed_count { get; set; }
        public int source_schedule_id { get; set; }
        public int schedule_id { get; set; }
        public int ScheduleDate { get; set; }
        public int Freq_Cd { get; set; }
        public int day_id { get; set; }
        public int Frequency_cd { get; set; }
    }
}


