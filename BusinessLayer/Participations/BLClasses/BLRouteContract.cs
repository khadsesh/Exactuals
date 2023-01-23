using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLRouteContract : IBLRouteContract
    {
        private readonly IRouteContractListRepository _RouteContractListRepo;
        public BLRouteContract(IRouteContractListRepository RouteContractListRepo)
        {
            _RouteContractListRepo = RouteContractListRepo;
        }

        public List<RouteContractGridModel> GetRecordList(RouteContractEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RouteContractGridModel> ModelData = _RouteContractListRepo.GetSPData(new
            {
                @Ppart_dept_cd = searchContext.DeptCode,
                @Pday_id = searchContext.DayId,
                @Pcontract_group_id = searchContext.GroupId,
                @Proute_id = searchContext.RouteCode,
                @Presp_dept_cd = searchContext.RespDeptCode,
                @Presp_job_title_cd = searchContext.JobCategoryCode,
                @Pinitial_status_cd = searchContext.StatusCode,
                @Passigned_to_userid = searchContext.AssignedUserId,
                @Ppriority_ind = searchContext.Priority == true ? 1 : 0,
                @Paudit_ind = searchContext.Audit == true ? 1 : 0,
                @Plitigation_ind = searchContext.Litigation == true ? 1 : 0,
                @Pfinancial_status_cd = searchContext.FinancialStatusCode,
                @POTS_ind = searchContext.OtsIndicator == true ? 1 : 0,
                @Ppart_group_type_cd = searchContext.PartGroupTypeCode
            }, true, message);
            return ModelData.EntityList;
        }
    }

    public class BLRouteContractReassign : IBLRouteContractReassign
    {
        private readonly IRouteContractReassignDetailRepository _RouteContractReassignDeatilRepo;
        private readonly IRouteContractReassignListRepository _RouteContractReassignListRepo;
        private readonly IRouteContractReassignAUDRepository _RouteContractReassignAUDRepo;
        private readonly IRouteContractReassignProcessIndicatorRepository _RouteContractReassignProcessIndicatorRepo;

        public BLRouteContractReassign(IRouteContractReassignDetailRepository RouteContractReassignDeatilRepo, IRouteContractReassignListRepository RouteContractReassignListRepo, IRouteContractReassignAUDRepository RouteContractReassignAUDRepo,
            IRouteContractReassignProcessIndicatorRepository RouteContractReassignProcessIndicatorRepo
            )
        {
            _RouteContractReassignDeatilRepo = RouteContractReassignDeatilRepo;
            _RouteContractReassignListRepo = RouteContractReassignListRepo;
            _RouteContractReassignAUDRepo = RouteContractReassignAUDRepo;
            _RouteContractReassignProcessIndicatorRepo = RouteContractReassignProcessIndicatorRepo;
        }

        public List<RouteContractReassignEntity> GetRecordList(RouteContractReassignEntity searchContext, ExceptionMessage message)
        {
            return _RouteContractReassignListRepo.GetSPData(new { @Proute_id = searchContext.RouteId, @Proute_control_id = searchContext.RouteControlId }, false, message).EntityList;

        }
        public RouteContractReassignEntity GetRecordDetail(RouteContractReassignEntity searchContext, ExceptionMessage message)
        {
            RouteContractReassignEntity ModelData = new RouteContractReassignEntity();
            switch (searchContext.Mode)
            {
                case "e":
                    MainViewModel<RouteContractReassignEntity> RouteContractReassignRoute = _RouteContractReassignDeatilRepo.GetSPData(new { @Proute_control_id = searchContext.RouteControlId }, message);
                    ModelData = RouteContractReassignRoute.EntityList != null ? RouteContractReassignRoute.EntityList.FirstOrDefault() : null;
                    break;
                case "a":
                    MainViewModel<RouteContractReassignEntity> RouteContractReassignProcessIndicator = _RouteContractReassignProcessIndicatorRepo.GetSPData(new { @route_control_str = searchContext.RouteControlId }, message);
                    ModelData = RouteContractReassignProcessIndicator.EntityList != null ? RouteContractReassignProcessIndicator.EntityList.FirstOrDefault() : null;
                    break;
                default: break;
            }
            return ModelData;
        }

        public RouteContractReassignEntity Update(RouteContractReassignEntity updatedEntity, ExceptionMessage message)
        {
            return _RouteContractReassignAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Proute_control_str = updatedEntity.RouteControlId,
                @Pseq_nbr = updatedEntity.SequenceNumberString,
                @Proute_id = updatedEntity.RouteId,
                @Pdonotprocess_ind = updatedEntity.ProcessIndicator,
                @Pcurr_period_ind = updatedEntity.CurrentPeriodIndicator,
                @Pdept = updatedEntity.DepartmentString,
                @Pjob_title = updatedEntity.JobTitleString,
                @Passigned_user = updatedEntity.AssignedUserString,
            }, true, message).Entity;
        }
    }

    public class BLRouteContractAssignOTS : IBLRouteContractAssignOTS
    {
        private readonly IRouteContractAssignOTSAUDRepository _RouteContractAssignOTSAUDRepo;
        public BLRouteContractAssignOTS(IRouteContractAssignOTSAUDRepository RouteContractAssignOTSAUDRepo)
        {
            _RouteContractAssignOTSAUDRepo = RouteContractAssignOTSAUDRepo;
        }

        public RouteContractAssignOTSEntity Update(RouteContractAssignOTSEntity updatedEntity, ExceptionMessage message)
        {
            return _RouteContractAssignOTSAUDRepo.SaveUpdateDeleteSPData(new { @Proute_control_str = updatedEntity.RouteControlId, @Passignee_userid = updatedEntity.OtsUserValue }, true, message).Entity;
        }
    }

    public class BLRouteContractRoute : IBLRouteContractRoute
    {
        private readonly IRouteContractRouteListRepository _RouteContractRouteListRepo;
        private readonly IRouteContractRouteAUDRepository _RouteContractRouteAUDRepo;

        public BLRouteContractRoute(IRouteContractRouteListRepository RouteContractRouteListRepo, IRouteContractRouteAUDRepository RouteContractRouteAUDRepo)
        {
            _RouteContractRouteListRepo = RouteContractRouteListRepo;
            _RouteContractRouteAUDRepo = RouteContractRouteAUDRepo;
        }

        public List<RouteContractRouteEntity> GetRecordList(RouteContractRouteEntity searchContext, ExceptionMessage message)
        {
            return _RouteContractRouteListRepo.GetSPData(new { @Proute_control_id = searchContext.RouteControlId }, true, message).EntityList;

        }

        public RouteContractRouteEntity Update(RouteContractRouteEntity updatedEntity, ExceptionMessage message)
        {
            return _RouteContractRouteAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Proute_control_id = updatedEntity.RouteControlId,
                @Pnew_route_control_id = updatedEntity.NewRouteControlId,
                @Passigned_to_userid = updatedEntity.AssignedToUserId
            }, true, message).Entity;
        }
    }

    public class BLRouteContractAssignProcessMgr : IBLRouteContractAssignProcessMgr
    {
        private readonly IRouteContractAssignProcessMgrAUDRepository _RouteContractAssignProcessMgrAUDRepository;

        public BLRouteContractAssignProcessMgr(IRouteContractAssignProcessMgrAUDRepository routeContractAssignProcessMgrAUDRepository)
        {
            _RouteContractAssignProcessMgrAUDRepository = routeContractAssignProcessMgrAUDRepository;
        }

        public RouteContractEntity Update(RouteContractEntity updatedEntity, ExceptionMessage message)
        {
            return _RouteContractAssignProcessMgrAUDRepository.SaveUpdateDeleteSPData(new
            {
                @contract_id = updatedEntity.ContractId,
                @day_id = updatedEntity.DayId
            }, true, message).Entity;
        }
    }
}






























