using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class ApprovalQueueSetupRouteActivitiesEntity : BaseEntity
    {
        public Nullable<int> RouteId { get; set; }
        public Nullable<int> CallMode { get; set; }     
        public string RouteDescription { get; set; }
        public string DepartmentDescription { get; set; }
        public string RouteType { get; set; }
        public string SkillDescription { get; set; }
        public string ReviewBy { get; set; }
        public Nullable<int> SequenceNBR { get; set; }
        public Nullable<int> RouteActivityId { get; set; }
        public string ResJobTitle { get; set; }
        public string ActivityDescription { get; set; }
        public string ApprovalLevelCode { get; set; }
        public string InitStatus { get; set; }
        public string StatusInProgress { get; set; }
        public string FullName { get; set; }
        public Nullable<decimal> ApprovalLimit { get; set; }
        public string StringSequence { get; set; }
        public Nullable<int> ActivityId { get; set; }
    }
   
    public class ApprovalQueueSetupRouteActivitiesDetail : ApprovalQueueSetupRouteActivitiesEntity
    {
        public Nullable<int> RespDeptCode { get; set; }
        public Nullable<int> RespJobTitlecode { get; set; }
        public Nullable<int> ApproverLevelCode { get; set; }
        public Nullable<int> InitialStatusCode { get; set; }
        public Nullable<int> StatusCodeInProgress { get; set; }
        public string SystemUserId { get; set; }
        public string DeptUserExistIndicator { get; set; }
    }

    public class ApprovalQueueActivitiesAssignRespUser : BaseEntity
    {
        public Nullable<int> RouteActivityId { get; set; }
        public string RouteDescription { get; set; }
        public string ActivityDescription { get; set; }        
        public string ActivityDepartment { get; set; }
        public string ActivityJobTitle { get; set; }
        public string JobTitleCode { get; set; }
        public string CPDefaultUserId { get; set; }
        public string HVDefaultUserId { get; set; }
        public string THDefaultUserId { get; set; }
        public string TVDefaultUserId { get; set; }
        public string LNDefaultUserId { get; set; }
        public Nullable<int> RespJobTitlecode { get; set; }
    }
}

