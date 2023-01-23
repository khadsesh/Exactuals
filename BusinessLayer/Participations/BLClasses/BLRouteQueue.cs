using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLRouteQueue : IBLRouteQueue
    {
        private readonly IRouteQueueListRepository _RouteQueueListRepo;
        private readonly IRouteQueueReworkAUDRepository _RouteQueueReworkAUDRepo;
        private readonly IRouteQueueRouteToSetupAUDRepository _RouteQueueRouteToSetupAUDRepo;
        private readonly IRouteQueueApproveAUDRepository _RouteQueueApproveAUDRepo;
        private readonly IRouteQueueReworkIncomingGroupAUDRepository _RouteQueueReworkIncomingGroupAUDRepo;
        private readonly IRouteQueueDoneAUDRepository _RouteQueueDoneAUDRepo;
        private readonly IRouteQueueProcessSubmitAUDRepository _RouteQueueProcessSubmitAUDRepo;
        private readonly IRouteQueueApprovalStmtListRepository _RouteQueueApprovalStmtListRepo;
        private readonly IRouteApprovalContractStatusRepository _RouteApprovalContractStatusRepo;
        private readonly IRouteQueueUpdateIncomingStatusRepository _RouteQueueUpdateIncomingStatusRepo;
        private readonly IRouteQueueContractRoutingAUDRepository _RouteQueueContractRoutingAUDRepo;
        private readonly IRouteQueueUltimateAUDRepository _RouteQueueUltimateAUDRepo;
        private readonly IRouteQueueHistoricPymtCheckListRepository _RouteQueueHistoricPymtCheckListRepo;

        public BLRouteQueue(IRouteQueueListRepository RouteQueueListRepo, IRouteQueueReworkAUDRepository RouteQueueReworkAUDRepo, IRouteQueueRouteToSetupAUDRepository RouteQueueRouteToSetupAUDRepo,
            IRouteQueueApproveAUDRepository RouteQueueApproveAUDRepo, IRouteQueueReworkIncomingGroupAUDRepository RouteQueueReworkIncomingGroupAUDRepo, IRouteQueueDoneAUDRepository RouteQueueDoneAUDRepo,
            IRouteQueueProcessSubmitAUDRepository RouteQueueProcessSubmitAUDRepo, IRouteQueueApprovalStmtListRepository RouteQueueApprovalStmtListRepo, IRouteApprovalContractStatusRepository RouteApprovalContractStatusRepo
            , IRouteQueueUpdateIncomingStatusRepository RouteQueueUpdateIncomingStatusRepo, IRouteQueueContractRoutingAUDRepository RouteQueueContractRoutingAUDRepo, IRouteQueueUltimateAUDRepository RouteQueueUltimateAUDRepo
            , IRouteQueueHistoricPymtCheckListRepository RouteQueueHistoricPymtCheckListRepo
            )
        {
            _RouteQueueListRepo = RouteQueueListRepo;
            _RouteQueueReworkAUDRepo = RouteQueueReworkAUDRepo;
            _RouteQueueRouteToSetupAUDRepo = RouteQueueRouteToSetupAUDRepo;
            _RouteQueueApproveAUDRepo = RouteQueueApproveAUDRepo;
            _RouteQueueReworkIncomingGroupAUDRepo = RouteQueueReworkIncomingGroupAUDRepo;
            _RouteQueueDoneAUDRepo = RouteQueueDoneAUDRepo;
            _RouteQueueProcessSubmitAUDRepo = RouteQueueProcessSubmitAUDRepo;
            _RouteQueueApprovalStmtListRepo = RouteQueueApprovalStmtListRepo;
            _RouteApprovalContractStatusRepo = RouteApprovalContractStatusRepo;
            _RouteQueueUpdateIncomingStatusRepo = RouteQueueUpdateIncomingStatusRepo;
            _RouteQueueContractRoutingAUDRepo = RouteQueueContractRoutingAUDRepo;
            _RouteQueueUltimateAUDRepo = RouteQueueUltimateAUDRepo;
            _RouteQueueHistoricPymtCheckListRepo = RouteQueueHistoricPymtCheckListRepo;
        }

        public List<RouteQueueGridModel> GetRecordList(RouteQueueEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RouteQueueGridModel> ModelData = _RouteQueueListRepo.GetSPData(new
            {
                @Pgroup_id = searchContext.GroupId,
                @Pperiod_end_dt = searchContext.PeriodEndDate,
                @Pfinancial_status_cd = searchContext.FinancialStatusCode,
                @Ppriority_ind = searchContext.Priority == true ? 1 : 0,
                @Paudit_ind = searchContext.Audit == true ? 1 : 0,
                @Plitigation_ind = searchContext.Litigation == true ? 1 : 0,
                @Psort_order = searchContext.SortOrder,
                @Pdesc_ind = searchContext.DescIndicator == true ? 1 : 0,
                @Pbackup_ind = searchContext.BackupIndicator == true ? 1 : 0,
                @Ppart_group_type_cd = searchContext.PartGroupTypeCode,
                @Pfroute = searchContext.FRoute
            }, true, message);
            return ModelData.EntityList;
        }

        public RouteQueueEntity Update(RouteQueueEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<RouteQueueEntity> updateObj = new MainViewModel<RouteQueueEntity>(message);
            switch (updateEntity.UpdateMode)
            {
                case "Rework":
                    updateObj = _RouteQueueReworkAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @user = updateEntity.RevisedBy,
                        @Preason_type_cd = updateEntity.ReasonTypeCode,
                        @Prework_desc = updateEntity.Comments
                    }, true, message);
                    break;
                case "ReworkIncoming":
                    updateObj = _RouteQueueReworkIncomingGroupAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Pcontract_id = updateEntity.ContractNumber,
                        @Pday_id = updateEntity.PeriodEndDate,
                        @Preason_type_cd = updateEntity.ReasonTypeCode,
                        @Prework_comment = updateEntity.Comments
                    }, true, message);
                    break;
                case "Approve":
                    updateObj = _RouteQueueApproveAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Puser_id = updateEntity.RevisedBy
                    }, true, message);
                    break;
                case "Ultimate":
                    updateObj = _RouteQueueUltimateAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Preason_type_cd = updateEntity.ReasonTypeCode,
                        @Prework_desc = updateEntity.Comments,
                        @Puser_id = updateEntity.RevisedBy
                    }, true, message);
                    break;
                case "Route to Setup":
                    updateObj = _RouteQueueRouteToSetupAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Preason_type_cd = updateEntity.ReasonTypeCode,
                        @Prework_desc = updateEntity.Comments,
                        @Puser_id = updateEntity.RevisedBy,
                    }, true, message);
                    break;
                case "Done":
                    updateObj = _RouteQueueDoneAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Puser_id = updateEntity.RevisedBy
                    }, true, message);
                    break;
                case "ProcessSubmit":
                    updateObj = _RouteQueueProcessSubmitAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @psch1_ind = updateEntity.Sch1Indicator == true ? 1 : 0,
                        @pchild_prod_ind = updateEntity.ChildProductIndicator == true ? 1 : 0,
                        @precon_ind = updateEntity.ReconIndicator == true ? 1 : 0,
                        @padj_ind = updateEntity.AdjustmentIndicator == true ? 1 : 0,
                        @pcalc_Stmt_ind = updateEntity.CalcStmtIndicator == true ? 1 : 0,
                        @pTempl_Analysis_ind = updateEntity.TemplAnalysisIndicator == true ? 1 : 0,
                        @pforce_recalc_ind = updateEntity.ForceRecalcIndicator == true ? 1 : 0,
                        @Pprocess_mode = updateEntity.ProcessMode,
                        @Preq_status = updateEntity.RequestStatus,
                        @Presiduals_calc_ind = updateEntity.ResidualsCalcIndicator == true ? 1 : 0,
                        @PHVactivity_calc_ind = updateEntity.HVActivityCalcIndicator == true ? 1 : 0,
                        @Pcost_recon_rpt_ind = updateEntity.CostReconRptIndicator == true ? 1 : 0,
                        @Pdrilldown_rpt_ind = updateEntity.DrilldownRptIndicator == true ? 1 : 0,
                        @PPreload_rptdata_ind = updateEntity.PreloadRptdataIndicator == true ? 1 : 0
                    }, true, message);
                    break;
                case "UpdateProcessStatus":
                    MainViewModel<RouteApprovalEntity> RouteApprovalStatsEntity = _RouteApprovalContractStatusRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Pbold_ind = updateEntity.BoldIndicatorValue
                    }, true, message);
                    break;
                case "UpdateIncomingStatus":
                    updateObj = _RouteQueueUpdateIncomingStatusRepo.SaveUpdateDeleteSPData(new
                    {
                        @Pcontract_id = updateEntity.ContractNumber,
                        @Pday_id = updateEntity.DayId,
                        @Pcalled_by = updateEntity.CalledBy,
                        @Pbutton = updateEntity.Button
                    }, message);
                    break;
                case "ContractRouting":
                    updateObj = _RouteQueueContractRoutingAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.ContractNumber,
                        @Pcontract_preparer_userid = updateEntity.ContractPreparer
                    }, true, message);
                    break;
                default: break;
            }
            return updateObj.Entity;
        }

        public List<RouteQueueApprrovalStmtEntity> GetRouteQueueApprrovalStmtList(RouteQueueApprrovalStmtEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RouteQueueApprrovalStmtEntity> ModelData = _RouteQueueApprovalStmtListRepo.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId,
                @Pday_id = searchContext.DayId,
                @Pcall_mode = searchContext.CallMode
            }, true, message);
            return ModelData.EntityList;
        }

        public RouteQueueHistoricPymtCheckEntity GetRouteQueueHistoricPymtCheckDetail(RouteQueueHistoricPymtCheckEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RouteQueueHistoricPymtCheckEntity> ModelData = _RouteQueueHistoricPymtCheckListRepo.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId,
                @Pday_id = searchContext.DayId,
            }, true, message);

            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }
}