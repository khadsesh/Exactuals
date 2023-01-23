using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{ 
    public interface IQueueUsageListRepository : IGenericSPRepository<QueueUsageGridModel, npc_sp_res_getque_usg_trigrunlst_net_Result> { }
    public interface IQueueUsageAUDRepository : IGenericSPRepository<QueueUsageEntity, npc_sp_res_updque_usg_trigrun_submit_Result> { }
    public interface IQueueUsageTriggeringRunListRepository : IGenericSPRepository<QueueUsageTriggeringRunListGridModel, npc_sp_res_getTV_usagetriggeringrundetail_Result> { }
    public interface IQueueUsageTriggeringRunDetailRepository : IGenericSPRepository<QueueUsageEntity, npc_sp_res_getTV_usagetriggeringrunnbr_Result> { }
    public interface IQueueUsageTriggeringRunAUDRepository : IGenericSPRepository<QueueUsageEntity, npc_sp_res_updTV_usagetriggeringrundetail_Result> { }
    public interface IQueueUsageMassDetailRepository : IGenericSPRepository<QueueUsageMassUpdateEntity, npc_sp_res_getTV_usage_massdetail_Result> { }
    public interface IQueueUsageMassDetailAUDRepository : IGenericSPRepository<QueueUsageEntity, npc_sp_res_updTV_usage_massdetail_Result> { }
    public interface IQueueUsageUploadUsageAUDRepository : IGenericSPRepository<QueueUsageUploadUsageEntity, npc_sp_res_updset_usage_interfaced_upload_Result> { }
    public interface IMarketSelectionSearchRepository : IGenericSPRepository<MarketSelectionEntity, npc_sp_res_getusage_mktxref_lst_Result> { }
}