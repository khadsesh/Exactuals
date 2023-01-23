using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;

namespace DataAccessLayer.Participations.Repositories
{
    public class AutomatedStmtReviewListRepository : GenericSPRepository<AutomatedStmtReviewRulesGridModel, npc_sp_par_asr_get_all_asr_rules_result>, IAutomatedStmtReviewListRepository
    {
        public AutomatedStmtReviewListRepository() : base(ParProcNames.AutomatedStmtReviewList)
        {

        }

        protected override List<AutomatedStmtReviewRulesGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_asr_get_all_asr_rules_result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewRulesGridModel
                    {
                        RuleId = a.rule_id,
                        ParentRuleId = a.parent_rule_id,
                        RuleNumber = a.rule_number,
                        RuleDescription = a.rule_desc,
                        RuleIncludedInd = a.rule_included_ind,
                        RuleValue = a.rule_value,
                        RuleValueRequiredInd = a.rule_value_required_ind,
                        RuleValueTypeCd = a.rule_value_type_cd,
                        RuleValueTypeDesc = a.rule_value_type_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }

    }

    public class AutomatedStmtReviewDetailRepository : GenericSPRepository<AutomatedStmtReviewRulesEntity, npc_sp_par_get_asr_rule_result>, IAutomatedStmtReviewDetailRepository
    {

        public AutomatedStmtReviewDetailRepository() : base(ParProcNames.AutomatedStmtReviewDetail)
        {

        }

        protected override List<AutomatedStmtReviewRulesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_asr_rule_result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewRulesEntity
                    {
                        RuleId = a.rule_id,
                        ParentRuleId = a.parent_rule_id,
                        RuleNumber = a.rule_number,
                        RuleDescription = a.rule_desc,
                        RuleIncludedInd = a.rule_included_ind,
                        RuleValue = a.rule_value,
                        RuleValueRequiredInd = a.rule_value_required_ind,
                        RuleValueTypeCd = a.rule_value_type_cd,
                        RuleValueTypeDesc = a.rule_value_type_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }

    }


    public class AutomatedStmtReviewAUDRepository : GenericSPRepository<AutomatedStmtReviewRulesEntity, npc_sp_par_opsc_update_contract_notes_result>, IAutomatedStmtReviewAUDRepository
    {
        public AutomatedStmtReviewAUDRepository() : base(ParProcNames.AutomatedStmtReviewAUD)
        {

        }
    }


    public class AutomatedStmtReviewExceptionListRepository : GenericSPRepository<AutomatedStmtReviewExceptionGridModel, npc_sp_par_asr_get_all_asr_rule_exception_result>, IAutomatedStmtReviewExceptionListRepository
    {
        public AutomatedStmtReviewExceptionListRepository() : base(ParProcNames.AutomatedStmtReviewExceptionList)
        {

        }

        protected override List<AutomatedStmtReviewExceptionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_asr_get_all_asr_rule_exception_result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewExceptionGridModel
                    {
                        RuleExceptionId = a.rule_exception_id,
                        GroupId = a.group_id,
                        ContractGroupIncludedInd = a.contract_group_included_ind,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        ParticipantId = a.participant_id,
                        ParticipantIncludedInd = a.participant_included_ind,
                        ParticipantName = a.participant_name,
                        RuleId = a.rule_id,
                        RuleNumber = a.rule_number,
                        RuleDescription = a.rule_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }

    }


    public class AutomatedStmtReviewExceptionDetailRepository : GenericSPRepository<AutomatedStmtReviewExceptionEntity, npc_sp_par_asr_get_asr_rule_exception_result>, IAutomatedStmtReviewExceptionDetailRepository
    {
        public AutomatedStmtReviewExceptionDetailRepository() : base(ParProcNames.AutomatedStmtReviewExceptionDetail)
        {

        }

        protected override List<AutomatedStmtReviewExceptionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_asr_get_asr_rule_exception_result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewExceptionEntity
                    {
                        RuleExceptionId = a.rule_exception_id,
                        GroupId = a.group_id,
                        ContractGroupIncludedInd = a.contract_group_included_ind,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        ParticipantId = a.participant_id,
                        ParticipantIncludedInd = a.participant_included_ind,
                        ParticipantName = a.participant_name,
                        RuleId = a.rule_id,
                        RuleNumber = a.rule_number,
                        RuleDescription = a.rule_desc,
                        RuleNumberDescription = a.rule_number + " - " + Regex.Replace(a.rule_desc, "<.*?>", string.Empty).Replace("&nbsp;", ""),
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }


    public class AutomatedStmtReviewExceptionAUDRepository : GenericSPRepository<AutomatedStmtReviewExceptionEntity, npc_sp_par_asr_updset_asr_rule_exception_result>, IAutomatedStmtReviewExceptionAUDRepository
    {
        public AutomatedStmtReviewExceptionAUDRepository() : base(ParProcNames.AutomatedStmtReviewExceptionAUD)
        {

        }
    }

