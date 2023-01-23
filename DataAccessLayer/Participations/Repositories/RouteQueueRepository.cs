using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class RouteQueueListRepository : GenericSPRepository<RouteQueueGridModel, npc_sp_par_getque_routelst_Result>, IRouteQueueListRepository
    {
        public RouteQueueListRepository() : base(ParProcNames.RouteQueueList)
        {
        }

        protected override List<RouteQueueGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_routelst_Result> spResult)
        {
            return (from a in spResult
                    select new RouteQueueGridModel
                    {
                        ContractNumber = a.contract_nbr,
                        GroupDesc = a.group_desc,
                        Participant = a.participant,
                        PartGroupTypeDesc = a.part_group_type_desc,
                        FinancialStatus = a.financial_status,
                        PriorityIndicator = a.priority == '1' ? "Yes" : "No",
                        LitigationIndicator = a.litigation == '1' ? "Yes" : "No",
                        AuditIndicator = a.audit == '1' ? "Yes" : "No",
                        PeriodEndDate = a.period,
                        DueDate = a.due_dt,
                        GracePeriod = a.grace_period,
                        Status = a.status,
                        AssigendUser = a.assigend_user,
                        ActivityComment = a.activity_comment,
                        ApproverLevel = a.approver_level,
                        DoneIndicator = a.done_ind,
                        ReworkIndicator = a.rework_ind,
                        ApproveIndicator = a.approve_ind,
                        RouteType = a.route_type,
                        ProcessWindowName = a.process_window_name,
                        PopupIndicator = a.popup_ind,
                        GroupId = a.group_id,
                        ContractId = a.contract_id,
                        RouteActivityId = a.route_activity_id,
                        RouteId = a.route_id,
                        SequenceNumber = a.seq_nbr,
                        ColorIndicator = a.color_ind,
                        RouteControlId = a.route_control_id,
                        SortIndicator = a.sort_ind,
                        SortPriorIndicator = a.sort_prior_ind,
                        PriorFlag = a.prior_flag,
                        RouteDesc = a.route_desc,
                        BoldIndicator = a.bold_ind,
                        HoldIndicator = a.hold_ind,
                        PymtSummaryExistIndicator = a.pymt_summary_exist_ind,
                        PymtSummaryFile = a.pymt_summary_file,
                        FutColor = a.FutColor,
                        CurrentActivityIndicator = a.current_activity_ind,
                        SummStmtRptIndicator = a.SummStmtRpt_Ind,
                        EmailFileName = a.email_file_name
                    }).ToList();
        }
    }

    public class RouteQueueReworkAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_rework_Result>, IRouteQueueReworkAUDRepository
    {
        public RouteQueueReworkAUDRepository() : base(ParProcNames.RouteQueueReworkUpdate)
        {
        }
    }

    public class RouteQueueRouteToSetupAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_reroute_setup_Result>, IRouteQueueRouteToSetupAUDRepository
    {
        public RouteQueueRouteToSetupAUDRepository() : base(ParProcNames.RouteQueueRouteToSetupUpdate)
        {
        }
    }

    public class RouteQueueApproveAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_approve_Result>, IRouteQueueApproveAUDRepository
    {
        public RouteQueueApproveAUDRepository() : base(ParProcNames.RouteQueueApproveUpdate)
        {
        }
    }

    public class RouteQueueReworkIncomingGroupAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updstmt_incoming_rework_Result>, IRouteQueueReworkIncomingGroupAUDRepository
    {
        public RouteQueueReworkIncomingGroupAUDRepository() : base(ParProcNames.RouteQueueReworkIncomingUpdate)
        {
        }
    }

    public class RouteQueueDoneAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_done_Result>, IRouteQueueDoneAUDRepository
    {
        public RouteQueueDoneAUDRepository() : base(ParProcNames.RouteQueueDone)
        {
        }
    }

    public class RouteQueueProcessSubmitAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_batreq_submit_Result>, IRouteQueueProcessSubmitAUDRepository
    {
        public RouteQueueProcessSubmitAUDRepository() : base(ParProcNames.RouteQueueProcessSubmitUpdate)
        {
        }
    }

    public class RouteQueueApprovalStmtListRepository : GenericSPRepository<RouteQueueApprrovalStmtEntity, npc_sp_par_getque_stmtlst_Result>, IRouteQueueApprovalStmtListRepository
    {
        public RouteQueueApprovalStmtListRepository() : base(ParProcNames.RouteQueueApprovalStmtList)
        {
        }

        protected override List<RouteQueueApprrovalStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_stmtlst_Result> spResult)
        {
            return (from a in spResult
                    select new RouteQueueApprrovalStmtEntity
                    {
                        ContractId = a.contract_id,
                        DayId = a.day_id,
                        ProcessSeqNumber = a.process_seq_nbr,
                        StmtId = a.stmt_id,
                        Nvalue = a.Nvalue,
                        BreakevenIndicator = a.breakeven_ind,
                        StmtFileIndicator = a.stmt_file_ind,
                        StmtDesc = a.stmt_desc,
                        NetGrossIndicatorValue = a.net_gross_ind,
                        ExcelFile = a.excel_file,
                        BoldIndicator = a.bold_ind,
                        ITDAmount = a.ITDAmount,
                        Ultimate = a.Ultimate,
                        ColorIndicator = a.color_ind,
                        ContractPayableAmount = a.contract_payable_amount,
                        NewFileFormat = a.new_file_format,
                        FirstBreakIndicator = a.first_break_ind == "1" ? "Yes" : "No",
                        FirstPaymentIndicator = a.first_payment_ind == "1" ? "Yes" : "No",
                        FirstStatementIndicator = a.first_statement_ind == "1" ? "Yes" : "No",
                        FirstConversionIndicator = a.first_conversion_ind == "1" ? "Yes" : "No",
                        PriorityIndicator = a.priority_ind == "1" ? "Yes" : "No",
                        LitigationIndicator = a.litigation_ind == "1" ? "Yes" : "No",
                        AuditIndicator = a.audit_ind == "1" ? "Yes" : "No",
                        ITDPartcipationAmount = a.itd_partcipation_amount,
                        ITDUltimateAmount = a.itd_ultimate_amount
                    }).ToList();
        }
    }

    public class RouteQueueUpdateIncomingStatusRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updstmt_incoming_status_Result>, IRouteQueueUpdateIncomingStatusRepository
    {
        public RouteQueueUpdateIncomingStatusRepository() : base(ParProcNames.RouteQueueUpdateIncomingStatus)
        {
        }
    }

    public class RouteQueueContractRoutingAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_apply_Result>, IRouteQueueContractRoutingAUDRepository
    {
        public RouteQueueContractRoutingAUDRepository() : base(ParProcNames.RouteQueueContractRoutingAUD)
        {
        }
    }

    public class RouteQueueUltimateAUDRepository : GenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_approve_ult_Result>, IRouteQueueUltimateAUDRepository
    {
        public RouteQueueUltimateAUDRepository() : base(ParProcNames.RouteQueueUltimateUpdate)
        {
        }
    }

    public class RouteQueueHistoricPymtCheckListRepository : GenericSPRepository<RouteQueueHistoricPymtCheckEntity, npc_sp_par_get_hist_pymt_check_details_Result>, IRouteQueueHistoricPymtCheckListRepository
    {
        public RouteQueueHistoricPymtCheckListRepository() : base(ParProcNames.RouteQueueHistoricPymtCheckDetails)
        {
        }

        protected override List<RouteQueueHistoricPymtCheckEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_hist_pymt_check_details_Result> spResult)
        {
            return (
                from a in spResult
                select new RouteQueueHistoricPymtCheckEntity
                {
                    CurrentActiveFrequency = a.curr_act_freq,
                    SumOfTotalPaymentsInHistory = a.total_pymt_sum,
                    NumberOfMonthsInHistory = a.mo_in_hist,
                    EquivalentMonthlyPayment = a.eq_monthly_pymt,
                    MonthsSinceLastPayment = a.mo_since_pymt,
                    CycleAverage = a.cycle_average,
                    TolerancePct = a.pct_tolerance,
                    PercentageTolerance = a.pct_tolerance,
                    PercentageToleranceDollarAmount = a.dollar_tolerance,
                    CurrentPayment = a.curr_pymt,
                    PercentageTolerancePassOrFail = a.pct_pass_fail,
                    MinimumPaymentFailOverrideAmount = a.min_pymt_fail_override_amt,
                    MinimumPaymentFailOverridePassOrFail = a.min_pymt_override_pass_fail,
                    HighestPaymentInHistory = a.highest_pymt_in_hist,
                    HighestPaymentPeriodEnd = a.highest_hist_pymt_period_end,
                    PaymentLessThanHighestPaymentPassOrFail = a.pymt_less_than_highest_pass_fail,
                    ParticipantHistoricPaymentCheck = a.hist_pymt_check_pass_fail
                }).ToList();
        }
    }

}