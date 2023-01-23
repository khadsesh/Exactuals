using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class RouteContractGridModel : RouteCommonEntity
    {
        public string ContractNumber { get; set; }
        public string GroupDesc { get; set; }
        public string Participant { get; set; }
        public string PartGroupTypeDesc { get; set; }
        public string FinancialStatus { get; set; }
        public string DueDate { get; set; }
        public string GracePeriod { get; set; }
        public string Status { get; set; }
        public string AssigendUser { get; set; }
        public string ActivityComment { get; set; }
        public string ApproverLevel { get; set; }
        public string RouteType { get; set; }
        public string ProcessWindowName { get; set; }
        public bool PopupIndicator { get; set; }
        public int? RouteActivityId { get; set; }
        public int? RouteId { get; set; }
        public int? SequenceNumber { get; set; }
        public string ColorIndicator { get; set; }
        public int? RouteControlId { get; set; }
        public int? SortPriorIndicator { get; set; }
        public bool PriorFlag { get; set; }
        public string RouteDesc { get; set; }
        public char EnableReassignInd { get; set; }
        public char EnableRouteInd { get; set; }
        public int? SortIndex { get; set; }
        public int? PriorSortInd { get; set; }
        public string OrderDueDate { get; set; }
        public int? SortPriorInd { get; set; }
        public int? SortFinancialStatus { get; set; }
        public int? SortAuditInd { get; set; }
        public int? DepartmentCode { get; set; }
        public int? JobTitleCode { get; set; }
        public string JobCategory { get; set; }
        public string EmailFileName { get; set; }
    }

    public class RouteContractEntity : RouteCommonEntity
    {
        public int? RespDeptCode { get; set; }
        public int? DeptCode { get; set; }
        public int? RouteCode { get; set; }
        public int? JobCategoryCode { get; set; }
        public int? StatusCode { get; set; }
        public string AssignedUserId { get; set; }
        public string AssignedUser { get; set; }
    }

    public class RouteCommonEntity : BaseEntity
    {
        public int? GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public string PeriodEndDate { get; set; }
        public int? PartGroupTypeCode { get; set; }
        public int? FinancialStatusCode { get; set; }
        public Boolean Priority { get; set; }
        public Boolean Litigation { get; set; }
        public Boolean Audit { get; set; }
        public Boolean OtsIndicator { get; set; }
    }

    public class RouteContractReassignEntity : BaseEntity
    {
        public int? RouteId { get; set; }
        public int RouteControlId { get; set; }
        public int RespDepartmentCode { get; set; }
        public int RespJobTitleCode { get; set; }
        public string DepartmentDescription { get; set; }
        public string JobTitle { get; set; }
        public string AssignedToUserId { get; set; }
        public string ProcessIndicatorString { get; set; }
        public int SequenceNumber { get; set; }
        public int ActivityId { get; set; }
        public bool ProcessIndicator { get; set; }
        public bool CurrentPeriodIndicator { get; set; }
        public string SequenceNumberString { get; set; }
        public string DepartmentString { get; set; }
        public string JobTitleString { get; set; }
        public string AssignedUserString { get; set; }
        public string SelectedRouteDescription { get; set; }
        public string SelectedParticipantUser { get; set; }
        public string SystemUserCode { get; set; }
        public string Mode { get; set; }
    }

    public class RouteContractAssignOTSEntity : BaseEntity
    {
        public int RouteControlId { get; set; }
        public string OtsUserValue { get; set; }
    }

    public class RouteContractRouteEntity : BaseEntity
    {
        public string RouteDescription { get; set; }
        public int RouteControlId { get; set; }
        public int SequenceNumber { get; set; }
        public char? DisableActivityIndicator { get; set; }
        public bool CurrentActivityIndicator { get; set; }
        public string AssignedToUserId { get; set; }
        public int RespDeptCode { get; set; }
        public int RespJobTitleCode { get; set; }
        public string DeptCode { get; set; }
        public string JobTitle { get; set; }
        public string ActivityDescription { get; set; }
        public string Approver { get; set; }
        public string InitialStatus { get; set; }
        public char? DisableAllActivitiesIndicator { get; set; }
        public int NewRouteControlId { get; set; }
    }
}