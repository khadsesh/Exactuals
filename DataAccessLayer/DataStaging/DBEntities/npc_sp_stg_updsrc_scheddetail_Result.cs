using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_updsrc_scheddetail_Result
    {
        public string Psrccode { get; set; }
        public int Pschid { get; set; }
        public string Psch_dt { get; set; }
        public int  POSrc_cd { get; set; }
        public string Pcal_src_cd { get; set; }
        public int PNo_src_ind { get; set; }
        public int PSrc_Schedule_id { get; set; }
        public string PAction { get; set; }      
    }
}
