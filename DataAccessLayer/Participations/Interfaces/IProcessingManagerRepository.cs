using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    #region Processing Manager Queue List
    public interface IProMgrActionRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_chk_getcells_references_Result> { }
    public interface IProMgrUpdateProcessingOrderRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_upd_batch_processing_order_Result> { }
    public interface IProMgrMaxProcessingOrderRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getque_max_proc_order_Result> { }
    public interface IProMgrQueueUpdateHoldStatusRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_upd_batch_hold_status_Result> { }
    public interface IProMgrQueueFilteredListRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getfiltered_que_lst_Result> { }
    public interface IProMgrQueueListRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_getque_lst_Result> { }
    public interface IProMgrQueueBatchSubmissionRepository : IGenericSPRepository<ProMgrProcessingQueueEntity, npc_sp_pmq_manage_batch_submission_Result> { }
    #endregion

    #region Processing Manager History        
    public interface IProMgrQueueHistListRepository : IGenericSPRepository<ProMgrProcessingQueueHistoryEntity, npc_sp_pmq_get_hist_lst_Result> { }
    public interface IProMgrQueueFilteredHistListRepository : IGenericSPRepository<ProMgrProcessingQueueHistoryEntity, npc_sp_pmq_getque_hist_lst_Result> { }
    #endregion

    #region Blackout Windows
    public interface IBlackoutListRepository : IGenericSPRepository<BlackoutWindowsGridModelEntity, npc_sp_pmq_Get_Blackout_details_Result> { }
    public interface IBlackoutFilterListRepository : IGenericSPRepository<BlackoutWindowsGridModelEntity, npc_sp_pmq_getfiltered_blackout_lst_Result> { }

    public interface IBlackoutDetailRepository : IGenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Get_Blackout_editdetails_Result> { }
        
    public interface IBlackoutAddEditRepository : IGenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Update_Blackout_details_Result> { }

    public interface IBlackoutDeleteRepository : IGenericSPRepository<BlackoutWindowsDetailEntity, npc_sp_pmq_Delete_Blackout_details_Result> { }

    #endregion

    #region Contract Group Priority 
    public interface IContractGroupPriorityListRepository : IGenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_getque_priority_lst_result> { }
    public interface IContractGroupPriorityFilteredListRepository : IGenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_getfiltered_CGpriority_lst_result> { }
    public interface IContractGroupPriorityUpdateRepository : IGenericSPRepository<ContractGroupPriorityEntity, npc_sp_pmq_upd_contractgroup_priority_result> { }
    #endregion

    #region Route/Approval
    public interface IRouteApprovalContractSummaryDetailRepository: IGenericSPRepository<RouteApprovalEntity, npc_sp_par_get_contract_summary_det_Result> { }
    public interface IRouteApprovalStmtDetailRepository :IGenericSPRepository<RouteApprovalStmtDetail, npc_sp_par_get_stmt_details_Result> { }
    public interface IRouteApprovalContractStatusRepository : IGenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_route_status_Result> { }
    public interface IRouteApprovalContractApproveRepository : IGenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_approve_Result> { }
    public interface IRouteApprovalContractReworkRepository : IGenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_rework_Result> { }
    public interface IRouteApprovalCommentsRepository : IGenericSPRepository<RouteApprovalEntity, npc_sp_par_getque_commentslst_Result> { }
    public interface IRouteApprovalContractApproveUltimatesRepository : IGenericSPRepository<RouteApprovalEntity, npc_sp_par_updque_conroute_approve_ult_Result> { }
    #endregion

    #region Print E-statements
    public interface IPrintStmtListRepository : IGenericSPRepository<PrintStatementEntity, npc_sp_par_getrep_docwks_list_Result> { }
    public interface IPrintStmtGetStmtDeliveryTypeRepository : IGenericSPRepository<PrintStatementEntity, npc_sp_par_get_stmt_delivery_type_Result> { }
    public interface IPrintStmtGetContractGrpPackageDetailsRepository : IGenericSPRepository<PrintStatementEntity, npc_sp_par_get_contract_group_package_details_Result> { }
    public interface IPrintStmtUpdateESDDeliveryRequestDocRepository : IGenericSPRepository<PrintStatementEntity, npc_sp_par_upd_esd_del_req_doc_Result> { }
    public interface IPrintStmtGetESDDeliveryDocExistsRepository : IGenericSPRepository<PrintStatementEntity, npc_sp_par_get_esd_del_doc_exists_Result> { }
    #endregion

    #region Payment Jobs
    public interface IPaymentJobsListRepository : IGenericSPRepository<PaymentJobsEntity, npc_sp_pmq_get_Pymt_Job_Scrn_lst> { }
    #endregion
}
