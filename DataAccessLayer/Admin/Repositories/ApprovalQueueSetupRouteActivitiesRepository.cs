using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ApprovalQueueSetupRouteActivitiesRepository : GenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_getque_routeactivitylist_Result>, IApprovalQueueSetupRouteActivitiesRepository
    {
        public ApprovalQueueSetupRouteActivitiesRepository() : base(AdminProcNames.ApprovalQueueSetupRouteActivitiesRepository)
        {

        }

        protected override List<ApprovalQueueSetupRouteActivitiesDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getque_routeactivitylist_Result> spResult)
        {
            List<ApprovalQueueSetupRouteActivitiesDetail> objApprovalQueueSetupRouteActivitiesList = new List<ApprovalQueueSetupRouteActivitiesDetail>();

            objApprovalQueueSetupRouteActivitiesList = (from a in spResult
                                                        select new ApprovalQueueSetupRouteActivitiesDetail
                                                        {
                                                            RouteDescription = a.route_desc,
                                                            DepartmentDescription = a.dept_desc,
                                                            RouteType = a.route_type_desc,
                                                            SkillDescription = a.skill_desc,
                                                            ReviewBy = a.review_by,
                                                            SequenceNBR = a.seq_nbr,
                                                            RouteActivityId = a.route_activity_id,
                                                            ResJobTitle = a.res_job_title,
                                                            ActivityDescription = a.activity_desc,
                                                            ApprovalLevelCode = a.approval_level_cd,
                                                            InitStatus = a.init_status,
                                                            StatusInProgress = a.status_in_progress,
                                                            FullName = a.fullname,
                                                            ApprovalLimit = a.approval_limit
                                                        }).ToList();
            return objApprovalQueueSetupRouteActivitiesList;
        }
    }

    public class ApprovalQueueSetupRouteActivitiesDetailRepository : GenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_getque_routeactivitydetail_Result>, IApprovalQueueSetupRouteActivitiesDetailRepository
    {
        public ApprovalQueueSetupRouteActivitiesDetailRepository() : base(AdminProcNames.ApprovalQueueSetupRouteActivitiesDetailRepository)
        {

        }

        protected override List<ApprovalQueueSetupRouteActivitiesDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getque_routeactivitydetail_Result> spResult)
        {
            List<ApprovalQueueSetupRouteActivitiesDetail> objApprovalQueueSetupRouteActivitiesDetailist = new List<ApprovalQueueSetupRouteActivitiesDetail>();

            objApprovalQueueSetupRouteActivitiesDetailist = (from a in spResult
                                                             select new ApprovalQueueSetupRouteActivitiesDetail
                                                             {
                                                                 ActivityId = a.activity_id,
                                                                 RespDeptCode = a.resp_dept_cd,
                                                                 RespJobTitlecode = a.resp_job_title_cd,
                                                                 ApproverLevelCode = a.approver_level_cd,
                                                                 InitialStatusCode = a.initial_status_cd,
                                                                 StatusCodeInProgress = a.status_cd_in_progress,
                                                                 SystemUserId = a.system_userid,
                                                                 ApprovalLimit = a.approval_limit,
                                                                 DeptUserExistIndicator = a.dept_user_exist_ind
                                                             }).ToList();
            return objApprovalQueueSetupRouteActivitiesDetailist;
        }
    }

    public class ApprovalQueueActivitiesReseqenceRepository : GenericSPRepository<ApprovalQueueSetupRouteActivitiesEntity, npc_sp_com_updque_routeactivityseq_Result>, IApprovalQueueActivitiesReseqenceRepository
    {
        public ApprovalQueueActivitiesReseqenceRepository() : base(AdminProcNames.ApprovalQueueActivitiesReseqenceRepository)
        {

        }
    }

    public class ApprovalQueueActivitiesAssignRespUserRepository : GenericSPRepository<ApprovalQueueActivitiesAssignRespUser, npc_sp_com_getque_routeactivity_dept_user_Result>, IApprovalQueueActivitiesAssignRespUserRepository
    {
        public ApprovalQueueActivitiesAssignRespUserRepository() : base(AdminProcNames.ApprovalQueuectivitiesAssignRespUserRepository)
        {

        }

        protected override List<ApprovalQueueActivitiesAssignRespUser> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getque_routeactivity_dept_user_Result> spResult)
        {
            List<ApprovalQueueActivitiesAssignRespUser> objApprovalQueueSetupRouteActivitiesList = new List<ApprovalQueueActivitiesAssignRespUser>();

            objApprovalQueueSetupRouteActivitiesList = (from a in spResult
                                                        select new ApprovalQueueActivitiesAssignRespUser
                                                        {
                                                            RouteDescription = a.route_desc,
                                                            ActivityDescription = a.activity_desc,
                                                            ActivityDepartment = a.activity_dept,
                                                            ActivityJobTitle = a.sctivity_job_title,
                                                            JobTitleCode = a.job_title_cd,
                                                            CPDefaultUserId = a.CP_default_userid,
                                                            HVDefaultUserId = a.HV_default_userid,
                                                            THDefaultUserId = a.TH_default_userid,
                                                            TVDefaultUserId = a.TV_default_userid,
                                                            LNDefaultUserId = a.LN_default_userid
                                                        }).ToList();
            return objApprovalQueueSetupRouteActivitiesList;
        }
    }

    public class ApprovalQueueActivitiesAssignRespUserAUDRepository : GenericSPRepository<ApprovalQueueActivitiesAssignRespUser, npc_sp_com_updque_routeactivity_dept_user_Result>, IApprovalQueueActivitiesAssignRespUserAUDRepository
    {
        public ApprovalQueueActivitiesAssignRespUserAUDRepository() : base(AdminProcNames.ApprovalQueueActivitiesAssignRespUserAUDRepository)
        {
        }

    }

    public class ApprovalQueueSetupRouteActivitiesAUDRepository : GenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_updque_routeactivitydetail_Result>, IApprovalQueueSetupRouteActivitiesAUDRepository
    {
        public ApprovalQueueSetupRouteActivitiesAUDRepository() : base(AdminProcNames.ApprovalQueueSetupRouteActivitiesAUDRepository)
        {

        }

    }
}


