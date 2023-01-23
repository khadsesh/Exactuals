using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ICodesOtherItemRepository : IGenericSPRepository<CodesOtherItemEntity, npc_sp_com_getmkt_itemcodeothlist_Result> { }
    public interface ICodesOtherItemDetailRepository : IGenericSPRepository<CodesOtherItemEntity, npc_sp_com_getmkt_itemcodeothdetail_Result> { }
    public interface ICodesOtherItemUpdateRepository : IGenericSPRepository<CodesOtherItemEntity, npc_sp_com_updmkt_itemcodeothdetail_Result> { }
    public interface IExpressionRepository : IGenericSPRepository<CodesOtherItemEntity, sp_com_expression_Result> { }

    public interface IExpressionUpdateRepository : IGenericSPRepository<CodesOtherItemEntity, npc_sp_com_updmkt_itmexpression_Result> { }
}
