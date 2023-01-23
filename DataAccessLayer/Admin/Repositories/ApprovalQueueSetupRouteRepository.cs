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
    public class ApprovalQueueSetupRouteRepository : GenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_getque_routelst_Result>, IApprovalQueueSetupRouteRepository
    {
        public ApprovalQueueSetupRouteRepository() : base(AdminProcNames.ApprovalQueueSetupRouteRepository)
        {

        }

        protected override List<ApprovalQueueSetupRouteEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getque_routelst_Result> spResult)
        {
            List<ApprovalQueueSetupRouteEntity> objApprovalQueueSetupRouteList = new List<ApprovalQueueSetupRouteEntity>();

            objApprovalQueueSetupRouteList = (from a in spResult
                                              select new ApprovalQueueSetupRouteEntity
                                              {
                                                  RouteId = a.route_id,
                                                  RouteDescription = a.route_desc,
                                                  DepartmentDescription = a.dept_desc,
                                                  RouteType = a.route_type,
                                                  SkillDescription = a.skill_desc,
                                                  ReviewBy = a.review_by,
                                                  MajorSort = a.major_sort
                                              }).ToList();
            return objApprovalQueueSetupRouteList;
        }
    }

    public class ApprovalQueueSetupRouteDetailRepository : GenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_getque_routedetail_Result>, IApprovalQueueSetupRouteDetailRepository
    {
        public ApprovalQueueSetupRouteDetailRepository() : base(AdminProcNames.ApprovalQueueSetupRouteDetailRepository)
        {

        }

        protected override List<ApprovalQueueSetupRouteEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getque_routedetail_Result> spResult)
        {
            List<ApprovalQueueSetupRouteEntity> objApprovalQueueSetupRouteList = new List<ApprovalQueueSetupRouteEntity>();

            objApprovalQueueSetupRouteList = (from a in spResult
                                              select new ApprovalQueueSetupRouteEntity
                                              {
                                                  RouteDescription = a.route_desc,
                                                  ResponsibleDepartmentCode = a.responsible_dept_cd,
                                                  RouteTypeCode = a.route_type_cd,
                                                  SkillLevelCode = a.skill_level_cd,
                                                  ReviewByCode = a.review_by
                                              }).ToList();
            return objApprovalQueueSetupRouteList;
        }
    }

    public class ApprovalQueueSetupRouteAUDlRepository : GenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_updque_routedetail_Result>, IApprovalQueueSetupRouteAUDRepository
    {
        public ApprovalQueueSetupRouteAUDlRepository() : base(AdminProcNames.ApprovalQueueSetupRouteAUDRepository)
        {

        }

    }

}
