using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderOnHoldEntity : StakeHolderOnHoldDetails
    {
       
        public int? ContractGroupId { get; set; }      
        public int? GroupTypeId { get; set; } 
        public bool ContractHold { get; set; }
        public bool PayeeHold { get; set; }
        public bool StakeHolderHold { get; set; }
        public bool ActiveIndicator { get; set; }       
        public bool SummaryIndicator { get; set; }      
        public string ReleasedAsOfDate { get; set; }       
        public int RowIndicator { get; set; }
        public string FormattedHoldId { get; set; }        
    }
    public class StakeHolderOnHoldGridModel : BaseEntity
    {
        public int? ParentHoldId { get; set; }
        public int? ChildHoldId { get; set; }
        public int? ContractGroupId { get; set; }
        public string ContractGroupName { get; set; }
        public string ParticipantName { get; set; }
        public int? ContractId { get; set; }
        public string ContractName { get; set; }
        public string PayeeName { get; set; }
        public string PeriodEnd { get; set; }
        public string HoldType { get; set; }
        public string HoldTypeDescription { get; set; }
        public string ActiveIndicatorDesc { get; set; }
        public decimal? AmountOnHold { get; set; }
        public string AddressOnHold { get; set; }
        public string RoutingStatus { get; set; }
        public string StatementType { get; set; }
        public string ReasonName { get; set; }
        public string Comments { get; set; }
        public string ReleasedAsOfDate { get; set; }
    }
    public class StakeHolderOnHoldActiveDates :BaseEntity
    {
        public string PeriodFrom { get; set; }
        public string PeriodTo { get; set; }
    }
    public class StakeHolderExtendNextPeriodEnd :BaseEntity
    {
        public string PeriodEnd { get; set; }
        public string ExtendDateIndicator { get; set; }
    }
    public class StakeHolderOnHoldDetails : BaseEntity
    {
        public string HoldType { get; set; }
        public int? StakeHolderId { get; set; }
        public string StakeHolderName { get; set; }
        public int? AddressId { get; set; }
        public string ContractGroupName { get; set; }
        public int? ContractId { get; set; }
        public string ContractName { get; set; }
        public string ContractNumber { get; set; }
        public int? PayeeId { get; set; }
        public decimal? AmountOnHold { get; set; }
        public string PeriodEnd { get; set; }
        public int? ReasonId { get; set; }
        public string Comments { get; set; }
        public string AddressOnHold { get; set; }
        public string PayeeName { get; set; }
        public string ReasonName { get; set; }
        public int? ParentHoldId { get; set; }
        public int? ChildHoldId { get; set; }
        public int? StakeHolderRoleId { get; set; }
        public string ParticipantName { get; set; }
        public int? DayId { get; set; }
        public string ActiveIndicatorDesc { get; set; }
    }
}
