using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_schedlist_Result
    {
        public string PSourceCd { get; set; }

        public string schedule_dt { get; set; }
        public string source_frequency { get; set; }
        public string source_type { get; set; }
        public string source_type_override { get; set; }        
        public string No_column_name1 { get; set; }
        public int schedule_id { get; set; }
        public Nullable<DateTime> schdt { get; set; }
    }
}
