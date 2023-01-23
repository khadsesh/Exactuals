using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class DeliveryManagerEntity : DeliveryManagerCommonEntity
    {
        public int? ContractGroupId { get; set; }
        public int? DayIdStart { get; set; }
        public int? DayIdEnd { get; set; }
        public DateTime? DueDateStart { get; set; }
        public DateTime? DueDateEnd { get; set; }
        public DateTime? PaymentDateStart { get; set; }
        public DateTime? PaymentDateEnd { get; set; }
        public decimal? AmountGreat { get; set; }
        public decimal? AmountSmall { get; set; }
        public int? PaymentStatusCode { get; set; }
        public int? ContactTypeCode { get; set; }
        public int? StmtDeliveryTypeCode { get; set; }
        public int? RowCountLimit { get; set; }
        public DateTime? StmtDateStart { get; set; }
        public DateTime? StmtDateEnd { get; set; }
        public string ActionType { get; set; }
        public string SystemCodeDescription { get; set; }
        public string EmailToAddress { get; set; }
        public string Comments { get; set; }
        public string CommonCode { get; set; }
        public string DistributionSystem { get; set; }
        public string VendorEmployee { get; set; }
        public string CheckNumber { get; set; }
        public string ESDCancelComment { get; set; }
        public string CheckDate { get; set; }
        public List<DeliveryManagerEntity> DeliveryManagerUpdateEntity { get; set; }
    }

    public class DeliveryManagerGridModel : DeliveryManagerCommonEntity
    {
        public string ContractGroupDescription { get; set; }
        public string ParticipantName { get; set; }
        public string ContactType { get; set; }
        public string DayIdDate { get; set; }
        public string DueDate { get; set; }
        public decimal? TotalAmountDue { get; set; }
        public string PrTransType { get; set; }
        public string DeliveryMethod { get; set; }
        public int? PayeeStakeholderRoleId { get; set; }
        public List<DeliveryManagerEntity> DeliveryManagerViewEntity { get; set; }
        public List<object> FormatDynamicData { get; set; }
    }

    public class DeliveryManagerCommonEntity : BaseEntity
    {
        public string PayeeName { get; set; }
        public int? TranId { get; set; }
        public string Obligation { get; set; }
        public int? ESDDeliveryRequestId { get; set; }
        public int? GroupId { get; set; }
        public int? PayeeId { get; set; }
        public int? StmtId { get; set; }
        public string ContactName { get; set; }
        public int? DayId { get; set; }
        public string EmailDate { get; set; }
        public string PaymentDate { get; set; }
        public string PaymentStatus { get; set; }
        public string EmailStatus { get; set; }
        public int? EmailStatusCode { get; set; }
        public int? MultiProductIndicator { get; set; }
    }

    public class PayeeSearchEntity :BaseEntity
    {
        public string PayeeName { get; set; }
        public int? PayeeId { get; set; }
    }
}