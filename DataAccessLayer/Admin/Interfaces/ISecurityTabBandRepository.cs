using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ISecurityTabBandRepository : IGenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_wintab_Result> { }
    public interface ISecurityTabBandWindowAssignRepository : IGenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_winobjassign_Result> { }
    public interface ISecurityTabBandWindowAssignAUDRepository : IGenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_winobjassign_Result> { }


}
