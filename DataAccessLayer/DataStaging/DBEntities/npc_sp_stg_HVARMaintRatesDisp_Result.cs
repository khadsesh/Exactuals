using System;
namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_HVARMaintRatesDisp_Result
    {
        public string PriorPeriod { get; set; }
        public Nullable<decimal> rate { get; set; }
        public int hv_ar_calc_rules_rate_id { get; set; }
        public string Eff_dt { get; set; }
    }
}
