using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesLicensor : BaseEntity
    {
        public string Indicator { get; set; }
        public string InputDate { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
    }

    public class MappingTablesLicensorEntity : MappingTablesLicensor
    {
        public string MapIndicator { get; set; }
        public string ProfitCenterCode { get; set; }
        public string ProfitCenterDescription { get; set; }
        public int? LicensorId { get; set; }
        public string LicenseName { get; set; }
        public string LicenseSourceCode { get; set; }
    }
}