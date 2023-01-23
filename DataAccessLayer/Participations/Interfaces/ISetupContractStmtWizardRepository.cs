using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    #region Assign Template Repository
    public interface IStmtWizardAssignTemplateRepository : IGenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_getwiz_detail_Result> { }
    public interface IStmtWizardAssignTemplateCloneRepository : IGenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_clone_finalized_Result> { }
    public interface IStmtWizardAssignTemplateAUDRepository : IGenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_detail_Result> { }
    #endregion

    #region Gross Statement Terms Repository
    public interface IStmtWizardGrossStmtTermsRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_grslst_Result> { }
    public interface IStmtWizardGrossStmtTermsDetailRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_grsdetail_Result> { }
    public interface IStmtWizardGrossStmtTermsAUDRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_updwiz_grsdetail_Result> { }
    #endregion

    #region Net Statement Terms Repository
    public interface IStmtWizardNetStmtTermsRepository : IGenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_netlst_Result> { }
    public interface IStmtWizardNetStmtTermsDetailRepository : IGenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_netdetail_Result> { }
    public interface IStmtWizardNetStmtTermsWizardHeaderRepository : IGenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_header_Result> { }
    public interface IStmtWizardNetStmtTermsAUDRepository : IGenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_updwiz_netdetail_Result> { }
    #endregion

    #region Royalty Rate Override Repository
    public interface IStmtWizardRoyaltyRateOverrideRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideGridModel, npc_sp_par_getwiz_hvr_override_Result> { }
    public interface IStmtWizardRoyaltyRateOverrideDetailRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_assignitm_hvcateg_Result> { }
    public interface IStmtWizardRoyaltyRateOverrideAUDRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_updwiz_assignitm_hvcateg_Result> { }
    public interface IStmtWizardRoyaltyRateOverrideWizardRepository : IGenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_getwiz_royalty_override_Result> { }
    public interface IStmtWizardRoyaltyRateOverrideWizardAUDRepository : IGenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_updwiz_royalty_override_Result> { }
    #endregion

    #region Contract Stmt Repository
    public interface IStmtWizardContractStmtRepository : IGenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_getwiz_breakevenlst_Result> { }
    public interface IStmtWizardContractStmtDetailRepository : IGenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_getwiz_breakevendetail_Result> { }
    public interface IStmtWizardContractStmtAUDRepository : IGenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_updwiz_brkevndetail_Result> { }
    #endregion

    #region Participant Share Repository
    public interface IStmtWizardPartShareRepository : IGenericSPRepository<StmtWizardPartShareGridModel, npc_sp_par_getwiz_breaksharelst_Result> { }
    public interface IStmtWizardPartShareDetailRepository : IGenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_breaksharedetail_Result> { }
    public interface IStmtWizardPartShareAUDRepository : IGenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_updwiz_breaksharedetail_Result> { }
    public interface IStmtWizardPartSharePresentationTempRepository : IGenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_presentation_template_Result> { }
    #endregion

    #region Bonus Repository
    public interface IStmtWizardBonusRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_breakbonuslst_Result> { }
    public interface IStmtWizardBonusDetailRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_breakbonusdetail_Result> { }
    public interface IStmtWizardBonusAUDRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_updwiz_detail_Result> { }
    #endregion

    #region Finalize Repository
    public interface IStmtWizardFinalizeRepository : IGenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_stmtdeletion_lst_Result> { }
    public interface IStmtWizardFinalizeGenerateRepository : IGenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_generate_Result> { }
    public interface IStmtWizardFinalizeBreakevenGenerateRepository : IGenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_begenerate_Result> { }
    #endregion

    #region TV Assign Template Repository
    public interface IStmtWizardTVAssignTemplateRepository : IGenericSPRepository<StmtWizardTVAssignTemplatesEntity, npc_sp_par_getwiz_TV_detail_Result> { }
    public interface IStmtWizardTVAssignTemplateCloneRepository : IGenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_TV_clone_finalized_Result> { }
    public interface IStmtWizardTVAssignTemplateAUDRepository : IGenericSPRepository<StmtWizardTVAssignTemplatesEntity, npc_sp_par_updwiz_TV_detail_Result> { }
    #endregion

    #region TV Define Stmt Repository
    public interface IStmtWizardTVDefineStmtRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_TV_stmt_terms_Result> { }
    public interface IStmtWizardTVDefineStmtDetailRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_TV_stmt_terms_detail_Result> { }
    public interface IStmtWizardTVDefineStmtAUDRepository : IGenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_updwiz_TV_stmt_terms_detail_Result> { }
    #endregion

    #region TV Royalty Rate Override Repository
    public interface IStmtWizardTVRoyaltyRateOverrideRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideGridModel, npc_sp_par_getwiz_TV_hvr_override_Result> { }
    public interface IStmtWizardTVRoyaltyRateOverrideDetailRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_TV_assignitm_hvcateg_Result> { }
    public interface IStmtWizardTVRoyaltyRateOverrideAUDRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_updwiz_TV_assignitm_hvcateg_Result> { }
    public interface IStmtWizardTVRoyaltyRateOverrideWizardRepository : IGenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_getwiz_TV_royalty_override_Result> { }
    public interface IStmtWizardTVRoyaltyRateOverrideWizardAUDRepository : IGenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_updwiz_TV_royalty_override_Result> { }
    public interface IStmtWizardTVRoyaltyRateOverrideStmtIdRepository : IGenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_TV_template_stmtid_Result> { }
    #endregion

    #region TV Participant Share Repository
    public interface IStmtWizardTVPartShareRepository : IGenericSPRepository<StmtWizardPartShareGridModel, npc_sp_par_getwiz_tv_breaksharelst_Result> { }
    public interface IStmtWizardTVPartShareDetailRepository : IGenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_TV_breaksharedetail_Result> { }
    public interface IStmtWizardTVPartShareAUDRepository : IGenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_updwiz_tv_breaksharedetail_Result> { }
    #endregion

    #region TV Bonus Repository
    public interface IStmtWizardTVBonusRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_tv_breakbonuslst_Result> { }
    public interface IStmtWizardTVBonusDetailRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_TV_breakbonusdetail_Result> { }
    public interface IStmtWizardTVBonusAUDRepository : IGenericSPRepository<StmtWizardBonusEntity, npc_sp_par_updwiz_TV_breakbonusdetail_Result> { }
    #endregion

    #region TV Finalize Repository
    public interface IStmtWizardTVFinalizeRepository : IGenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_TV_stmtdeletion_lst_Result> { }
    public interface IStmtWizardTVFinalizeGenerateRepository : IGenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_tv_generate_Result> { }
    #endregion

    #region TV Comon Proc
    public interface IStmtWizardTVStmtsRepository : IGenericSPRepository<StmtWizardTVStmtEntity, npc_sp_par_getwiz_TV_stmts_Result> { }
    #endregion

    #region TV Assign Product
    public interface IStmtWizardTVProductAssignListRepository : IGenericSPRepository<StmtWizardTVProductAssignEntity, npc_sp_par_getwiz_TV_stmt_prodlst_Result> { }
    public interface IStmtWizardTVProductAssignRemoveRepository : IGenericSPRepository<StmtWizardTVProductAssignEntity, npc_sp_par_updwiz_TV_stmt_prodlst_Result> { }
    #endregion

    #region TV Wizard Contract Statement Repository
    public interface IStmtWizardContractStmtTVRepository : IGenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_getwiz_TV_stmts_lst_Result> { }
    public interface IStmtWizardContractStmtTVDetailRepository : IGenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_getwiz_TV_stmt_detail_Result> { }
    public interface IStmtWizardContractStmtTVAUDRepository : IGenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_updwiz_TV_stmt_detail_Result> { }
    #endregion

    #region TV Update Percent
    public interface IStmtWizardTVUpdatePercentRepository : IGenericSPRepository<StmtWizardTVUpdatePercentEntity, npc_sp_par_getwiz_TV_stmtprodpct_Result> { }
    public interface IStmtWizardTVUpdatePercentAUDRepository : IGenericSPRepository<StmtWizardTVUpdatePercentEntity, npc_sp_par_updwiz_TV_stmtprodpct_Result> { }
    #endregion

    #region TV Update Interest
    public interface IStmtWizardTVUpdateInterestDetailRepository : IGenericSPRepository<StmtWizardTVUpdateInterestEntity, npc_sp_par_getwiz_TV_stmt_interest_Result> { }
    public interface IStmtWizardTVUpdateInterestAUDRepository : IGenericSPRepository<StmtWizardTVUpdateInterestEntity, npc_sp_par_updwiz_TV_stmt_interest_item_Result> { }
    #endregion
}