using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IRulesTablesCalcFormulasListRepository : IGenericSPRepository<RulesTablesCalcFormulasGridModel, npc_sp_res_getTVtab_con_formulaLst_Result> { }
    public interface IRulesTablesCalcFormulasDetailRepository : IGenericSPRepository<RulesTablesCalcFormulasEntity, npc_sp_res_getTVtab_con_formulaDetail_Result> { }
    public interface IRulesTablesCalcFormulasAUDRepository : IGenericSPRepository<RulesTablesCalcFormulasEntity, npc_sp_res_updTVtab_con_formulaDetail_Result> { }
    public interface IRulesTablesCalcFormulasGuildListRepository : IGenericSPRepository<RulesTablesCalcFormulasGuildEntity, npc_sp_res_getTVtab_con_formulaGuildLst_Result> { }
    public interface IRulesTablesCalcFormulasMarketListRepository : IGenericSPRepository<RulesTablesCalcFormulasMarketEntity, npc_sp_res_getTVtab_con_formulaMktMtrxLst_Result> { }
    public interface IRulesTablesCalcFormulasMarketMatrixListRepository : IGenericSPRepository<RulesTablesCalcFormulasMarketEntity, npc_sp_res_getTVtab_con_formula_mktmtrx_Result> { }

    #region Time Slot Conversion
    public interface IRulesTablesTimeSlotConversionListRepository : IGenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_getTV_tabtimeslotconvlst_Result> { }
    public interface IRulesTablesTimeSlotConversionDetailRepository : IGenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_getTV_tabtimeslotconvdtl_Result> { }
    public interface IRulesTablesTimeSlotConversionAUDRepository : IGenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_updTV_tabtimeslotconvdtl_Result> { }
    #endregion

    #region Allocation Base List
    public interface IRulesTablesAllocationBaseListRepository : IGenericSPRepository<RulesTablesAllocationBaseEntity, npc_sp_res_getTV_taballocbaselst_Result> { }
    public interface IRulesTablesAllocationBaseAUDRepository : IGenericSPRepository<RulesTablesAllocationBaseListEntity, npc_sp_res_updTV_allocationBaseDtl_Result> { }
    #endregion

    #region SAP Market Format Mapping List
    public interface IRulesTablesSAPMktFmtMappingListRepository : IGenericSPRepository<RulesTablesSAPMktFmtMappingEntity, npc_sp_res_get_SAP_Market_Format_Mapping_List_Result> { }
    public interface IRulesTablesSAPMktFmtMappingAUDRepository : IGenericSPRepository<RulesTablesSAPMktFmtMappingListEntity, npc_sp_res_upd_SAP_Market_Format_Mapping_List_Result> { }
    #endregion

    #region SAP GL Account Mapping List
    public interface IRulesTablesSAPGLAccMktMappingListRepository : IGenericSPRepository<RulesTablesSAPGLAccMappingEntity, npc_sp_res_get_SAP_GL_Account_Mapping_List_Result> { }
    public interface IRulesTablesSAPGLAccMktMappingAUDRepository : IGenericSPRepository<RulesTablesSAPGLAccMappingListEntity, npc_sp_res_upd_SAP_GL_Account_Mapping_List_Result> { }
    #endregion

    #region Rules Tables Platform Maintenance
    public interface IRulesTablesPlatformMaintenanceRepository : IGenericSPRepository<RulesTablesPlatformMaintenanceGridModel, npc_sp_res_getTVtab_con_platformLst_Result> { }
    public interface IRulesTablesPlatformMaintenanceAUDRepository : IGenericSPRepository<RulesTablesPlatformMaintenanceGridModel, npc_sp_res_updTV_platformLst_Result> { }
    #endregion

    #region Rules Tables Platform Maintenance Subscriber
    public interface IRulesTablesPlatformSubscriberMaintenanceRepository : IGenericSPRepository<RulesTablesPlatformSubscriberMaintenanceGridModel, npc_sp_res_getTVtab_con_platform_subscriber_countLst_Result> { }
    public interface IRulesTablesPlatformSubscriberMaintenanceAUDRepository : IGenericSPRepository<RulesTablesPlatformSubscriberMaintenanceGridModel, npc_sp_res_updTV_platform_subscriber_count_Result> { }
    #endregion
}
