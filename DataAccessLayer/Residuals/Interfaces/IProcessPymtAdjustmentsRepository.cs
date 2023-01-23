using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessPymtAdjustmentsListRepository : IGenericSPRepository<ProcessPymtAdjustmentsGridModel, npc_sp_res_getTV_pymtadjlst_Result> { }
    public interface IProcessPymtAdjustmentsDetailRepository : IGenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_pymtadjdetail_Result> { }
    public interface IProcessPymtAdjustmentsR2MGrpVerificationRepository : IGenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_r2mgroupVerified_Result> { }
    public interface IProcessPymtAdjustmentsAUDRepository : IGenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_updTV_pymtadjdetail_Result> { }
    public interface IProcessPymtAdjustmentsPeriodRepository : IGenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_pymtadjperiod_Result> { }
}