    public class AutomatedStmtReviewHistoricalExceptionRepository : GenericSPRepository<AutomatedStmtReviewHistoricalExceptionEntity, npc_sp_par_asr_get_asr_rule_exception_historical_Result>, IAutomatedStmtReviewHistoricalExceptionRepository
    {
        public AutomatedStmtReviewHistoricalExceptionRepository() : base(ParProcNames.AutomatedStmtReviewHistoricalException)
        {

        }

        protected override List<AutomatedStmtReviewHistoricalExceptionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_asr_get_asr_rule_exception_historical_Result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewHistoricalExceptionEntity
                    {
                        RuleExceptionId = a.rule_exception_id,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        ParticipantId = a.participant_id,
                        ParticipantName = a.participant_name,
                        RuleId = a.rule_id,
                        RuleNumber = a.rule_number,
                        RuleDescription = Regex.Replace(a.rule_desc, "<.*?>", string.Empty).Replace("&nbsp;", ""),
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }


    public class AutomatedStmtReviewContractGroupExclusionListRepository : GenericSPRepository<AutomatedStmtReviewContractGroupExclusionGridModel, npc_sp_par_asr_get_all_asr_con_group_exclusion_Result>, IAutomatedStmtReviewContractGroupExclusionListRepository
    {
        public AutomatedStmtReviewContractGroupExclusionListRepository() : base(ParProcNames.AutomatedStmtReviewContractGroupExclusionList)
        {

        }

        protected override List<AutomatedStmtReviewContractGroupExclusionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_asr_get_all_asr_con_group_exclusion_Result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewContractGroupExclusionGridModel
                    {
                        ExclusionId = a.exclusion_id,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        FlaggedForASR = a.asr_ind == true ? "Yes" : "No",
                        PeriodStartDate = a.exclusion_period_from,
                        PeriodEndDate = a.exclusion_period_to,
                        Comments = a.comments,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class AutomatedStmtReviewContractGroupExclusionDetailRepository : GenericSPRepository<AutomatedStmtReviewContractGroupExclusionEntity, npc_sp_par_get_asr_con_group_exclusion_Result>, IAutomatedStmtReviewContractGroupExclusionDetailRepository
    {
        public AutomatedStmtReviewContractGroupExclusionDetailRepository() : base(ParProcNames.AutomatedStmtReviewContractGroupExclusionDetail)
        {

        }

        protected override List<AutomatedStmtReviewContractGroupExclusionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_asr_con_group_exclusion_Result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewContractGroupExclusionEntity
                    {
                        ExclusionId = a.exclusion_id,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        FlaggedForASR = a.asr_ind,
                        PeriodStartDate = a.exclusion_period_from,
                        PeriodStartDateFormatted = a.exclusion_period_from,
                        PeriodEndDate = a.exclusion_period_to,
                        PeriodEndDateFormatted = a.exclusion_period_to,
                        Comments = a.comments,

                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,

                        ParticipantIncludedIndicator = false,
                        ParticipantExclusionId = a.participant_exclusion_id,
                        ParticipantId = a.participant_id,
                        ParticipantName = a.participant_name,
                    }).ToList();
        }
    }

    public class AutomatedStmtReviewContractGroupExclusionAUDRepository : GenericSPRepository<AutomatedStmtReviewContractGroupExclusionEntity, npc_sp_par_asr_updset_asr_con_group_exclusion_Result>, IAutomatedStmtReviewContractGroupExclusionAUDRepository
    {
        public AutomatedStmtReviewContractGroupExclusionAUDRepository() : base(ParProcNames.AutomatedStmtReviewContractGroupExclusionAUD)
        {

        }
    }

    public class AutomatedStmtReviewListQueueListRepository : GenericSPRepository<AutomatedStmtReviewListQueueGridModel, npc_sp_par_get_asr_job_list_Result>, IAutomatedStmtReviewListQueueListRepository
    {
        public AutomatedStmtReviewListQueueListRepository() : base(ParProcNames.AutomatedStmtReviewListQueueList)
        {

        }

        protected override List<AutomatedStmtReviewListQueueGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_asr_job_list_Result> spResult)
        {
            return (from a in spResult
                    select new AutomatedStmtReviewListQueueGridModel
                    {
                        JobId = a.job_id,
                        EmailFileName = a.email_file_name,
                        FlaggedForASR = a.asr_ind,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        ContractGroupDesc = a.contract_group_desc,
                        ContractNumber = a.contract_number,
                        ParticipantName = a.participant_name,
                        DayId = a.day_id,
                        PeriodEnd = a.period_end,
                        DueDate = a.due_date,
                        ProcessingStatusCd = a.processing_status_cd,
                        ProcessingStatus = a.processing_status,
                        FailedRules = a.failed_rules,
                        ContractGroupStatus = !string.IsNullOrWhiteSpace(a.contract_group_status) ? a.contract_group_status.TrimEnd(',') : "",
                        AssignedTo = a.assigned_to,
                        PayeeName = a.payee_name,
                        PresentationStmt = a.presentation_stmt,
                        PaymentMethod = a.payment_method,
                        AutoPymtAmount = a.auto_pymt_amt,
                        StmtCalculatedAmount = a.stmt_calculated_amt,
                        StmtExcelFileName = a.stmt_excel_file_name

                    }).ToList();
        }
    }
}

