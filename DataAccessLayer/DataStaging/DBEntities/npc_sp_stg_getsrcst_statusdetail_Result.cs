using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrcst_statusdetail_Result
    {
        public string SourceStatus { get; set; }
        public Nullable<DateTime> StatusDateTime { get; set; }
        public Nullable<DateTime> OrderbyDate { get; set; }
    }
}
