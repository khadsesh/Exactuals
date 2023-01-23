using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessHVAllocationRepository : IGenericSPRepository<ProcessHVAllocationEntity, npc_sp_res_getTV_ManAllocLst_Result> { }
    public interface IProcessHVAllocationDetailRepository : IGenericSPRepository<ProcessHVAllocationDetailEntity, npc_sp_res_getTV_ManAllocDetl_Result> { }
    public interface IProcessHVAllocationAUDRepository : IGenericSPRepository<ProcessHVAllocationEntity, npc_sp_res_updTV_ManAllocDetl_Result> { }
}
