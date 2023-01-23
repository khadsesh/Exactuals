using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SourceTablesLicensorEntity : BaseEntity
    {
        public string LicenseSourceCode { get; set; }
        public string LicenseSourceDescription { get; set; }
    }

    public class SourceTablesLicenseEntity : BaseEntity
    {
        public string LicenseId { get; set; }
        public string LicenseSourceCode { get; set; }
        public string LicenseCode { get; set; }
        public string LicenseName { get; set; }
        public string FormatedEffectiveDate { get; set; }
        public string FormatedExpireDate { get; set; }        
        public string MaxEffectiveDate { get; set; }
        public string StartLicenseCode { get; set; }
        public string SortType { get; set; }
        public string Direction { get; set; }
        public string OldLicenseSourceCode { get; set; }
        public string OldStartLicenseSourceCode { get; set; }
        public string OldLicenseId { get; set; }
    }
}