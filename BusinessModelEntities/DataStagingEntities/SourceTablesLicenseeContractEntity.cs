using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SourceTablesLicenseeContractEntity : BaseEntity
    {
        public int? LicenseeContractId { get; set; }
        public int? LicenseId { get; set; }
        public string LicenseeName { get; set; }
        public int? ContractId { get; set; }
        public string LicenseeSourceCode { get; set; }
        public string LicenseeCode { get; set; }
        public string LicenseeDesc { get; set; }
        public string ContractSourceCode { get; set; }
        public string ContractCode { get; set; }
        public string ContractDesc { get; set; }
        public string AsOfDate { get; set; }
        public string SortType { get; set; }
        public int ShowAllIndicator { get; set; }
        public string Direction { get; set; }
        public string OldLicenceSourceCode { get; set; }
        public string OldLicenseCode { get; set; }
        public decimal? OldLicenseContractId { get; set; }
        public string FormatedAsOfDate { get; set; }
    }
}
