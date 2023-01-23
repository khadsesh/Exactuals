using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ISecurityUserRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_user_Result> { }
    public interface ISecurityUserDetailRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_userdetail_Result> { }
    public interface ISecurityUserAUDRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userdetail_Result> { }
    public interface ISecurityUserSearchRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_stg_getusr_search_Result> { }
    public interface ISecurityUserAssignRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_winuserassign_Result> { }
    public interface ISecurityUserAssignAUDRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_winuserassign_Result> { }
    public interface ISecurityUserContractAssignAUDRepository: IGenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userreassignlst_Result> { }
    public interface ISecurityUserContractAssignResidualAUDRepository : IGenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userreassignlst_residuals_Result> { }


}


