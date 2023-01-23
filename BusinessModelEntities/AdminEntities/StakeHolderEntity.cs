using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderEntity : BaseEntity
    {

        public bool CorporateIndicator { get; set; }
        public int Dir { get; set; }
        public int? StatementDeliveryMethodCode { get; set; }
        public int? StakeHolderId { get; set; }
        public string Name { get; set; }
        public string Role { get; set; }
        public int? NameId { get; set; }
        public string TaxId { get; set; }
        public string EmplClass { get; set; }

        public string Talent { get; set; }
        public string SSN { get; set; }
        public int? TalentNameId { get; set; }
        public int? StakeHolderRoleCode { get; set; }

        public int? StakeHolderRoleId { get; set; }
        public string EmailAddress { get; set; }
        public int? EmailId { get; set; }

        public string CommonCode { get; set; }
        public string VendorId { get; set; }
        public int? EmplRecord { get; set; }
        public int? NewFlag { get; set; }
        public string SapVendorId { get; set; }
        public string Type { get; set; } // changed the type to string again as disccused with Uma she will add additional property for stakeholder search in ONHold screen
        public int? TaxIndicator { get; set; }
        public string ProductId { get; set; }
        public int? Indicator { get; set; }
        public string Caller { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string DateOfDeath { get; set; }
        public Nullable<DateTime> FormatedDateOfDeath { get; set; }
        public Nullable<int> TaxIdTypeCode { get; set; }

        public string CorporateName { get; set; }
        public Nullable<bool> ForeignEntity { get; set; }
        public Nullable<bool> NonCalifCorp { get; set; }
        public string StatementDeliveryMethod { get; set; }
        public Nullable<int> EmplStatus { get; set; }
        public string CorporationName { get; set; }
        public string TalentName { get; set; }
        public Nullable<int> RelatedStakeHolderId { get; set; }
        public string LegacyId { get; set; }
        public string MiddleName { get; set; }
        public string EmplClassId { get; set; }
        public int? PaymentDeliveryCodeDefault { get; set; }
        public int? PaymentMethodCodeDefault { get; set; }
        public string WireAbaNumber { get; set; }
        public string Company { get; set; }
        public int? StakeholderAddressId { get; set; }
        public string AddressLine1 { get; set; }
        public string AddressLine2 { get; set; }
        public string AddressLine3 { get; set; }
    }
}
