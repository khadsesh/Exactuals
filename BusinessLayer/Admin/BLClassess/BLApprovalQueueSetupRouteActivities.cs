using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLApprovalQueueSetupRouteActivities : IBLApprovalQueueSetupRouteActivities
    {
        private readonly IApprovalQueueSetupRouteActivitiesRepository _ApprovalQueueSetupRouteActivitiesRepository;
        private readonly IApprovalQueueSetupRouteActivitiesDetailRepository _ApprovalQueueSetupRouteActivitiesDetailRepository;
        private readonly IApprovalQueueActivitiesReseqenceRepository _ApprovalQueueActivitiesReseqenceRepository;
        private readonly IApprovalQueueActivitiesAssignRespUserRepository _ApprovalQueueActivitiesAssignRespUserRepository;
        private readonly IApprovalQueueActivitiesAssignRespUserAUDRepository _ApprovalQueueActivitiesAssignRespUserAUDRepository;
        private readonly IApprovalQueueSetupRouteActivitiesAUDRepository _ApprovalQueueSetupRouteActivitiesAUDRepository;

        public BLApprovalQueueSetupRouteActivities(
           IApprovalQueueSetupRouteActivitiesRepository ApprovalQueueSetupRouteActivitiesRepo, IApprovalQueueSetupRouteActivitiesDetailRepository ApprovalQueueSetupRouteActivitiesDetailRepo,
           IApprovalQueueActivitiesReseqenceRepository ApprovalQueueActivitiesReseqenceRepo, IApprovalQueueActivitiesAssignRespUserRepository ApprovalQueueActivitiesAssignRespUserRepo,
           IApprovalQueueActivitiesAssignRespUserAUDRepository ApprovalQueueActivitiesAssignRespUserAUDRepository, IApprovalQueueSetupRouteActivitiesAUDRepository ApprovalQueueSetupRouteActivitiesAUDRepository)
        {
            _ApprovalQueueSetupRouteActivitiesRepository = ApprovalQueueSetupRouteActivitiesRepo;
            _ApprovalQueueSetupRouteActivitiesDetailRepository = ApprovalQueueSetupRouteActivitiesDetailRepo;
            _ApprovalQueueActivitiesReseqenceRepository = ApprovalQueueActivitiesReseqenceRepo;
            _ApprovalQueueActivitiesAssignRespUserRepository = ApprovalQueueActivitiesAssignRespUserRepo;
            _ApprovalQueueActivitiesAssignRespUserAUDRepository = ApprovalQueueActivitiesAssignRespUserAUDRepository;
            _ApprovalQueueSetupRouteActivitiesAUDRepository = ApprovalQueueSetupRouteActivitiesAUDRepository;
        }

        public ApprovalQueueSetupRouteActivitiesDetail GetApprovalQueueSetupRouteActivitiesHeader(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Proute_id = SearchContext.RouteId
            };
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesRepository.GetSPData(objparams, message);
            return ModelData.EntityList[0];
        }

        public List<ApprovalQueueSetupRouteActivitiesDetail> GetApprovalQueueSetupRouteActivitiesList(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Proute_id = SearchContext.RouteId,
                @Pcall_mode = SearchContext.CallMode
            };
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesRepository.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public ApprovalQueueSetupRouteActivitiesDetail GetApprovalQueueSetupRouteActivitiesDetail(ApprovalQueueSetupRouteActivitiesEntity SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Proute_activity_id = SearchContext.RouteActivityId
            };
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList[0];
        }

        public void UpdateApprovalQueueActivitiesResequence(ApprovalQueueSetupRouteActivitiesEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ApprovalQueueSetupRouteActivitiesEntity> ModelData = _ApprovalQueueActivitiesReseqenceRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public ApprovalQueueActivitiesAssignRespUser GetApprovalQueueActivitiesAssignRespUserList(ApprovalQueueSetupRouteActivitiesEntity SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Proute_activity_id = SearchContext.RouteActivityId
            };
            MainViewModel<ApprovalQueueActivitiesAssignRespUser> ModelData = _ApprovalQueueActivitiesAssignRespUserRepository.GetSPData(objparams, message);
            return ModelData.EntityList[0];
        }

        public void UpdateApprovalQueueActivitiesAssignRespUser(ApprovalQueueActivitiesAssignRespUser updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateAssignRespUserParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ApprovalQueueActivitiesAssignRespUser> ModelData = _ApprovalQueueActivitiesAssignRespUserAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public void AddApprovalQueueSetupRouteActivities(ApprovalQueueSetupRouteActivitiesDetail updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateActivityParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public ApprovalQueueSetupRouteActivitiesDetail UpdateApprovalQueueSetupRouteActivities(ApprovalQueueSetupRouteActivitiesDetail updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateActivityParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        public ApprovalQueueSetupRouteActivitiesDetail DeleteApprovalQueueSetupRouteActivitiesEntity(ApprovalQueueSetupRouteActivitiesDetail deleteEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateActivityParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<ApprovalQueueSetupRouteActivitiesDetail> ModelData = _ApprovalQueueSetupRouteActivitiesAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(ApprovalQueueSetupRouteActivitiesEntity newEntity, char v)
        {
            object objparams = new
            {
                @Proute_id = newEntity.RouteId,
                @PStr_Seq = newEntity.StringSequence
            };
            return objparams;
        }

        private object SetSaveUpdateAssignRespUserParams(ApprovalQueueActivitiesAssignRespUser newEntity, char v)
        {
            object objparams = new
            {
                @Proute_activity_id = newEntity.RouteActivityId,
                @CP_default_userid = newEntity.CPDefaultUserId,
                @HV_default_userid = newEntity.HVDefaultUserId,
                @TH_default_userid = newEntity.THDefaultUserId,
                @TV_default_userid = newEntity.TVDefaultUserId,
                @LN_default_userid = newEntity.LNDefaultUserId,
                @resp_job_title_cd = newEntity.RespJobTitlecode
            };
            return objparams;
        }

        private object SetSaveUpdateActivityParams(ApprovalQueueSetupRouteActivitiesDetail newEntity, char v)
        {
            object objparams = new
            {
                @Proute_id = newEntity.RouteId,
                @Proute_activity_id = newEntity.RouteActivityId,
                @Pactivity_id = newEntity.ActivityId,
                @Pres_dept_cd = newEntity.RespDeptCode,
                @Pres_job_title_cd = newEntity.RespJobTitlecode,
                @Papprover_lvl = newEntity.ApproverLevelCode,
                @Pstatus_in=newEntity.InitialStatusCode,
                @Pstatus_in_progress = newEntity.StatusCodeInProgress,
                @Passigned_to_userid = newEntity.SystemUserId,
                @Papproval_limit = newEntity.ApprovalLimit,
                @PAction = v
            };
            return objparams;
        }

    }
}