using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ICodesGLItemRepository : IGenericSPRepository<CodesGLItemEntity, npc_sp_com_getmkt_itemcodesrchlst_Result> { }
    public interface ICodesGLItemTreeDetailRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodegllst_Result> { }
    public interface ICodesGLItemDetailRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodegldetail_Result> { }
    public interface ICodesGLItemAUDRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodegldetail_Result> { }
    public interface ICodesGLItemAssignRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglassign_Result> { }
    public interface ICodesGLItemActivityDateRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglActivityDtLst_Result> { }
    public interface ICodesGLItemActivityDateAUDRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglActivityDtLst_Result> { }
    public interface ICodesGLItemMoveToAUDRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglmove_Result> { }
    public interface ICodesGLItemUnAssignRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglunassign_Result> { }
    public interface ICodesGLItemAssignUnAssignAUDRepository : IGenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglassign_Result> { }

}
