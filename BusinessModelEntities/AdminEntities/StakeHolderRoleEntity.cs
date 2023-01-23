using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderRoleEntity : BaseEntity
    {
        public int? SystemCode { get; set; }
        public string CommonCode { get; set; }
        public string Status { get; set; }
        public int? StakeHolderRoleId { get; set; }

        public string LogoName { get; set; }
        public string WireAbaNbr { get; set; }
        public string ContactName { get; set; }
        public Nullable<int> TaxAuthorityCodeDefault { get; set; }
        public Nullable<int> PaymentMethodCodeDefault { get; set; }
        public Nullable<int> PaymentDeliveryCodeDefault { get; set; }
        public string Form1001EffectiveDate { get; set; }
        public string Form1001ExpireDate { get; set; }
        public bool ForeignEntityIndicator { get; set; }
        public bool MinorIndicator { get; set; }
        public string MinorDateOfMaturity { get; set; }
        public string RoleDescription { get; set; }
        public Nullable<int> GuildCode { get; set; }



        public int? StakeHolderId { get; set; }      
        public int? AssignRoleCode { get; set; }
        public int? UnAssignRoleCode { get; set; }
      

      

    }
}
