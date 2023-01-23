using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IProductDetailRepository : IGenericSPRepository<ProductGridModel, npc_sp_com_getprd_product_Result> { }
    public interface IProductSearchDetailRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_com_getprd_productsel_Result> { }
    public interface IProductSearchAdditionalDetailRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_com_getprd_productres_detail_Result> { }
    public interface IProductDetailUpdateRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_com_updprd_proddtl_Result> { }
    public interface IProductTitleRepository : IGenericSPRepository<ProductDetail, npc_sp_com_get_product_product_title_Result> { }
    public interface IProductGuildCompleteStatusRepository : IGenericSPRepository<ProductGuildCompleteStatus, npc_sp_res_get_product_guild_completed_status_Result> { }

}