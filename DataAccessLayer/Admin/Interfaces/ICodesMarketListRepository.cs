using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ICodesMarketListDetailRepository : IGenericSPRepository<CodesMarketListEntity, npc_sp_com_getmkt_codedetail_Result> { }
    public interface ICodesMarketListDetailAUDRepository : IGenericSPRepository<CodesMarketListEntity, npc_sp_com_updmkt_codedetail_Result> { }
    public interface ICodesMarketListRepository : IGenericSPRepository<CodesMarketListEntity, npc_sp_com_getmkt_codelist_Result> { }

}