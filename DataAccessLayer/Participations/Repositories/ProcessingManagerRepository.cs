using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Processing Manager Queue 
    public class ProMgrQueueActionRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_chk_getcells_references_Result>, IProMgrActionRepository
    {
        public ProMgrQueueActionRepository() : base(ParProcNames.ProcessingManagerActionResult, 3)
        {
        }
    }

    public class ProMgrQueueUpdateProcessingOrderRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_upd_batch_processing_order_Result>, IProMgrUpdateProcessingOrderRepository
    {
        public ProMgrQueueUpdateProcessingOrderRepository() : base(ParProcNames.ProcessingManagerUpdateProcessingOrder) { }
    }

    public class ProMgrQueueMaxProcessingOrderRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getque_max_proc_order_Result>, IProMgrMaxProcessingOrderRepository
    {
        public ProMgrQueueMaxProcessingOrderRepository() : base(ParProcNames.ProcessingManagerMaxProcessingOrder)
        {
        }
        protected override List<ProMgrProcessingQueueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getque_max_proc_order_Result> spResult)
        {
            return (from a in spResult
                    select new ProMgrProcessingQueueEntity
                    {
                        MaxProcessingOrder = a.No_column_name1
                    }).ToList();
        }
    }

    public class ProMgrQueueUpdateHoldStatusRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_upd_batch_hold_status_Result>, IProMgrQueueUpdateHoldStatusRepository
    {
        public ProMgrQueueUpdateHoldStatusRepository() : base(ParProcNames.ProcessingManagerUpdateHoldStatus) { }
    }

    public class ProMgrQueueFilteredQueueListRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getfiltered_que_lst_Result>, IProMgrQueueFilteredListRepository
    {
        public ProMgrQueueFilteredQueueListRepository() : base(ParProcNames.ProcessingManagerFilteredQueueList)
        {
        }
        protected override List<ProMgrProcessingQueueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getfiltered_que_lst_Result> spResult)
        {
            return (from a in spResult
                    select new ProMgrProcessingQueueEntity
                    {
                        QueueId = a.process_mgr_queue_id,
                        PeriodId = a.processing_mgr_period_id,
                        ProcessingOrder = a.processing_order,
                        GroupId = a.group_id,
                        GroupName = a.group_name,
                        SubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        HoldIndicator = a.hold_ind,
                        JobStatus = a.job_status1,
                        Priority = a.priority,
                        CostReconIndicator = a.cost_recon_rpt_ind,
                        DrilldownIndicator = a.drilldown_rpt_ind,
                        AssignedUser = a.assigned_user_of_next_route_step,
                        ProcessingPeriod = a.processing_period
                    }).ToList();
        }
    }

    public class ProMgrQueueBatchSubmissionRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_manage_batch_submission_Result>, IProMgrQueueBatchSubmissionRepository
    {
        public ProMgrQueueBatchSubmissionRepository() : base(ParProcNames.ProcessingManagerBatchSubmission, 1)
        {
        }
    }

    public class ProMgrQueueListRepository : GenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getque_lst_Result>, IProMgrQueueListRepository
    {
        public ProMgrQueueListRepository() : base(ParProcNames.ProcessingManagerQueueList)
        {
        }
        protected override List<ProMgrProcessingQueueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getque_lst_Result> spResult)
        {
            return (from a in spResult
                    select new ProMgrProcessingQueueEntity
                    {
                        QueueId = a.process_mgr_queue_id,
                        PeriodId = a.processing_mgr_period_id,
                        ProcessingOrder = a.processing_order,
                        GroupId = a.group_id,
                        GroupName = a.group_name,
                        SubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        HoldIndicator = a.hold_ind,
                        JobStatus = a.job_status1,
                        Priority = a.priority,
                        CostReconIndicator = a.cost_recon_rpt_ind,
                        DrilldownIndicator = a.drilldown_rpt_ind,
                        AssignedUser = a.assigned_user_of_next_route_step,
                        ProcessingPeriod = a.processing_period
                    }).ToList();
        }
    }
    #endregion

    #region Processing Manager Queue History

    public class ProMgrQueueHistListRepository : GenericSPRepository<ProMgrProcessingQueueHistoryEntity, npc_sp_pmq_get_hist_lst_Result>, IProMgrQueueHistListRepository
    {
        public ProMgrQueueHistListRepository() : base(ParProcNames.ProcessingManagerGetHistList)
        {
        }

        protected override List<ProMgrProcessingQueueHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_get_hist_lst_Result> spResult)
        {
            return (from a in spResult
                    select new ProMgrProcessingQueueHistoryEntity
                    {
                        GroupName = a.group_name,
                        ActualSubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        DayID = a.day_id,
                        ChangeDate = a.change_date,
                        JobStatus = a.job_status,
                        Comments = a.comments
                    }).ToList();
        }
    }

    public class ProMgrQueueFilteredHistListRepository : GenericSPRepository<ProMgrProcessingQueueHistoryEntity, npc_sp_pmq_getque_hist_lst_Result>, IProMgrQueueFilteredHistListRepository
    {
        public ProMgrQueueFilteredHistListRepository() : base(ParProcNames.ProcessingManagerGetQueueHistList)
        {
        }

        protected override List<ProMgrProcessingQueueHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getque_hist_lst_Result> spResult)
        {
            return (from a in spResult
                    select new ProMgrProcessingQueueHistoryEntity
                    {
                        GroupName = a.group_name,
                        ActualSubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        DayID = a.Day_id,
                        JobStatus = a.job_status,
                        Comments = a.comments
                    }).ToList();
        }
    }
    #endregion

    #region Contract Group Priority

    public class ContractGroupPriorityListRepository : GenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_getque_priority_lst_result>, IContractGroupPriorityListRepository
    {
        public ContractGroupPriorityListRepository() : base(ParProcNames.ContractGroupPriorityList)
        {
        }

        protected override List<ContractGroupPriorityEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getque_priority_lst_result> spResult)
        {
            return (from a in spResult
                    select new ContractGroupPriorityEntity
                    {
                        Id = a.id,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        PriorityId = a.priority_id,
                        PriorityCode = a.priority,
                        Frequency = a.Frequency,
                        DaysDue = a.Days_Due,
                        ReviewManager = a.Review_Manager,
                        ProcessingTime = a.Procesing_Time
                    }).ToList();
        }

    }


    public class ContractGroupPriorityFilteredListRepository : GenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_getfiltered_CGpriority_lst_result>, IContractGroupPriorityFilteredListRepository
    {
        public ContractGroupPriorityFilteredListRepository() : base(ParProcNames.ContractGroupPriorityFilteredList)
        {
        }

        protected override List<ContractGroupPriorityEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getfiltered_CGpriority_lst_result> spResult)
        {
            return (from a in spResult
                    select new ContractGroupPriorityEntity
                    {
                        Id = a.id,
                        GroupId = a.group_id,
                        ContractGroup = a.contract_group,
                        PriorityId = a.priority_id,
                        PriorityCode = a.priority,
                        Frequency = a.Frequency,
                        DaysDue = a.Days_Due,
                        ReviewManager = a.Review_Manager,
                        ProcessingTime = a.Procesing_Time
                    }).ToList();
        }

    }

    public class ContractGroupPriorityUpdateRepository : GenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_upd_contractgroup_priority_result>, IContractGroupPriorityUpdateRepository
    {
        public ContractGroupPriorityUpdateRepository() : base(ParProcNames.ContractGroupPriorityUpdate) { }
    }
    #endregion

    #region Blackout Windows
    public class BlackoutWindowsRepository : GenericSPRepository<BlackoutWindowsGridModelEntity, npc_sp_pmq_Get_Blackout_details_Result>, IBlackoutListRepository
    {
        public BlackoutWindowsRepository() : base(ParProcNames.GetBlackoutDetails)
        {
        }

        protected override List<BlackoutWindowsGridModelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_Get_Blackout_details_Result> spResult)
        {
            return (from a in spResult
                    select new BlackoutWindowsGridModelEntity
                    {
                        BlackoutId = a.blackout_id,
                        Description = a.description,
                        StartWindow = a.start_window,
                        EndWindow = a.end_window,
                        RecurrType = a.recurr_type,
                        Comments = a.comments,
                        RecurRangeStartDateFormatted = a.recur_range_start_date,
                        RecurRangeEndDateFormatted = a.recur_range_end_date,
                        RecurStartTimeFormatted = a.recur_start_time,
                        RecurEndTimeFormatted = a.recur_end_time,
                        RecurNoEndDate = a.recur_no_end_date,
                        RecurEndAfter = a.recur_end_after
                    }).ToList();
        }

    }

    public class BlackoutWindowsFilterListRepository : GenericSPRepository<BlackoutWindowsGridModelEntity, npc_sp_pmq_getfiltered_blackout_lst_Result>, IBlackoutFilterListRepository
    {
        public BlackoutWindowsFilterListRepository() : base(ParProcNames.FilterBlackoutDetails)
        {
        }

        protected override List<BlackoutWindowsGridModelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_getfiltered_blackout_lst_Result> spResult)
        {
            return (from a in spResult
                    select new BlackoutWindowsGridModelEntity
                    {
                        BlackoutId = a.blackout_id,
                        Description = a.description,
                        StartWindow = a.start_window,
                        EndWindow = a.end_window,
                        RecurrType = a.recurr_type,
                        Comments = a.comments,
                        RecurRangeStartDateFormatted = a.recur_range_start_date,
                        RecurRangeEndDateFormatted = a.recur_range_end_date,
                        RecurStartTimeFormatted = a.recur_start_time,
                        RecurEndTimeFormatted = a.recur_end_time,
                        RecurNoEndDate = a.recur_no_end_date,
                        RecurEndAfter = a.recur_end_after
                    }).ToList();
        }

    }

    public class BlackoutDetailRepository : GenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Get_Blackout_editdetails_Result>, IBlackoutDetailRepository
    {
        public BlackoutDetailRepository() : base(ParProcNames.BlackoutDetail)
        {
        }

        protected override List<BlackoutWindowsDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_Get_Blackout_editdetails_Result> spResult)
        {
            return (from a in spResult
                    select new BlackoutWindowsDetailEntity
                    {
                        BlackoutId = a.blackout_id,
                        IsRecur = a.is_recur,
                        Description = a.description,
                        StartWindow = a.start_window,
                        EndWindow = a.end_window,
                        RecurrType = a.recurr_type,
                        Comments = a.comments,
                        RecurRangeStartDateFormatted = a.recur_range_start_date,
                        RecurRangeEndDateFormatted = a.recur_range_end_date,
                        RecurStartTimeFormatted = a.recur_start_time,
                        RecurEndTimeFormatted = a.recur_end_time,
                        RecurWithEndDate = a.recur_with_end_date,
                        RecurNoEndDate = a.recur_no_end_date,
                        RecurEndAfter = a.recur_end_after,
                        RecurEndAfterOccurences = a.recur_end_after_occurences,
                        DailyRecurDay = a.daily_recur_day,
                        DailyRecurEveryNumberOfDays = a.daily_recur_every_number_of_days,
                        DailyEveryWeekday = a.daily_every_weekday,
                        DailyNumberOfOccurences = a.daily_number_of_occurences,
                        WeeklyRecurEveryNumberOfWeeks = a.weekly_recur_every_number_of_weeks,
                        WeeklyRecurSunday = a.weekly_recur_sunday,
                        WeeklyRecurMonday = a.weekly_recur_tuesday,
                        WeeklyRecurTuesday = a.weekly_recur_monday,
                        WeeklyRecurWednesday = a.weekly_recur_wednesday,
                        WeeklyRecurThursday = a.weekly_recur_thursday,
                        WeeklyRecurFriday = a.weekly_recur_friday,
                        WeeklyRecurSaturday = a.weekly_recur_saturday,
                        WeeklyNumberOfOccurrences = a.weekly_number_of_occurrences,
                        MonthlyRecurThe = a.monthly_recur_day_of_every_month,
                        MonthlyRecurDayOfEvery = a.monthly_recur_day_of_month,
                        MonthlyRecurDayMonths = a.monthly_recur_every_number_of_months,
                        MonthlyRecurDay = a.monthly_recur_freq_day_of_month,
                        MonthlyRecurTheOrdinals = a.monthly_recur_frequency_day_of_week,
                        MonthlyRecurTheWeek = a.monthly_recur_day_of_week,
                        MonthlyRecurTheofEveryMonths = a.monthly_recur_dow_every_number_of_months,
                        MonthlyNumberOfOccurrences = a.monthly_number_of_occurrences,
                        YearlyRecurEvery = a.yearly_recur_every_day_of_month,
                        YearlyRecurEveryMonth = a.yearly_recur_month,
                        YearlyRecurDayOfMonth = a.yearly_recur_day_of_month,
                        YearlyRecurThe = a.yearly_recur_freq_day_of_month,
                        YearlyRecurTheOrdinals = a.yearly_recur_frequency_day_of_week,
                        YearlyRecurTheWeek = a.yearly_recur_day_of_week,
                        YearlyRecurTheMonth = a.yearly_recur_month_of_year,
                        NumberOfYearlyOccurrences = a.number_of_yearly_occurrences,
                    }).ToList();
        }
    }

    public class BlackoutWindowsDeleteRepository : GenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Delete_Blackout_details_Result>, IBlackoutDeleteRepository
    {
        public BlackoutWindowsDeleteRepository() : base(ParProcNames.DeleteBlackoutDetails) { }
    }

    public class BlackoutWindowsEditRepository : GenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Update_Blackout_details_Result>,
        IBlackoutAddEditRepository
    {
        public BlackoutWindowsEditRepository() : base(ParProcNames.AddEditBlackoutDetails) { }
    }

    #endregion

    #region Route/Approval
    public class RouteApprovalContractSummaryDetailRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_get_contract_summary_det_Result>, IRouteApprovalContractSummaryDetailRepository
    {
        public RouteApprovalContractSummaryDetailRepository() : base(ParProcNames.RouteApprovalContractSummaryDetails)
        {
        }

        protected override List<RouteApprovalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_contract_summary_det_Result> spResult)
        {
            return (from a in spResult
                    select new RouteApprovalEntity
                    {
                        ApprovalStatus = a.ApprovalStatus,
                        Brief = a.Brief,
                        Contract = a.Contract,
                        ContractGroupDesc = a.ContractGroupDesc,
                        CurrentPayment = a.CurrentPayment,
                        Participant = a.Participant,
                        Participations = a.Participations,
                        Ultimates = a.Ultimates,
                        ActivityID = a.activity_id,
                        AmtExeedInd = a.amt_exeed_ind,
                        BoldInd = a.bold_ind,
                        ContractId = a.contract_id,
                        DayId = a.day_id,
                        DayIdFormtted = a.day_id_frmt,
                        GroupId = a.group_id,
                        InitialStatusCd = a.initial_status_cd,
                        ReasonTypeCd = a.reason_type_cd,
                        ReworkComment = a.rework_comment,
                        RouteControlId = a.route_control_id,
                        RouteId = a.route_id,
                        DueDate = a.due_date,
                        PayeeId = a.Payees,
                        ASRRule9PassFail = a.asr_hpc_pass_fail_txt,
                        ASREmailFileName = a.asr_email_file_name,
                        ASRRule9CyclePercentageMax = a.asr_rule9_cycle_percentage_max,
                        Asrpassfail = a.asr_pass_fail

                    }).ToList();
        }
    }

    public class RouteApprovalStmtDetailRepository : GenericSPRepository<RouteApprovalStmtDetail, npc_sp_par_get_stmt_details_Result>, IRouteApprovalStmtDetailRepository
    {
        public RouteApprovalStmtDetailRepository() : base(ParProcNames.RouteApprovalStmtDetails)
        {
        }

        protected override List<RouteApprovalStmtDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_stmt_details_Result> spResult)
        {
            return (from a in spResult
                    select new RouteApprovalStmtDetail
                    {
                        StmtId = a.stmt_id,
                        FullStmtNbr = a.full_stmt_nbr,
                        StmtDesc = a.stmt_desc,
                        ContractId = a.contract_id,
                        GroupId = a.contract_group_id,
                        DayId = a.day_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_Title,
                        CurrentParticipation = a.CurrentParticipation,
                        ITDParticipation = a.ITD_Participation,
                        Amount = a.amount,
                        stmtCount = a.stmtcount
                    }).ToList();
        }
    }

    public class RouteApprovalCommentsRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_getque_commentslst_Result>, IRouteApprovalCommentsRepository
    {
        public RouteApprovalCommentsRepository() : base(ParProcNames.RouteApprovalCommentsList)
        {
        }

        protected override List<RouteApprovalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_commentslst_Result> spResult)
        {
            return (from a in spResult
                    select new RouteApprovalEntity
                    {
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        Status = a.status,
                        CommentDescription = a.comment_desc
                    }).ToList();
        }
    }

    public class RouteApprovalContractStatusRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_route_status_Result>, IRouteApprovalContractStatusRepository
    {
        public RouteApprovalContractStatusRepository() : base(ParProcNames.RouteApprovalContractStatus) { }
    }

    public class RouteApprovalContractApproveRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_approve_Result>, IRouteApprovalContractApproveRepository
    {
        public RouteApprovalContractApproveRepository() : base(ParProcNames.RouteApprovalContractApprove) { }
    }

    public class RouteApprovalContractReworkRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_rework_Result>, IRouteApprovalContractReworkRepository
    {
        public RouteApprovalContractReworkRepository() : base(ParProcNames.RouteApprovalContractRework) { }
    }
    public class RouteApprovalContractApproveUltimatesRepository : GenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_approve_Result>, IRouteApprovalContractApproveUltimatesRepository
    {
        public RouteApprovalContractApproveUltimatesRepository() : base(ParProcNames.RouteApprovalApproveUltimates) { }
    }

    #endregion

    #region Print E-statement
    public class PrintStmtListRepository : GenericSPRepository<PrintStatementEntity, npc_sp_par_getrep_docwks_list_Result>, IPrintStmtListRepository
    {
        public PrintStmtListRepository() : base(ParProcNames.PrintStmtList) { }
    }

    public class PrintStmtGetStmtDeliveryTypeRepository : GenericSPRepository<PrintStatementEntity, npc_sp_par_get_stmt_delivery_type_Result>, IPrintStmtGetStmtDeliveryTypeRepository
    {
        public PrintStmtGetStmtDeliveryTypeRepository() : base(ParProcNames.PrintStmtDeliveryType, 1) { }
    }

    public class PrintStmtGetContractGrpPackageDetailsRepository : GenericSPRepository<PrintStatementEntity, npc_sp_par_get_contract_group_package_details_Result>, IPrintStmtGetContractGrpPackageDetailsRepository
    {
        public PrintStmtGetContractGrpPackageDetailsRepository() : base(ParProcNames.PrintStmtContractGrpPackageDetails) { }
    }

    public class PrintStmtUpdateESDDeliveryRequestDocRepository : GenericSPRepository<PrintStatementEntity, npc_sp_par_upd_esd_del_req_doc_Result>, IPrintStmtUpdateESDDeliveryRequestDocRepository
    {
        public PrintStmtUpdateESDDeliveryRequestDocRepository() : base(ParProcNames.PrintStmtESDDeliveryRequest) { }
    }

    public class PrintStmtGetESDDeliveryDocExistsRepository : GenericSPRepository<PrintStatementEntity, npc_sp_par_get_esd_del_doc_exists_Result>, IPrintStmtGetESDDeliveryDocExistsRepository
    {
        public PrintStmtGetESDDeliveryDocExistsRepository() : base(ParProcNames.PrintStmtESDDeliveryDocExists, 1) { }
    }
    #endregion

    #region Payment Jobs
    public class ProMgrPaymentJobsListRepository : GenericSPRepository<PaymentJobsEntity, npc_sp_pmq_get_Pymt_Job_Scrn_lst>, IPaymentJobsListRepository
    {
        public ProMgrPaymentJobsListRepository() : base(ParProcNames.PaymentJobsList)
        {
        }

        protected override List<PaymentJobsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_pmq_get_Pymt_Job_Scrn_lst> spResult)
        {
            return (from a in spResult
                    select new PaymentJobsEntity
                    {
                        SubmittedDate = a.Submitted,
                        CompletedDate = a.Completed,
                        Status = a.Status,
                    }).ToList();
        }
    }
    #endregion
}