using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IHomeAccessRepository : IGenericSPRepository<HomeAccessEntity, npc_sp_com_getsec_userapplid_processmgr_Result> { }
    public interface IHomeAccessChildRepository : IGenericSPRepository<HomeAccessChildEntity, npc_sp_com_gethomeaccess_processmgr_Result> { }

    public interface IWindowAccessRepository : IGenericSPRepository<WindowAccessEntity, npc_sp_com_get_winaccess_Result> { }
    public interface IWindowAccessProMgrRepository : IGenericSPRepository<WindowAccessEntity, npc_sp_com_getsec_win_processmgr_Result> { }
    public interface IUserAppRoleRepository : IGenericSPRepository<UserAppRoleEntity, npc_sp_com_getsec_userapplid_Result> { }
    public interface IWindowAccessParisRepository : IGenericSPRepository<WindowAccessEntity, npc_sp_com_getsec_win_paris_Result> { }
    public interface IWindowAccessResidualRepository : IGenericSPRepository<WindowAccessEntity, npc_sp_com_getwin_access_Result> { }
}
