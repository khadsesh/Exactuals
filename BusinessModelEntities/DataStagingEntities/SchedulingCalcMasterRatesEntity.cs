using BusinessModelEntities.BaseEntities;
using System;
namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingCalcMasterRatesEntity:BaseEntity
    {
        public string PriorPeriod { get; set; }
        public string PriorPeriodGridCol { get; set; }
        public Nullable<decimal> Rate { get; set; }
        public int HvArCalcRulesRateId { get; set; }
        public string EffectiveDate { get; set; }
        public string Source { get; set; }
    }
}
