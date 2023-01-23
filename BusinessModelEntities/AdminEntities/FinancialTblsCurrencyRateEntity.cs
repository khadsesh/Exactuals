using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{

    public class FinancialTblsCurrencyRateBase : BaseEntity
    {
        public int DayId { get; set; }
    }
    public class FinancialTblsCurrencyRateEntity: FinancialTblsCurrencyRateBase
    {
        public string ExchangeRateFrequencyDescription { get; set; }
        public string ExchangeRateFrequencyCode { get; set; }
        public string ExchangeRateSourceDescription { get; set; }
        public int? ExchangeRateSourceCode { get; set; }
        public string CommonCode { get; set; }
        public string SystemCodeDescription { get; set; }
        public decimal UsdEquivalent { get; set; }       
        public decimal? OtherCurrency { get; set; }
        public int Currencycode { get; set; }        
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public Nullable<decimal> ExchangeRateUnit { get; set; }
        public FinancialTblsNextTableEntity FinancialTblsNextTableEntity { get; set; }
    }

    public class FinancialTblsNextTableEntity : FinancialTblsCurrencyRateBase
    {
        public string conversionDate { get; set; }
    }

}

