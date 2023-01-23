using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    #region Processing Manager        
    public class ProMgrQueueBaseEntity : BaseEntity
    {
        public int QueueId { get; set; }
        public int PeriodId { get; set; }
        public int ProcessingOrder { get; set; }
        public int GroupId { get; set; }
        public string GroupName { get; set; }
        public string SubmitDate { get; set; }
        public string CompletedDate { get; set; }
        public bool HoldIndicator { get; set; }
        public string JobStatus { get; set; }
        public string Priority { get; set; }
        public bool CostReconIndicator { get; set; }
        public bool DrilldownIndicator { get; set; }
        public string AssignedUser { get; set; }
        public string ProcessingPeriod { get; set; }
        public string Status { get; set; }
        public string CurrentStatus { get; set; }
        public string Period { get; set; }
        public string Dependant { get; set; }
        public string ParentConGroup { get; set; }
        public int? ParentProcessingOrder { get; set; }
        public int QueueOrder { get; set; }
        public string ContractGroup { get; set; }
        public string Manager { get; set; }
        public int MaxProcessingOrder { get; set; }
        public string UpdateAction { get; set; }
        public string GridFlag { get; set; }
        public string ActionType { get; set; }
    }

    public class ProMgrProcessingQueueEntity : ProMgrQueueBaseEntity
    {
        public ProMgrQueueBaseEntity ActionEntity { get; set; }
        public ProMgrQueueBaseEntity StartStopEntity { get; set; }
        public ProMgrQueueBaseEntity MaxOrderEntity { get; set; }
    }
    
    public class ProMgrProcessingQueueHistoryEntity : BaseEntity
    {
        public string GroupName { get; set; }
        public string DayID { get; set; }
        public string ChangeDate { get; set; }
        public string Comments { get; set; }
        public string JobStatus { get; set; }
        public string ActualSubmitDate { get; set; }
        public string CompletedDate { get; set; }
        public string ContractGroup { get; set; }
        public string Period { get; set; }
        public string Status { get; set; }
        public string SystemCodeDesc { get; set; }
    }   
     

    public class RouteApprovalEntity : BaseEntity
    {
        public RouteApprovalEntity()
        {
            SubGridData = new List<RouteApprovalStmtDetail>();
        }
        public string ApprovalStatus { get; set; }
        public string Brief { get; set; }
        public string Contract { get; set; }
        public string ContractGroupDesc { get; set; }
        public decimal? CurrentPayment { get; set; }
        public string Participant { get; set; }
        public decimal? Participations { get; set; }
        public string GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public string DayIdFormtted { get; set; }
        public decimal? Ultimates { get; set; }
        public string ActivityID { get; set; }
        public string AmtExeedInd { get; set; }
        public string BoldInd { get; set; }
        public string InitialStatusCd { get; set; }
        public string ReasonTypeCd { get; set; }
        public string ReworkComment { get; set; }
        public int? RouteControlId { get; set; }
        public int? RouteId { get; set; }
        public string DueDate { get; set; }
        public string CurrentUser { get; set; }
        public string Mode { get; set; }
        public int? ReasonCode { get; set; }
        public string SelectedReason { get; set; }
        public string RejectComments { get; set; }
        public string ApproveComments { get; set; }
        public int? DeliveryRequestId { get; set; }
        public string PayeeId { get; set; }
        public string ASRRule9PassFail { get; set; }
        public string ASREmailFileName { get; set; }
        public string ASRRule9CyclePercentageMax { get; set; }
        public string Asrpassfail { get; set; }
        public string PayeeName { get; set; }
        public string FinalPackageFileName { get; set; }
        public int? GroupCommentId { get; set; }
        public string PeriodEndDate { get; set; }
        public string Status { get; set; }
        public string CommentDescription { get; set; }
        public RouteApprovalEntity RouteApprovalPDFEntity { get; set; }
        public List<RouteApprovalStmtDetail> SubGridData { get; set; }
        public string ReworkDescription { get; set; }
        public Boolean CheckIndicator { get; set; }
        public string StatusRouteIds { get; set; }
        public string ApproveUltExcRouteIds { get; set; }
        public string ApproveUltRouteIds { get; set; }
        public string ApprovalRouteIds { get; set; }
        public string RouteControlIdFinal { get; set; }
        public string RejectRouteIds { get; set; }



    }
    public class RouteApprovalStmtDetail : BaseEntity
    {
        public int? stmtCount;
        public decimal? Ultimates { get; set; }
        public decimal? CurrentParticipation { get; set; }
        public decimal? ITDParticipation { get; set; }
        public int? StmtId { get; set; }
        public string FullStmtNbr { get; set; }
        public string StmtDesc { get; set; }
        public int? ContractId { get; set; }
        public string GroupId { get; set; }
        public int? DayId { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public decimal? Amount { get; set; }
    }
    #endregion

    #region Print E Statements
    public class PrintStatementCommonEntity : BaseEntity
    {
        public string StatementCode { get; set; }
        public string ContractNumber { get; set; }
        public string ReportName { get; set; }
        public int GroupId { get; set; }
        public int DayId { get; set; }
        public bool Status { get; set; }
        public string ColIndicator { get; set; }
        public string DeliveryDescription { get; set; }
        public int Count { get; set; }
        public string GroupName { get; set; }
        public string TransmitStatus { get; set; }
        public string ActionName { get; set; }
    }

    public class PrintStatementEntity : PrintStatementCommonEntity
    {
        public List<object> formatDynamicData { get; set; }
        public List<PrintStatementCommonEntity> SelectedStatement { get; set; }
        public string UserId { get; set; }
    }
    #endregion

    #region Blackout Windows
    public class BlackoutWindowsGridModelEntity : BaseEntity
    {
        public int? BlackoutId { get; set; }
        public string Description { get; set; }
        public string StartWindow { get; set; }
        public string EndWindow { get; set; }
        public string RecurrType { get; set; }
        public string Comments { get; set; }
        public string RecurRangeStartDateFormatted { get; set; }
        public string RecurRangeEndDateFormatted { get; set; }
        public string RecurStartTimeFormatted { get; set; }
        public string RecurEndTimeFormatted { get; set; }
        public Boolean RecurNoEndDate { get; set; }
        public Boolean RecurEndAfter { get; set; }
    }

    public class BlackoutWindowsDetailEntity : BlackoutWindowsGridModelEntity
    {
        public Boolean IsRecur { get; set; }
        public string SelectedRecurrTypeData { get; set; }
        public Boolean RecurWithEndDate { get; set; }
        public int? RecurEndAfterOccurences { get; set; }
        public Boolean DailyRecurDay { get; set; }
        public int? DailyRecurEveryNumberOfDays { get; set; }
        public Boolean DailyEveryWeekday { get; set; }
        public string DailyNumberOfOccurences { get; set; }
        public int? WeeklyRecurEveryNumberOfWeeks { get; set; }
        public Boolean WeeklyRecurSunday { get; set; }
        public Boolean WeeklyRecurMonday { get; set; }
        public Boolean WeeklyRecurTuesday { get; set; }
        public Boolean WeeklyRecurWednesday { get; set; }
        public Boolean WeeklyRecurThursday { get; set; }
        public Boolean WeeklyRecurFriday { get; set; }
        public Boolean WeeklyRecurSaturday { get; set; }
        public string WeeklyNumberOfOccurrences { get; set; }
        public Boolean MonthlyRecurThe { get; set; }
        public int? MonthlyRecurDayOfEvery { get; set; }
        public int? MonthlyRecurDayMonths { get; set; }
        public string MonthlyRecurDay { get; set; }
        public int? MonthlyRecurTheOrdinals { get; set; }
        public int? MonthlyRecurTheWeek { get; set; }
        public int? MonthlyRecurTheofEveryMonths { get; set; }
        public string MonthlyNumberOfOccurrences { get; set; }
        public Boolean YearlyRecurEvery { get; set; }
        public int? YearlyRecurEveryMonth { get; set; }
        public int? YearlyRecurDayOfMonth { get; set; }
        public Boolean YearlyRecurThe { get; set; }
        public int? YearlyRecurTheOrdinals { get; set; }
        public int? YearlyRecurTheWeek { get; set; }
        public int? YearlyRecurTheMonth { get; set; }
        public string NumberOfYearlyOccurrences { get; set; }
    }
    #endregion

    #region Contract Group Priority
    public class ContractGroupPriorityEntity : BaseEntity
    {
        public bool Isfiltered { get; set; }
        public int Id { get; set; }
        public int GroupId { get; set; }
        public string ContractGroup { get; set; }
        public int PriorityId { get; set; }
        public string PriorityCodeSearch { get; set; }
        public string PriorityCode { get; set; }
        public string Frequency { get; set; }
        public int DaysDue { get; set; }
        public string ReviewManager { get; set; }
        public int ProcessingTime { get; set; }
        public int GroupPriorityId { get; set; }
    }
    #endregion

    #region Payment Jobs
    public class PaymentJobsEntity : BaseEntity
    {
        public string SubmittedDate { get; set; }
        public string CompletedDate { get; set; }
        public string Status { get; set; }        
    }
    #endregion
}