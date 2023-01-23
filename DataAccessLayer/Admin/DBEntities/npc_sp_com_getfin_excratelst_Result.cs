namespace DataAccessLayer.Admin.DBEntities
{
    using System;

    public class npc_sp_com_getfin_excratelst_Result
    {
        public int crcy_cd { get; set; }
        public int day_id { get; set; }
        public string effective_date { get; set; }               
        public string expiration_date { get; set; }
        public string common_cd { get; set; }
        public string system_code_desc { get; set; }
        public decimal usd_equivalent { get; set; }        
        public Nullable<decimal> other_currency { get; set; }
        public Nullable<decimal> exchange_rate_unit { get; set; }
    }
}