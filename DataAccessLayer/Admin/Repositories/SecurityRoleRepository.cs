using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class SecurityRoleRepository : GenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_role_Result>, ISecurityRoleRepository
    {
        public SecurityRoleRepository() : base(AdminProcNames.SecurityRoleRepository)
        {
        }

        protected override List<SecurityRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_role_Result> spResult)
        {
            List<SecurityRoleEntity> objSecuirtyRoleList = new List<SecurityRoleEntity>();
            objSecuirtyRoleList = (from a in spResult
                                   select new SecurityRoleEntity
                                   {
                                      RoleId = a.role_id,
                                      RoleDescription = a.role_desc,
                                      MaskedInd = a.pii_mask_ind,
                                      Createdby = a.created_by,
                                      CreatedDate = a.created_dt,
                                      RevisedBy = a.revised_by,
                                      RevisedDate = a.revised_dt
                                   }).ToList();
            return objSecuirtyRoleList;
        }
    }

    public class SecurityRoleDetailRepository : GenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_role_Result>, ISecurityRoleDetailRepository
    {
        public SecurityRoleDetailRepository() : base(AdminProcNames.SecurityRoleRepository)
        {

        }
        protected override List<SecurityRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_role_Result> spResult)
        {
            List<SecurityRoleEntity> objSecuirtyRoleList = new List<SecurityRoleEntity>();
            objSecuirtyRoleList = (from a in spResult
                                   select new SecurityRoleEntity
                                   {
                                       RoleId = a.role_id,
                                       RoleDescription = a.role_desc,
                                       MaskedInd = a.pii_mask_ind,
                                       Createdby = a.created_by,
                                       CreatedDate = a.created_dt,
                                       RevisedBy = a.revised_by,
                                       RevisedDate = a.revised_dt
                                   }).ToList();
            return objSecuirtyRoleList;
        }

    }

    public class SecurityRoleDetailAUDRepository : GenericSPRepository<SecurityRoleEntity, npc_sp_com_updsec_roledetail_Result>, ISecurityRoleDetailAUDRepository
    {
        public SecurityRoleDetailAUDRepository()  : base(AdminProcNames.SecurityRoleDetailAUDRepository)
        {

        }
    }

    public class SecurityRoleAssignRepository : GenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_roleassign_Result>, ISecurityRoleAssignRepository
    {
        public SecurityRoleAssignRepository() : base(AdminProcNames.SecurityRoleAssignRepository)
        {

        }
        protected override List<SecurityRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_roleassign_Result> spResult)
        {
            List<SecurityRoleEntity> objSecuirtyRoleList = new List<SecurityRoleEntity>();
            objSecuirtyRoleList = (from a in spResult
                                   select new SecurityRoleEntity
                                   {
                                       RoleId = a.role_id,
                                       RoleDescription = a.role_desc,
                                       Status = a.Status
                                   }).ToList();
            return objSecuirtyRoleList;
        }
    }

    public class SecurityRoleAssignAUDRepository : GenericSPRepository<SecurityRoleEntity, npc_sp_com_updsec_roleassign_Result>, ISecurityRoleAssignAUDRepository
    {
        public SecurityRoleAssignAUDRepository() : base(AdminProcNames.SecurityRoleAssignAUDRepository)
        {

        }
    }




}
