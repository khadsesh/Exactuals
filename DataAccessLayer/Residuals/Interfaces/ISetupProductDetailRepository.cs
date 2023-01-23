using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Stmt item hierarchy
    public interface ISetupProductDetailItemHierarchyListRepository : IGenericSPRepository<SetupProductDetailItemHierarchyTreeModel, npc_sp_res_getSetTVPrd_ItmHierLst_net_Result> { }
    public interface ISetupProductDetailItemHierIncExcDetailRepository : IGenericSPRepository<SetupProductDetailItemHierIncExcEntity, npc_sp_res_getsetTVPrd_itemIncExcDetl_Result> { }
    public interface ISetupProductDetailItemHierIncExcAUDRepository : IGenericSPRepository<SetupProductDetailItemHierIncExcEntity, npc_sp_res_updsetTVPrd_itemIncExcDetl_net_Result> { }

    public interface ISetupProductDetailItemHierAdjustmentDetailRepository : IGenericSPRepository<SetupProductDetailItemHierAdjustmentDetailEntity, npc_sp_res_getsetTVPrd_itemAdjDetl_Result> { }
    public interface ISetupProductDetailItemHierAdjustmentAUDRepository : IGenericSPRepository<SetupProductDetailItemHierAdjustmentDetailEntity, npc_sp_res_updsetTVPrd_itemAdjDetl_net_Result> { }

    public interface ISetupProductDetailItemHierItemDetailRepository : IGenericSPRepository<SetupProductDetailItemHierItemDetailEntity, npc_sp_res_getSetTVPrd_ItmHierItmDetl_Result> { }
    public interface ISetupProductDetailItemHierItemDetailAUDRepository : IGenericSPRepository<SetupProductDetailItemHierItemDetailEntity, npc_sp_res_updSetTVPrd_ItmHierItmDetl_net_Result> { }
    public interface ISetupProductDetailItemHierDefinitionDetailRepository : IGenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_getSetTVPrd_ItmHierItmDefDetl_Result> { }
    public interface ISetupProductDetailItemHierDefinitionTreeRepository : IGenericSPRepository<SetupProductDetailItemHierDefinitionTreeModel, npc_sp_res_getSetTVPrd_ItmHierGlItmLst_Result> { }
    public interface ISetupProductDetailItemHierDefinitionListRepository : IGenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_getsetTVPrd_itemlst_Result> { }
    public interface ISetupProductDetailItemHierDefinitionAUDRepository : IGenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_updSetTVPrd_ItmHierItmDefDetl_Result> { }
    public interface ISetupProductDetailItemHierProductVerionAUDRepository : IGenericSPRepository<SetupProductDetailItemHierarchyEntity, npc_sp_res_updSetTVPrd_ItmHierProdVersion_net_Result> { }
    public interface ISetupProductDetailItemHierCopyProductDetailRepository : IGenericSPRepository<SetupProductDetailItemHierCopyProductEntity, npc_sp_res_getSetTVPrd_ItmHierCopyPrdLst_Result> { }
    public interface ISetupProductDetailItemHierCopyProductAUDRepository : IGenericSPRepository<SetupProductDetailItemHierCopyProductEntity, npc_sp_res_updSetTVPrd_ItmHierCopyProd_Result> { }

    #endregion

    #region Multiple Product List
    public interface ISetupProductDetailMultiProdListRepository : IGenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_getset_multiple_product_rel_Result> { }
    public interface ISetupProductDetailMultiProdDetailRepository : IGenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_get_multiple_product_detail_Result> { }
    public interface ISetupProductDetailMultiProdAUDRepository : IGenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_getset_multiple_product_alloc_Result> { }
    #endregion

    #region Product Detail
    public interface IProductSearchDetailRepository : IGenericSPRepository<ProductDetailEntity, DataAccessLayer.Admin.DBEntities.npc_sp_com_getprd_productsel_Result> { }
    public interface IProductDetailStreamingDateRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_res_getset_prod_streamingdate_Result> { }
    public interface IProductDetailAUDRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_res_updprd_detail_Result> { }
    public interface IProductDetailStreamingDateAUDRepository : IGenericSPRepository<ProductDetailEntity, npc_sp_res_updprd_streaming_dt_Result> { }
    public interface IProductDetailAllocationExcludesListRepository : IGenericSPRepository<ProductDetailAllocationExcludesEntity, npc_sp_res_getset_proddetail_alloc_excludes_Result> { }
    #endregion

    #region Revenue Allocation
    public interface ISetupProductDetailRevAllocationListRepository : IGenericSPRepository<SetupProductDetailRevAllocationEntity, npc_sp_res_get_revenue_allocation_indicator_Result> { }
    public interface ISetupProductDetailRevAllocationAUDRepository : IGenericSPRepository<SetupProductDetailRevAllocationEntity, npc_sp_res_upd_revenue_allocation_indicator_Result> { }
    #endregion

    #region Streaming Dates 
    public interface ISetupProductDetailStreamingDatesListRepository : IGenericSPRepository<SetupProductDetailStreamingDatesEntity, npc_sp_res_getavail_streaming_dates_list_Result> { }
    #endregion

    #region Guild/Contract Setup
    public interface ISetupProductGuildContractSetupPercentageMgrRepository : IGenericSPRepository<GuildContractSetupPercentageEntity, npc_sp_res_getset_prodcontractguild_pctdetail_mgr_Result> { }
    public interface ISetupProductGuildContractSetupPercentagePrepRepository : IGenericSPRepository<GuildContractSetupPercentageEntity, npc_sp_res_getset_prodcontractguild_pctdetail_prep_Result> { }
    public interface ISetupProductGuildContractSetupCalculationRepository : IGenericSPRepository<GuildContractSetupCalculationEntity, npc_sp_res_getset_proddetail_calc_overrides_Result> { }
    public interface ISetupProductGuildContractSetupGuildStatusRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_validate_product_guilds_total_Result> { }
    public interface ISetupProductGuildContractSetupCalculationStatusRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_get_product_calc_status_Result> { }
    public interface ISetupProductGuildContractSetupR2MStatusRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_check_guild_r2m_status_Result> { }
    public interface ISetupProductGuildContractSetupWorkingTableStatusRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_get_product_talent_list_working_table_guild_status_Result> { }
    public interface ISetupProductGuildContractSetupUpdatePercentageMgrRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_updset_prodcontractguild_pctdetail_mgr_Result> { }
    public interface ISetupProductGuildContractSetupUpdatePercentagePrepRepository : IGenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_updset_prodcontractguild_pctdetail_prep_Result> { }
    #endregion

    #region Copy Setup
    public interface ISetupProductCopySetupGuildListRepository : IGenericSPRepository<SetupProductCopySetupGuildEntity, npc_sp_res_getset_prodepisodecopy_guildlst_Result> { }
    public interface ISetupProductCopySetupEpisodeListRepository : IGenericSPRepository<SetupProductCopySetupEpisodeEntity, npc_sp_res_getset_prodepisodecopy_episodelst_Result> { }
    public interface ISetupProductCopySetupAUDRepository : IGenericSPRepository<SetupProductCopySetupEntity, npc_sp_res_updset_prod_episodecopy_Result> { }
    #endregion

    #region Season - View Episodes
    public interface ISetupProductViewEpisodeListRepository : IGenericSPRepository<SetupProductViewEpisodeEntity, npc_sp_res_getset_prodepisodelst_Result> { }
    #endregion

    #region Season - Complete
    public interface ISetupProductSeasonCompleteRepository : IGenericSPRepository<SetupProductSeasonEntity, npc_sp_res_updprd_talcomplete_Result> { }
    #endregion

    #region Talent Delete
    public interface ISetupProductDeleteTalenAUDRepository : IGenericSPRepository<SetupProductDeleteTalentEntity, npc_sp_res_updprd_taldelete_Result> { }
    #endregion
}