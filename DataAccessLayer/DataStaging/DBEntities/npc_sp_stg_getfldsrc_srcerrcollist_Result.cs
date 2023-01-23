using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getfldsrc_srcerrcollist_Result
    {
        public string source_cd { get; set; }
        public DateTime? eff_dt { get; set; }
        public int sequence_nbr { get; set; }
        public string col_heading { get; set; }
        public int Field_length { get; set; }
    }
}