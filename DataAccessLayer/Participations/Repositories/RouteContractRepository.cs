using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class RouteContractListRepository : GenericSPRepository<RouteContractGridModel, npc_sp_par_getque_conroutelst_Result>, IRouteContractListRepository
    {
        public RouteContractListRepository() : base(ParProcNames.RouteContractList)
        {
        }

        protected override List<RouteContractGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_conroutelst_Result> spResult)
        {
            return (from a in spResult
                    select new RouteContractGridModel
                    {
                        ContractNumber = a.oblig,
                        GroupDesc = a.contract_group_desc,
                        Participant = a.sname,
                        PartGroupTypeDesc = a.part_group_type_desc,
                        FinancialStatus = a.financial_status,
                        Priority = a.priority,
                        Litigation = a.litigation,
                        Audit = a.audit,
                        PeriodEndDate = a.period,
                        DueDate = a.due_date,
                        GracePeriod = a.grace_period,
                        Status = a.initial_status,
                        AssigendUser = a.assignee_user,
                        ActivityComment = a.reason_desc,
                        ApproverLevel = a.approver_level,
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
                        SortIndex = a.sort_ind,
                        SortPriorIndicator = a.sort_prior_ind,
                        RouteDesc = a.route_desc,
                        EnableReassignInd = a.enable_reassign_ind,
                        EnableRouteInd = a.enable_route_ind,
                        PriorSortInd = a.prior_sort_ind,
                        OrderDueDate = a.ord_due_dt,
                        SortPriorInd = a.sort_prior_ind,
                        SortFinancialStatus = a.sort_financial_status,
                        SortAuditInd = a.sort_audit_ind,
                        JobTitleCode = a.job_title_cd,
                        DepartmentCode = a.dept_cd,
                        JobCategory = a.job_category,
                        EmailFileName = a.email_file_name
                    }).ToList();
        }
    }

    public class RouteContractReassignDetailRepository : GenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroutedetail_Result>, IRouteContractReassignDetailRepository
    {
        public RouteContractReassignDetailRepository() : base(ParProcNames.RouteContractReassignDetail)
        {
        }

        protected override List<RouteContractReassignEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_stmtroutedetail_Result> spResult)
        {
            return (from a in spResult
                    select new RouteContractReassignEntity
                    {
                        RouteId = a.route_id
                    }).ToList();
        }
    }

    public class RouteContractReassignListRepository : GenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroute_activity_lst_Result>, IRouteContractReassignListRepository
    {
        public RouteContractReassignListRepository() : base(ParProcNames.RouteContractReassignList)
        {
        }

        protected override List<RouteContractReassignEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_stmtroute_activity_lst_Result> spResult)
        {
            return (from a in spResult
                    select new RouteContractReassignEntity
                    {
                        RespDepartmentCode = a.resp_dept_cd,
                        RespJobTitleCode = a.resp_job_title_cd,
                        DepartmentDescription = a.dept_desc,
                        JobTitle = a.job_title,
                        AssignedToUserId = a.assigned_to_userid,
                        SequenceNumber = a.seq_nbr,
                        ActivityId = a.activity_id
                    }).ToList();
        }
    }

    public class RouteContractReassignProcessIndicatorRepository : GenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroute_processind_Result>, IRouteContractReassignProcessIndicatorRepository
    {
        public RouteContractReassignProcessIndicatorRepository() : base(ParProcNames.RouteContractReassignProcessIndicator)
        {
        }

        protected override List<RouteContractReassignEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_stmtroute_processind_Result> spResult)
        {
            return (from a in spResult
                    select new RouteContractReassignEntity
                    {
                        ProcessIndicatorString = a.do_not_process_ind
                    }).ToList();
        }
    }

    public class RouteContractReassignAUDRepository : GenericSPRepository<RouteContractReassignEntity, npc_sp_par_updque_stmtroute_apply_Result>, IRouteContractReassignAUDRepository
    {
        public RouteContractReassignAUDRepository() : base(ParProcNames.RouteContractReassignUpdate)
        {
        }
    }

    public class RouteContractAssignOTSAUDRepository : GenericSPRepository<RouteContractAssignOTSEntity, npc_sp_par_updque_OTSroute_apply_Result>, IRouteContractAssignOTSAUDRepository
    {
        public RouteContractAssignOTSAUDRepository() : base(ParProcNames.RouteContractAssignOTSUpdate)
        {
        }
    }

    public class RouteContractRouteListRepository : GenericSPRepository<RouteContractRouteEntity, npc_sp_par_getque_con_reroute_Result>, IRouteContractRouteListRepository
    {
        public RouteContractRouteListRepository() : base(ParProcNames.RouteContractRouteList)
        {
        }

        protected override List<RouteContractRouteEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_con_reroute_Result> spResult)
        {
            return (from a in spResult
                    select new RouteContractRouteEntity
                    {
                        RouteDescription = a.route_desc,
                        RouteControlId = a.route_control_id,
                        SequenceNumber = a.seq_nbr,
                        DisableActivityIndicator = a.disable_activity_ind,
                        CurrentActivityIndicator = a.current_activity_ind,
                        AssignedToUserId = a.assigned_to_userid,
                        RespDeptCode = a.resp_dept_cd,
                        RespJobTitleCode = a.resp_job_title_cd,
                        DeptCode = a.dept_cd,
                        JobTitle = a.job_title,
                        ActivityDescription = a.activity_desc,
                        Approver = a.approver,
                        InitialStatus = a.initial_status,
                        DisableAllActivitiesIndicator = a.disable_all_activities_ind
                    }).ToList();
        }
    }

    public class RouteContractRouteAUDRepository : GenericSPRepository<RouteContractRouteEntity, npc_sp_par_updque_con_reroute_Result>, IRouteContractRouteAUDRepository
    {
        public RouteContractRouteAUDRepository() : base(ParProcNames.RouteContractRouteAdd)
        {
        }
    }

    public class RouteContractAssignProcessMgrAUDRepository : GenericSPRepository<RouteContractEntity, npc_sp_par_updque_assign_grp_to_processing_manager_Result>, IRouteContractAssignProcessMgrAUDRepository
    {
        public RouteContractAssignProcessMgrAUDRepository() : base(ParProcNames.RouteContractAssignProcessMgrUpdate)
        {
        }
    }
}