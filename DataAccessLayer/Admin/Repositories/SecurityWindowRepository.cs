using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class SecurityWindowRepository : GenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_win_Result>, ISecurityWindowRepository
    {
        public SecurityWindowRepository() : base(AdminProcNames.SecurityWindowRepository)
        {
        }

        protected override List<SecurityWindowEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_win_Result> spResult)
        {
            List<SecurityWindowEntity> obj = new List<SecurityWindowEntity>();
            obj = (from a in spResult
                   select new SecurityWindowEntity
                   {
                       WindowId = a.window_id,
                       WindowDescription = a.window_desc,
                       WindowTag = a.window_tag,
                       PageName = a.page_nm,
                       ReportDescription = a.report_desc,
                       DetailWindowId = a.detail_window_id,
                       SearchWindowId = a.search_window_id,
                       ApplicationId = a.application_id,
                       RoleId = a.role_id,
                       TabIndicator = a.tab_ind,
                       ViewIndicator = a.view_ind,
                       InsertIndicator = a.insert_ind,
                       UpdateIndicator = a.update_ind,
                       DeleteIndicator = a.delete_ind,
                       CopyIndicator = a.copy_ind,
                       ApplicationRoleId = a.application_role_id,
                       WindowTypeDesc = a.window_type_desc
                   }).ToList();
            return obj;
        }
    }

    public class SecurityWindowDetailRepository : GenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_windetail_Result>, ISecurityWindowDetailRepository
    {
        public SecurityWindowDetailRepository() : base(AdminProcNames.SecurityWindowDetailRepository)
        {
        }

        protected override List<SecurityWindowEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_windetail_Result> spResult)
        {
            List<SecurityWindowEntity> obj = new List<SecurityWindowEntity>();
            obj = (from a in spResult
                   select new SecurityWindowEntity
                   {
                       WindowId = a.window_id,
                       WindowDescription = a.window_desc,
                       WindowTag = a.window_tag,
                       PageName = a.page_nm,
                       ReportDescription = a.report_desc,
                       DetailWindowId = a.detail_window_id,
                       SearchWindowId = a.search_window_id,
                       ApplicationId = a.application_id,
                       RoleId = a.role_id,
                       TabIndicator = a.tab_ind,
                       ViewIndicator = a.view_ind,
                       InsertIndicator = a.insert_ind,
                       UpdateIndicator = a.update_ind,
                       DeleteIndicator = a.delete_ind,
                       CopyIndicator = a.copy_ind,
                       ApplicationRoleId = a.application_role_id,
                       WindowTypeDesc = a.window_type_desc,
                       WindowTypeCode = a.window_type_cd,
                       ImageFileName = a.image_file_nm,
                       SearchWindowName = a.search_win_na,
                       DetailWindowName = a.detail_win_na,
                       Createdby = a.created_by,
                       CreatedDate = a.created_dt,
                       RevisedBy = a.revised_by,
                       RevisedDate = a.revised_dt
                   }).ToList();
            return obj;
        }
    }

    public class SecurityWindowAUDRepository : GenericSPRepository<SecurityWindowEntity, npc_sp_com_updsec_windetail_Result>, ISecurityWindowAUDRepository
    {
        public SecurityWindowAUDRepository() : base(AdminProcNames.SecurityWindowAUDRepository)
        {
        }
    }

    public class SecurityWindowAssignStatusRepository : GenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_winassign_Result>, ISecurityWindowAssignStatusRepository
    {
        public SecurityWindowAssignStatusRepository() : base(AdminProcNames.SecurityWindowAssignStatusRepository)
        {
        }

        protected override List<SecurityWindowEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_winassign_Result> spResult)
        {
            List<SecurityWindowEntity> obj = new List<SecurityWindowEntity>();
            obj = (from a in spResult
                   select new SecurityWindowEntity
                   {
                       WindowId = a.window_id,
                       WindowDescription = a.window_tag + " - " + a.window_desc,
                       Status = a.Status,
                       WindowTag = a.window_tag
                   }).ToList();
            return obj;
        }
    }

    public class SecurityWindowAssignUnassignAUDRepository : GenericSPRepository<SecurityWindowEntity, npc_sp_com_updsec_winassign_Result>, ISecurityWindowAssignUnassignAUDRepository
    {
        public SecurityWindowAssignUnassignAUDRepository() : base(AdminProcNames.SecurityWindowAssignUnassignedAUDRepository)
        {
        }
    }

}
