using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ResidualsEntities
{
    public class SetupTalentLookupPymtHoldsEntity : BaseEntity
    {
        public int? StakeholderId { get; set; }
        public string StakeholderName { get; set; }
        public string TaxType { get; set; }
        public string TaxId { get; set; }
        public string DateOfDeath { get; set; }
        public int? RelatedStakeholderId { get; set; }
        public string LoanOutBeneficaiary { get; set; }
        public int? TaxNo { get; set; }
        public string HoldPayment { get; set; }
        public string Corporation { get; set; }
        public string Beneficiary { get; set; }
        public int? EmpId { get; set; }
        public string Company { get; set; }
        public int? CastList { get; set; }
        public string PaymentsHeld { get; set; }
        public Boolean? ColorIndicator { get; set; }
    }

    public class SetupTalentLookupProductListEntity : BaseEntity
    {
        public int? StakeholderRoleId { get; set; }
        public int? StakeholderId { get; set; }
        public int? ProductId { get; set; }
        public string ProductTypecode { get; set; }
        public string ProductTitle { get; set; }
        public string Relation { get; set; }
        public string PayeeType { get; set; }
        public string PicNbr { get; set; }
        public string RssProdNo { get; set; }
        public string RssTitleId { get; set; }
    }

    public class SetupTalentLookupProductListPayeeEntity : BaseEntity
    {
        public string ProductTitle { get; set; }
        public string GuildName { get; set; }
        public string ErrorStatus { get; set; }
        public string TalentName { get; set; }
        public Decimal? AllocationPercent { get; set; }
        public string PercentIndicator { get; set; }
        public string ActionType { get; set; }
        public string FullName { get; set; }
        public int? TaxId { get; set; }
        public int? StakeholderRoleId { get; set; }
        public int? StakeholderId { get; set; }
        public int? PayeeId { get; set; }
        public string PayeeString { get; set; }
        public string ProductString { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public string Description { get; set; }
        public string PayeeCode { get; set; }
        public int? PymtMethodCode { get; set; }
        public int? PymtDeliveryCode { get; set; }
    }
}