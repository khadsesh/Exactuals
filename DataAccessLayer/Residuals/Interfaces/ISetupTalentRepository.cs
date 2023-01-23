using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface ISetupTalentListRepository : IGenericSPRepository<SetupTalentGridModel, npc_sp_res_getset_taltallst_Result> { }
    public interface ISetupTalentDetailRepository : IGenericSPRepository<SetupTalentDetailEntity, npc_sp_res_getset_taldetail_net_Result> { }
    public interface ISetupTalentCompleteDateRepository : IGenericSPRepository<SetupTalentEntity, npc_sp_res_getset_prodguildstatus_Result> { }
    public interface ISetupTalentDetailFieldDisplayRepository : IGenericSPRepository<SetupTalentDetailFieldDisplayEntity, npc_sp_res_getset_taldetailfielddisplay_net_Result> { }
    public interface ISetupTalentR2MListRepository : IGenericSPRepository<SetupTalentR2MEntity, npc_sp_res_getset_talr2mlst_Result> { }
    public interface ISetupTalentPymtOverrideListRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverrideslst_Result> { }
    public interface ISetupTalentDetailAutoCalcRepository : IGenericSPRepository<SetupTalentDetailEntity, npc_sp_res_getset_taldetailautocalc_net_Result> { }
    public interface ISetupTalentDetailGuildRepository : IGenericSPRepository<SetupTalentGridModel, npc_sp_res_getset_taldetailguild_Result> { }
    public interface ISetupTalentDetailPayeeListRepository : IGenericSPRepository<SetupTalentAdditionalDetailEntity, npc_sp_res_getset_taldetailpayeelst_net_Result> { }
    public interface ISetupTalentDetailOverrideStatusRepository : IGenericSPRepository<SetupTalentAdditionalDetailEntity, npc_sp_res_getset_taldetailoverridestatus_Result> { }
    public interface ISetupTalentPayeeListRepository : IGenericSPRepository<SetupTalentPayeeListEntity, npc_sp_res_getset_taldetailpayeedtllst_Result> { }
    public interface ISetupTalentPayeeListUpdateRepository : IGenericSPRepository<SetupTalentPayeeListEntity, npc_sp_res_updset_taldetailpayeedtllst_Result> { }
    public interface ISetupTalentDetailAUDRepository : IGenericSPRepository<SetupTalentDetailEntity, npc_sp_res_updset_taldetail_net_Result> { }
    public interface ISetupTalentDetailGetWGARepository : IGenericSPRepository<SetupTalentEntity, npc_sp_res_get_Tal_wga_flags_Result> { }
    public interface ISetupTalentDetailUpdateWGARepository : IGenericSPRepository<SetupTalentEntity, npc_sp_res_updset_wga_tal_prorata_Result> { }
    public interface ISetupTalentDetailSSNDetailRepository : IGenericSPRepository<SetupTalentDetailSSNDetailEntity, npc_sp_res_getset_taldetailtalentssnmatch_Result> { }
    public interface ISetupTalentR2MDetailListRepository : IGenericSPRepository<SetupTalentR2MEntity, npc_sp_res_getset_taldetailr2mdetaillst_Result> { }
    public interface ISetupTalentR2MAUDRepository : IGenericSPRepository<SetupTalentR2MEntity, npc_sp_res_updset_taldetailr2mdetaillst_Result> { }
    public interface ISetupTalentPayeeBeneficListRepository : IGenericSPRepository<SetupTalentPayeeBeneficGridModel, npc_sp_res_gettal_payeelst_net_Result> { }
    public interface ISetupTalentPayeeBeneficDetailRepository : IGenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_gettal_payeedetail_Result> { }
    public interface ISetupTalentPayeeBeneficTotalPercentageRepository : IGenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_gettal_payeedetail_totalpct_Result> { }
    public interface ISetupTalentPayeeBeneficAUDRepository : IGenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_updtal_payeedetail_Result> { }
    public interface ISetupTalentReportProductListRepository : IGenericSPRepository<SetupTalentReportProductGridModel, npc_sp_res_getset_talreportsel_Result> { }
    public interface ISetupTalentReportGuildListRepository : IGenericSPRepository<SetupTalentReportGuildGridModel, npc_sp_res_getset_taldetailcontractlst_Result> { }
    public interface ISetupTalentPymtOverrideDetailListRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtlrunlst_Result> { }
    public interface ISetupTalentPymtOverrideAUDRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtlrunlst_Result> { }
    public interface ISetupTalentPymtOverrideLevelDetailListRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtllevellst_Result> { }
    public interface ISetupTalentPymtOverrideLevelAUDRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtllevellst_Result> { }
    public interface ISetupTalentPymtOverrideZoneDetailListRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtlzonelst_Result> { }
    public interface ISetupTalentPymtOverrideZoneAUDRepository : IGenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtlzonelst_Result> { }
    public interface ISetupTalentAdvanceListRepository : IGenericSPRepository<SetupTalentAdvanceEntity, npc_sp_res_getset_talent_advance_Result> { }
    public interface ISetupTalentAdvanceEarnedDetailsListRepository : IGenericSPRepository<SetupTalentAdvanceDetailsEntity, npc_sp_res_get_talent_advance_earned_Result> { }
    public interface ISetupTalentAdvanceDetailsListRepository : IGenericSPRepository<SetupTalentAdvanceDetailsEntity, npc_sp_res_get_talent_advance_by_advance_id_Result> { }
    public interface ISetupTalentAdvanceExcelExportListRepository : IGenericSPRepository<SetupTalentAdvanceExcelExportEntity, npc_sp_res_getset_talent_advance_for_excel_export_Result> { }
    public interface ISetupTalentAdvanceEarnedExcelExportListRepository : IGenericSPRepository<SetupTalentAdvanceExcelExportEntity, npc_sp_res_get_talent_advance_earned_for_excel_export_Result> { }
    public interface ISetupTalentAdvanceUserRoleListRepository : IGenericSPRepository<SetupTalentAdvanceUserRoleEntity, npc_sp_com_get_user_application_role_Result> { }
    public interface ISetupTalentAdvanceAUDRepository : IGenericSPRepository<SetupTalentAdvanceEntity, npc_sp_res_upd_talent_advance_Result> { }
}
