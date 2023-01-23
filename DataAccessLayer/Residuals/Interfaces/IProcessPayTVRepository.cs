using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessPayTVRepository : IGenericSPRepository<ProcessPayTVEntity, npc_sp_res_updTV_paytvlst_Result> { }
    public interface IProcessPayTVDetailRepository : IGenericSPRepository<ProcessPayTVEntity, npc_sp_res_getTV_paytvdetail_Result> { }
    public interface IProcessPayTVUpdateRepository : IGenericSPRepository<ProcessPayTVEntity, npc_sp_res_updTV_paytvdetail_Result> { }

    public interface IProcessPayTVSubscriberRepository : IGenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_getcon_tabsubmaint_lst_Result> { }
    public interface IProcessPayTVSubscriberDetailRepository : IGenericSPRepository<ProcessPayTVSubscriberDetailEntity, npc_sp_res_getcon_tabsubmaint_detail_Result> { }
    public interface IProcessPayTVSubscriberAUDRepository : IGenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_updcon_tabsubmaint_detail_Result> { }
    public interface IProcessPayTVSubscriberExtractRepository : IGenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_getcon_tabsubmaint_lst_extract_net_Result> { }
}