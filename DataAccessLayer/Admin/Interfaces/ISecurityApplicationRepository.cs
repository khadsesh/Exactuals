using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ISecurityApplicationRepository : IGenericSPRepository<SecurityApplicationEntity, npc_sp_com_getsec_appl_Result> { }
    public interface ISecurityApplicationAUDRepository : IGenericSPRepository<SecurityApplicationEntity, npc_sp_com_updsec_winuserassign_Result> { }
}

