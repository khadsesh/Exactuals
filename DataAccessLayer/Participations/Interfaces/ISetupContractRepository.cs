using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    #region Territory Hierarchy 
    public interface ISetupContractTerrHierListRepository : IGenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_getset_constmtterrlst_Result> { }   
    public interface ISetupContractTerrHierMoveToRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updcont_terrhiercm_Result> { }
    public interface ISetupContractTerrHierIdentifyNewListRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_getset_constmtterrneww_Result> { }
    public interface ISetupContractTerrHierIdentifyNewRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrassign_Result> { }
    public interface ISetupContractTerrHierMassMoveListRepository : IGenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_getset_conterrhierlst_Result> { }
    public interface ISetupContractTerrHierMassMoveRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrassign_Result> { }
    public interface ISetupContractTerrHierDetailRepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_getset_constmtterrdetail_Result> { }
    public interface ISetupContractTerrHierADURepository : IGenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrdetail_Result> { }

    #endregion

    public interface ISetupContractHierarchyRepository : IGenericSPRepository<SetupContractHierarchyTreeModel, npc_sp_par_getset_conlst_Result> { }

    #region Setup Contract Stmt Frequency
    public interface ISetupContractStmtFrequencyRepository : IGenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_getset_constmtfreqlst_Result> { }
    public interface ISetupContractStmtFrequencyDetailRepository : IGenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_getset_constmtfreqdetail_Result> { }
    public interface ISetupContractStmtFrequencyAUDRepository : IGenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_updset_constmtfreqdetail_Result> { }
    #endregion

    #region Setup Contract History
    public interface ISetupContractHistoryRepository : IGenericSPRepository<SetupContractHistoryEntity, npc_sp_par_getque_historylst_Result> { }
    public interface ISetupContractHistoryReportHeaderRepository : IGenericSPRepository<SetupContractHistoryReportHeaderEntity, npc_sp_par_getque_history_report_Result> { }
    public interface ISetupContractHistoryReportDetailRepository : IGenericSPRepository<SetupContractHistoryReportDetailEntity, npc_sp_par_getque_history_report_Result> { }
    #endregion

    #region Setup Contract Stmt Processing Order
    public interface ISetupContractStmtProcOrderRepository : IGenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_getset_constmtordrlst_Result> { }
    public interface IStmtProcOrderReseqRepository : IGenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_updset_constmtordrseq_Result> { }
    public interface IStmtProcOrderUnassignRepository : IGenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_getset_constmtordrdetail_Result> { }
    public interface IStmtProcOrderAssignRemoveRepository : IGenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_updset_constmtordrdetail_Result> { }
    #endregion

    public interface ISetupContractStmtCopyRepository : IGenericSPRepository<SetupContractStmtCopyEntity, npc_sp_par_updset_constmtdetail_Result> { }

    #region Setup Contract Comments
    public interface ISetupContractCommentsRepository : IGenericSPRepository<SetupContractCommentsEntity, npc_sp_par_getque_commentslst_Result> { }
    public interface ISetupContractCommentsDetailRepository : IGenericSPRepository<SetupContractCommentsEntity, npc_sp_par_getque_commentsDetail_Result> { }
    public interface ISetupContractCommentsAUDRepository : IGenericSPRepository<SetupContractCommentsEntity, npc_sp_par_updque_commentsDetail_Result> { }
    #endregion

    #region  Group 
    public interface ISetupContractGroupDetailRepository : IGenericSPRepository<GroupEntity, npc_sp_par_getset_congrpdetail_Result> { }
    public interface ISetupContractGroupAUDRepository : IGenericSPRepository<GroupEntity, npc_sp_par_updset_congrpdetail_Result> { }
    public interface ISetupContractRouteStatusRepository : IGenericSPRepository<ContractRouteStatus, npc_sp_par_getque_stmtstsrtchk_Result> { }
    #endregion

    #region Contract 
    public interface ISetupContractDetailRepository : IGenericSPRepository<ContractEntity, npc_sp_par_getset_condetail_Result> { }
    public interface ISetupContractAUDRepository : IGenericSPRepository<ContractEntity, npc_sp_par_updset_condetail_Result> { }
    #endregion

    #region Copy contract
    public interface ISetupContractCopyContractAUDRepository : IGenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_updset_ConCopy_Result> { }
    public interface ISetupContractCopyContractValidateRepository : IGenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_updset_ConCopy_validate_Result> { }
    public interface ISetupContractCopyToDiffrentContractValidateRepository : IGenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_updset_ConCopy_validate_Result> { }
    #endregion    

    public interface ISetupContractSnapshotRepository : IGenericSPRepository<SetupContractSnapshotEntity, npc_sp_par_getset_consnap_sectionlst_Result> { }

    public interface ISetupContractAbstractRepository : IGenericSPRepository<AbstractEntity, npc_sp_par_setUploadAbstract_Result> { }

    #region Setup Contract Override Route
    public interface ISetupContractOverrideRouteRepository : IGenericSPRepository<OverrideRouteEntity, npc_sp_par_getque_groute_info_Result> { }
    public interface ISetupContractOverrideRouteFCARepository : IGenericSPRepository<OverrideRouteEntity, npc_sp_par_updque_override_FCA_Result> { }
    public interface ISetupContractOverrideRouteACRRepository : IGenericSPRepository<OverrideRouteEntity, npc_sp_par_updque_override_ACR_Result> { }
    #endregion

    #region Setup Contract Revision 
    public interface ISetupContractRevisionDetailRepository : IGenericSPRepository<RevisionEntity, npc_sp_par_getset_conrevdetail_Result> { }
    public interface ISetupContractRevisionAUDRepository : IGenericSPRepository<RevisionEntity, npc_sp_par_updset_conrevdetail_Result> { }

    #endregion

    #region Setup Contract Payee
    public interface ISetupContractPayeeAUDRepository : IGenericSPRepository<PayeeEntity, npc_sp_par_updset_conpayeedetail_Result> { }
    public interface ISetupContractPayeeDetailRepository : IGenericSPRepository<PayeeEntity, npc_sp_par_getset_conpayeedetail_Result> { }
    #endregion

    #region Setup Contract Statement 
    public interface ISetupContractStatementAUDRepository : IGenericSPRepository<StmtEntity, npc_sp_par_updset_constmtdetail_Result> { }
    public interface ISetupContractStatementDetailRepository : IGenericSPRepository<StmtEntity, npc_sp_par_getset_constmtdetail_Result> { }
    #endregion    

    #region Setup Contract Product 
    public interface IContractProductDetailRepository : IGenericSPRepository<ContractProductEntity, npc_sp_par_getset_conproddetail_Result> { }
    public interface IContractProductUpdateDeleteRepository : IGenericSPRepository<ContractProductEntity, npc_sp_par_updset_conproddetail_Result> { }
    public interface IContractProductAssignRemoveDetailRepository : IGenericSPRepository<ProductBaseEntity, npc_sp_par_getset_conprdassign_Result> { }
    public interface IContractProductAssignRemoveRepository : IGenericSPRepository<ContractProductEntity, npc_sp_par_updset_conprdassign_Result> { }
    #endregion

    #region CCs
    public interface ICCsDetailRepository : IGenericSPRepository<CCsEntity, npc_sp_par_getset_conccdetail_Result> { }
    public interface ICCsAUDRepository : IGenericSPRepository<CCsEntity, npc_sp_par_updset_conccdetail_Result> { }
    #endregion

    #region Group Product
    public interface IGroupProductAUDRepository : IGenericSPRepository<GroupProductEntity, npc_sp_par_updset_congrpproddetail_Result> { }
    public interface IGroupProductDetailRepository : IGenericSPRepository<GroupProductEntity, npc_sp_par_getset_congrpproddetail_Result> { }
    #endregion

    #region Setup Contract BCC
    public interface IBCCAUDRepository : IGenericSPRepository<BCCEntity, npc_sp_par_updset_conbccdetail_Result> { }
    public interface IBCCDetailRepository : IGenericSPRepository<BCCEntity, npc_sp_par_getset_conbccdetail_Result> { }
    #endregion

    #region Setup Contract FSO
    public interface IFSOAUDRepository : IGenericSPRepository<FSOEntity, npc_sp_par_updset_confsodetail_Result> { }
    public interface IFSODetailRepository : IGenericSPRepository<FSOEntity, npc_sp_par_getset_confsodetail_Result> { }
    #endregion

    public interface IParticipantDetailsRepository : IGenericSPRepository<ParticipantEntity, npc_sp_par_getset_conpartdetail_Result> { }
    public interface IParticipantAUDRepository : IGenericSPRepository<ParticipantEntity, npc_sp_par_updset_conpartdetail_Result> { }
    public interface IParticipantCountFlagRepository : IGenericSPRepository<ParticipantEntity, npc_sp_par_getset_contpartflag_Result> { }
}