using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_updsrc_srcdetail_Result
    {
        public string Psource_cd { get; set; }
        public string Psource_desc { get; set; }
        public int Psource_type { get; set; }
        public int Pqty_cd { get; set; }
        public string Pfeed_cd { get; set; }
        public int Pfreq_cd { get; set; }
        public string Peff_dt { get; set; }
        public string Pexp_dt { get; set; }
        public Boolean Pfin_ind { get; set; }
        public Boolean Pperiod_close_ind { get; set; }
        public string PAction { get; set; }
        public int Precon_source_type { get; set; }
        public Boolean Pdup_allowed_ind { get; set; }
        public string Source_File_Name { get; set; }
        public string GL_Source_Code { get; set; }
        public Boolean calc_source_ind { get; set; }
        public Boolean local_currency_ind { get; set; }
        public Boolean Prev_matrix_ind { get; set; }
    }
}
