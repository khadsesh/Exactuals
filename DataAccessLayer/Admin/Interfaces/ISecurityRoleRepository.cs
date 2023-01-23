using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ISecurityRoleRepository : IGenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_role_Result> { }
    public interface ISecurityRoleDetailRepository : IGenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_role_Result> { }
    public interface ISecurityRoleDetailAUDRepository : IGenericSPRepository<SecurityRoleEntity, npc_sp_com_updsec_roledetail_Result> { }
    public interface ISecurityRoleAssignRepository : IGenericSPRepository<SecurityRoleEntity, npc_sp_com_getsec_roleassign_Result> { }
    public interface ISecurityRoleAssignAUDRepository: IGenericSPRepository<SecurityRoleEntity, npc_sp_com_updsec_roleassign_Result>{ }






}


