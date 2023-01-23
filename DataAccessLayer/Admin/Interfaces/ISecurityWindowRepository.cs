using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ISecurityWindowRepository : IGenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_win_Result> { }
    public interface ISecurityWindowDetailRepository : IGenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_windetail_Result> { }
    public interface ISecurityWindowAUDRepository : IGenericSPRepository<SecurityWindowEntity, npc_sp_com_updsec_windetail_Result> { }
    public interface ISecurityWindowAssignStatusRepository : IGenericSPRepository<SecurityWindowEntity, npc_sp_com_getsec_winassign_Result> { }    
    public interface ISecurityWindowAssignUnassignAUDRepository : IGenericSPRepository<SecurityWindowEntity, npc_sp_com_updsec_winassign_Result> { }
}
