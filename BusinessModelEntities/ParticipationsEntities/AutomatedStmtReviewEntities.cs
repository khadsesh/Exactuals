using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class AutomatedStmtReviewRulesEntity : BaseEntity
    {
        public AutomatedStmtReviewRulesEntity()
        {
            childRulesList = new List<AutomatedStmtReviewRulesChildEntity>();
        }

        public int RuleId { get; set; }
        public int? ParentRuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
        public bool RuleIncludedInd { get; set; }
        public string RuleValue { get; set; }
        public bool RuleValueRequiredInd { get; set; }
        public int? RuleValueTypeCd { get; set; }
        public string RuleValueTypeDesc { get; set; }
        public List<AutomatedStmtReviewRulesChildEntity> childRulesList { get; set; }
    }

    public class AutomatedStmtReviewRulesChildEntity : BaseEntity
    {
        public int RuleId { get; set; }
        public int? ParentRuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
        public bool RuleIncludedInd { get; set; }
        public string RuleValue { get; set; }
        public bool RuleValueRequiredInd { get; set; }
        public int? RuleValueTypeCd { get; set; }
        public string RuleValueTypeDesc { get; set; }
    }

    public class AutomatedStmtReviewRulesGridModel : BaseEntity
    {
        public int RuleId { get; set; }
        public int? ParentRuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
        public bool RuleIncludedInd { get; set; }
        public string RuleValue { get; set; }
        public bool RuleValueRequiredInd { get; set; }
        public int? RuleValueTypeCd { get; set; }
        public string RuleValueTypeDesc { get; set; }
    }

    public class AutomatedStmtReviewExceptionGridModel : BaseEntity
    {
        public int RuleExceptionId { get; set; }
        public int GroupId { get; set; }
        public bool ContractGroupIncludedInd { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public int? ParticipantId { get; set; }
        public bool ParticipantIncludedInd { get; set; }
        public string ParticipantName { get; set; }
        public int RuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
    }

    public class AutomatedStmtReviewExceptionEntity : BaseEntity
    {
        public int? RuleExceptionId { get; set; }
        public int? GroupId { get; set; }
        public bool ContractGroupIncludedInd { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public int? ParticipantId { get; set; }
        public bool ParticipantIncludedInd { get; set; }
        public string ParticipantName { get; set; }
        public int? RuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
        public string RuleNumberDescription { get; set; }
        public int? StakeHolderId { get; set; }
        public int? StakeHolderRoleId { get; set; }
    }

    public class AutomatedStmtReviewContractGroupExclusionGridModel : BaseEntity
    {
        public int? ExclusionId { get; set; }
        public int? GroupId { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public string FlaggedForASR { get; set; }
        public string PeriodStartDate { get; set; }
        public string PeriodEndDate { get; set; }
        public string Comments { get; set; }
    }

    public class AutomatedStmtReviewHistoricalExceptionEntity : BaseEntity
    {
        public int? RuleExceptionId { get; set; }
        public int? GroupId { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public int? ParticipantId { get; set; }
        public string ParticipantName { get; set; }
        public int? RuleId { get; set; }
        public string RuleNumber { get; set; }
        public string RuleDescription { get; set; }
        public int? StakeHolderId { get; set; }
        public int? StakeHolderRoleId { get; set; }
    }

    public class AutomatedStmtReviewContractGroupExclusionEntity : BaseEntity
    {
        public AutomatedStmtReviewContractGroupExclusionEntity()
        {
            ParticipantEntity = new List<AutomatedStmtReviewContractGroupExclusionParticipantEntity>();
        }

        public int? ExclusionId { get; set; }
        public int? GroupId { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public string PeriodStartDate { get; set; }
        public string PeriodStartDateFormatted { get; set; }
        public string PeriodEndDate { get; set; }
        public string PeriodEndDateFormatted { get; set; }
        public string Comments { get; set; }
        public bool? ParticipantIncludedIndicator { get; set; }
        public int? ParticipantExclusionId { get; set; }
        public int? ParticipantId { get; set; }
        public string ParticipantName { get; set; }
        public List<AutomatedStmtReviewContractGroupExclusionParticipantEntity> ParticipantEntity { get; set; }
        public bool? FlaggedForASR { get; set; }
    }

    public class AutomatedStmtReviewContractGroupExclusionParticipantEntity : BaseEntity
    {
        public bool? ParticipantIncludedIndicator { get; set; }
        public int? ExclusionId { get; set; }
        public int? ParticipantExclusionId { get; set; }
        public int? ParticipantId { get; set; }
        public string ParticipantName { get; set; }
    }

    public class AutomatedStmtReviewListQueueEntity : BaseEntity
    {
        public int? GroupId { get; set; }
        public string ContractGroupName { get; set; }

        public string PeriodStartDate { get; set; }
        public string PeriodStartDateFormatted { get; set; }

        public string PeriodEndDate { get; set; }
        public string PeriodEndDateFormatted { get; set; }

        public int? ProcessStatus { get; set; }
        public string processingStatusData { get; set; }

        public string DueDate { get; set; }
        public string DueDateFormatted { get; set; }

        public int? SelectedFlaggedForASRValue { get; set; }
    }

    public class AutomatedStmtReviewListQueueGridModel : BaseEntity
    {
        public int? JobId { get; set; }
        public string EmailFilePath { get; set; }
        public string EmailFileLocation { get; set; }
        public string EmailFileName { get; set; }
        public bool? FlaggedForASR { get; set; }
        public int? GroupId { get; set; }
        public string ContractGroup { get; set; }
        public string ContractGroupDesc { get; set; }
        public string ContractNumber { get; set; }
        public string ParticipantName { get; set; }
        public int? DayId { get; set; }
        public string PeriodEnd { get; set; }
        public string DueDate { get; set; }
        public int? ProcessingStatusCd { get; set; }
        public string ProcessingStatus { get; set; }
        public string FailedRules { get; set; }
        public string ContractGroupStatus { get; set; }
        public string AssignedTo { get; set; }
        public string PayeeName { get; set; }
        public string PresentationStmt { get; set; }
        public string PaymentMethod { get; set; }
        public decimal? AutoPymtAmount { get; set; }
        public decimal? StmtCalculatedAmount { get; set; }
        public string StmtExcelFileName { get; set; }
    }
}