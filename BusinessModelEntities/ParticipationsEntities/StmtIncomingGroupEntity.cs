using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class StmtIncomingGroupGridModel : BaseEntity
    {
        public int? ContractId { get; set; }
        public string GroupType { get; set; }
        public string ContractNbr { get; set; }
        public string ContractGroupDesc { get; set; }
        public string ContractDesc { get; set; }
        public string Issuer { get; set; }
        public string Participant { get; set; }
        public string FinancialStatusCd { get; set; }
        public string ProductTitle { get; set; }
    }

    public class StmtIncomingGroupDetailEntity : BaseEntity
    {
        public string ContractGroupDesc { get; set; }
        public string ContractDesc { get; set; }
        public int? GroupTypeCd { get; set; }
        public string ContractId { get; set; }
        public string Issuer { get; set; }
        public int? IssuerStkRoleId { get; set; }
        public string ProductTitle { get; set; }
        public int? ProductId { get; set; }
        public int? PartDeptCd { get; set; }
        public int? GroupId { get; set; }
        public string AbstractUrl { get; set; }
        public double? SharePct { get; set; }
        public string AnalystUserid { get; set; }
        public string ReviewerUserid { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public int? FinancialStatusCd { get; set; }
        public string FirstPymtDate { get; set; }
        public int? StmtFreqCd { get; set; }
        public int? DaysBeforePenalty { get; set; }
        public string ContractNbr { get; set; }
        public string FinancialStatusDesc { get; set; }
        public string Participant { get; set; }
        public int? ParticipantStkRoleId { get; set; }
        public string FullContractDesc { get; set; }
        public int? GroupSearchId { get; set; }
        public int? GroupTypeSearchCd { get; set; }
        public int? IssuerStkRoleSearchId { get; set; }
        public int? ParticipantStkRoleSearchId { get; set; }
        public int? FinancialStatusSearchCd { get; set; }
    }

    public class StmtIncomingGroupPymtGridModel : BaseEntity
    {
        public string ContractId { get; set; }
        public string ContractNumber { get; set; }
        public string GroupType { get; set; }
        public string DayId { get; set; }
        public string GroupDesc { get; set; }
        public string GroupId { get; set; }
        public string ContractDesc { get; set; }
        public string Issuer { get; set; }
        public string Participant { get; set; }
        public string PeriodEndDate { get; set; }
        public string ReceivedDate { get; set; }
        public string PymtAmt { get; set; }
        public string PymtDelivery { get; set; }
        public string CheckNbr { get; set; }
        public bool CreditInd { get; set; }
        public string ProcessedBy { get; set; }
        public string ProcessedDate { get; set; }
        public string ApprovedBy { get; set; }
        public string ApprovedDate { get; set; }
        public string GroupTypeDesc { get; set; }
    }

    public class StmtIncomingGroupPymtDetailEntity : BaseEntity
    {
        public int? ContractId { get; set; }
        public int? GroupTypeCd { get; set; }
        public int? GroupId { get; set; }
        public int? IssuerStkRoleId { get; set; }
        public int? FinancialStatusCd { get; set; }
        public int? ParticipantStkRoleId { get; set; }
        public string PeriodEndDate { get; set; }
        public string ReceivedDateFrom { get; set; }
        public string ReceivedDateTo { get; set; }
        public string DayId { get; set; }
        public string PymtExistsInd { get; set; }
        public decimal PymtAmount { get; set; }
        public string DeliveryMethodCode { get; set; }
        public string ReceivedDate { get; set; }
        public string CheckNumber { get; set; }
        public bool CreditInd { get; set; }
        public string Frequency { get; set; }
        public string CalledFrom { get; set; }
        public string PageOpenedBy { get; set; }
    }

    public class StmtIncomingGroupFreqGridModel : BaseEntity
    {
        public string DayId { get; set; }
        public string StmtFrequency { get; set; }
        public string FrequencyDesc { get; set; }
        public string PeriodEndDate { get; set; }
    }

    public class StmtIncomingGroupFreqDetailEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public int StmtFrequencyCode { get; set; }
        public string DayId { get; set; }
        public int? NbrOfPeriods { get; set; }
        public int StmtFrequencyOld { get; set; }
        public string PeriodEndDate { get; set; }
        public string BeginIndicator { get; set; }
    }
}