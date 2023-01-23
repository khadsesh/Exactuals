using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_scheddetail_Result
    {
        public string PSourceCd { get; set; }
        public string Pfeedercd { get; set; }
        public int PSchdid { get; set; }
        
        public string day_id { get; set; }
        public int? source_type_cd_override { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string source_cd { get; set; }
        public int schedule_id { get; set; }
        public Boolean no_source_ind { get; set; }
        public Nullable<int> source_Schedule_id { get; set; }
        public int srccnt { get; set; }
    }
}
