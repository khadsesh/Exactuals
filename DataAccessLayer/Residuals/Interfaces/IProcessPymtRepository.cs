using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessPymtListRepository : IGenericSPRepository<ProcessPymtGridModel, npc_sp_res_getTV_pymtlst_Result> { }
    public interface IProcessPymtDetailRepository : IGenericSPRepository<ProcessPymtDetailGridModel, npc_sp_res_getTV_pymtdetaillst_Result> { }
    public interface IProcessPymtStatusRepository : IGenericSPRepository<ProcessPymtEntity, npc_sp_res_get_pymt_status_Result> { }
    public interface IProcessPymtRereleaseRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtrerelease_Result> { }
    public interface IProcessPymtAdjReleaseRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtadjrelease_Result> { }
    public interface IProcessPymtHoldUnholdStatusRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_get_pymt_status_net_Result> { }
    public interface IProcessPymtHoldRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymthold_net_Result> { }
    public interface IProcessPymtUnholdRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtunhold_net_Result> { }
    public interface ISetupTalentLookUpHoldRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updtal_lookup_pymthold_Result> { }
    public interface ISetupTalentLookUpUnholdRepository : IGenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updtal_lookup_pymtUnhold_Result> { }
}