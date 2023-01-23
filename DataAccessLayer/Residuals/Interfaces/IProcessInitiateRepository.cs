using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessInitiateRepository : IGenericSPRepository<ProcessInitiateGridModel, npc_sp_res_getTV_procbatchlist_Result> { }
    public interface IProcessInitiateBatchDetailRepository : IGenericSPRepository<ProcessInitiateBatchDetailEntity, npc_sp_res_getTV_procbatchdetaillist_Result> { }
    public interface IProcessInitiateBatchErrorDetailRepository : IGenericSPRepository<ProcessInitiateBatchErrorDetailModel, npc_sp_res_getTV_procbatchdetailerrorlist_Result> { }
    public interface IProcessInitiatePriorityRepository : IGenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_priority_Result> { }
    public interface IProcessInitiateAddRepository : IGenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_init_Result> { }
    public interface IProcessInitiateDeleteRepository : IGenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_delete_Result> { }
    public interface IProcessInitiateProductListRepository : IGenericSPRepository<ProcessInitiateProductListEntity, npc_sp_res_getTV_procbatchdetailprodlist_net_Result> { }
    public interface IProcessInitiateProductDetailRepository : IGenericSPRepository<ProcessInitiateEntity, npc_sp_res_getprd_detail_Result> { }
}