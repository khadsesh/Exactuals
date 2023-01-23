using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsrc_source_Result
    {
        public string source_cd { get; set; }
        public string Source_type { get; set; }
        public string Frequency { get; set; }
        public string quantity_type { get; set; }
        public Nullable<System.DateTime> eff_dt { get; set; }
        public Nullable<System.DateTime> exp_dt { get; set; }
        public int frequency_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string feeder_system_cd { get; set; }
        public Boolean financial_ind { get; set; }
        public string Recon_source_type { get; set; }
    }
}
