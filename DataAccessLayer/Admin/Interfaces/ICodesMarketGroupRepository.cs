using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ICodesMarketGroupListRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grplist_Result> { }
    public interface ICodesMarketGroupRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grplistall_Result> { }
    public interface ICodesMarketGroupListDetailRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grpdetail_Result> { }
    public interface ICodesMarketGroupListDetailAUDRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_updmkt_grpdetail_Result> { }
    public interface ICodesMarketGroupAssignRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grpassign_Result> { }
    public interface ICodesMarketGroupAssignAUDRepository : IGenericSPRepository<CodesMarketGroupEntity, npc_sp_com_updmkt_grpassign_Result> { }

}