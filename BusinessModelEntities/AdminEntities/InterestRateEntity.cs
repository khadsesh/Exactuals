using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class InterestRateBase : BaseEntity
    {
        public int? FinancialIndexId { get; set; }
        public int? RateFrequencyId { get; set; }
        public int? RateSourceId { get; set; }
        public int? DayId { get; set; }
    }
    public class InterestRateEntity:InterestRateBase
    {
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public decimal? Rate { get; set; }
        public string Period { get; set; }
    }
}
