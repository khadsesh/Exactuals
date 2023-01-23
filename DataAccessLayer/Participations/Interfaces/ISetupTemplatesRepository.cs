using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface ISetupTempFeeTemplateRepository : IGenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feelst_Result> { }
    public interface ISetupTempTerrTemplateRepository : IGenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_gettemp_terrLst_Result> { }
    public interface ISetupTempTerrTemplateDetailRepository : IGenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_gettemp_terrdetail_Result> { }
    public interface ISetupTempTerrTemplateAUDRepository : IGenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_updtemp_terrdetail_Result> { }
    public interface ISetupTempTerrTemplateSaveAsRepository : IGenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_updtemp_terrsaveas_Result> { }

    public interface ISetupTempTerrTemplateTerrListRepository : IGenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_gettemp_terrhierlst_Result> { }
    public interface ISetupTempTerrTemplateTerrMoveToUpdateRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updtemp_terrhiercm_Result> { }
    public interface ISetupTempTerrTemplateTerrIdentifyNewListRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_gettemp_terrnewlst_Result> { }
    public interface ISetupTempTerrTemplateTerrIdentifyNewUpdateRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updtemp_terrnewcopy_Result> { }

    public interface ISetupTempTerrTemplateTerrDetailRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_gettemp_terrhierdetail_Result> { }
    public interface ISetupTempTerrTemplateTerrADURepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrdetail_Result> { }

    public interface ISetupTempFeeTemplateSaveAsDetailRepository: IGenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feesaveas_Result> { }
    public interface ISetupTempFeeTemplateSaveAsUpdateRepository : IGenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_updtemp_feesaveas_Result> { }
    public interface ISetupTempFeeTemplateDetailRepository : IGenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feedetail_Result> { }
    public interface ISetupTempFeeTemplateAUDRepository : IGenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_updtemp_feedetail_Result> { }

    public interface ISetupTempStmtTempWizardOrderRepository : IGenericSPRepository<SetupTempStmtTemplateWizardOrderEntity, npc_sp_par_getwiz_lst_Result> { }
    public interface ISetupTempStmtTempWizardOrderResequenceRepository : IGenericSPRepository<SetupTempStmtTemplateWizardOrderEntity, npc_sp_par_updset_wizseq_Result> { }

    public interface ISetupTempListMgmtExceptionReportListRepository : IGenericSPRepository<SetupTempListMgmtExceptionReportEntity, npc_sp_par_gettemp_chgmgr_report_Result> { }
    public interface ISetupTempListMgmtExceptionReportDetailRepository : IGenericSPRepository<SetupTempListMgmtExceptionReportEntity, npc_sp_par_gettemp_chgmgrdetail_Result> { }
    
    public interface ISetupTempTerrTemplateMgmtListRepository : IGenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrlst_Result> { }
    public interface ISetupTempTerrTemplateMgmtDetailRepository : IGenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_Result> { }
    public interface ISetupTempTerrTemplateMgmtADURepository : IGenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_updtemp_chgmgrdetail_Result> { }
    public interface ISetupTempTerrTemplateMgmtTerrListRepository : IGenericSPRepository<TerritoryShortEntity, npc_sp_par_gettemp_chgmgrdetail_terrflyoff_Result> { }
    public interface ISetupTempTerrTemplateMgmtValidateRepository : IGenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_validate_Result> { }
    public interface ISetupTempTemplateMgmtLayoutItemFlyoffRepository : IGenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_itemflyoff_Result> { }

    public interface ISetupTempListMgmtCountRepository : IGenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetaillst_count_Result> { }
    public interface ISetupTempListMgmtDetailRepository : IGenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_Result> { }
    public interface ISetupTempListMgmtListRepository : IGenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetaillst_Result> { }
    public interface ISetupTempListMgmtUpdateRepository : IGenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_updtemp_chgmgr_selection_Result> { }

    public interface ISetupTempFeeItemRepository : IGenericSPRepository<SetupTempFeeItemGridModel, npc_sp_par_gettemp_feeitemlst_Result> { }
    public interface ISetupTempFeeItemDetailRepository : IGenericSPRepository<SetupTempFeeItemEntity, npc_sp_par_gettemp_feeitemdetail_Result> { }
    public interface ISetupTempFeeItemAUDRepository : IGenericSPRepository<SetupTempFeeItemEntity, npc_sp_par_updtemp_feeitemdetail_Result> { }
}