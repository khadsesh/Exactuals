using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialGLCodesEntity : BaseEntity
    {
        public string GLSourceCode { get; set; }
        public string GLCode { get; set; }
        public string Level1 { get; set; }
        public string Level2 { get; set; }
        public string Level3 { get; set; }
        public string Level4 { get; set; }
        public string Level5 { get; set; }
        public string Level6 { get; set; }
        public string GLDescription { get; set; }
        public string Level { get; set; }
        public string FormattedEffectiveDate { get; set; }
        public string FormattedExpirationDate { get; set; }
        public string OldGLSourceCode { get; set; }
        public string OldGLCode { get; set; }
        public string Debug { get; set; }
        public string ReleaseToMarketCode { get; set; }
        public string OutsideDistributionIndicator { get; set; }
        public bool ReverseSignIndicator { get; set; }
        public bool ExcludItemMappingIndicator { get; set; }
        public int ReleaseToMarketCodeOverrideIndicator { get; set; }
        public string TerritoryCode { get; set; }
        public int TerritoryCodeOverrideIndicator { get; set; }
        public List<FinancialGLUpdateCodesEntity> UpdateGLCodesDetails { get; set; }
        public string Direction { get; set; }
    }

    public class FinancialGLUpdateCodesEntity : BaseEntity
    {
        public string GLDescription { get; set; }
        public string GLSourceCode { get; set; }
        public string GLCode { get; set; }
        public string ReleaseToMarketCode { get; set; }
        public int ReleaseToMarketCodeOverrideIndicator { get; set; }
        public string TerritoryCode { get; set; }
        public int TerritoryCodeOverrideIndicator { get; set; }
        public bool ExcludItemMappingIndicator { get; set; }
    }
}
