using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface ISetupAdjustmentUpdateReportRepository : IGenericSPRepository<SetupAdjustmentStmtEntity, npc_sp_par_updstmt_adjitmreport_Result> { }
    public interface ISetupAdjustmentStmtViewHierarchyRepository : IGenericSPRepository<SetupAdjustmentReportTreeModel, npc_sp_par_getstmt_viewhierlst_Result> { }
    public interface ISetupAdjustmentViewHvarRepository : IGenericSPRepository<SetupAdjustmentViewHvarEntity, npc_sp_par_HVARDetailReport_Result> { }
    public interface ISetupAdjustmentStmtViewHvarRepository : IGenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_getstmt_adjHVreport_Result> { }
    public interface ISetupAdjustmentReportRepository : IGenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_getstmt_adjreport_Result> { }

    #region Recreate Excel
    public interface IRecreateExcelDocumentRepository : IGenericSPRepository<SetupAdjustmentReportBase, npc_sp_par_updrep_build_document_worksheet_Result> { }
    public interface IRecreateExcelStmtRepository : IGenericSPRepository<SetupAdjustmentReportBase, npc_sp_par_getrep_buildstmt_Result> { }
    #endregion

    #region Reports
    public interface ISetupAdjustmentINTReportRepository : IGenericSPRepository<SetupAdjustmentINTReportEntity, npc_sp_par_getstmt_intreport_Result> { }
    public interface ISetupAdjustmentSTMTHeaderRepository : IGenericSPRepository<SetupAdjustmentSTMTReportEntity, npc_sp_par_getset_stmtprevhdr_Result> { }
    public interface ISetupAdjustmentSTMTReportRepository : IGenericSPRepository<SetupAdjustmentSTMTReportEntity, npc_sp_par_stmt_view_report_Result> { }
    public interface ISetupAdjustmentSchDeatilRepository : IGenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getpa_sch1detail_Result> { }
    public interface ISetupAdjustmentSchReportRepository : IGenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getset_sch1aprev_Result> { }
    public interface ISetupAdjustmentSchDescRepository : IGenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getset_stmtitmincexc_salescatdesc_Result> { }
    public interface ISetupAdjustmentDReportRepository : IGenericSPRepository<SetupAdjustmentDReportEntity, npc_sp_stg_getsum_dsparpt_Result> { }
    public interface ISetupAdjustmentDITReportRepository : IGenericSPRepository<SetupAdjustmentDITReportEntity, npc_sp_par_getstmt_advintreport_Result> { }
    public interface ISetupAdjustmentRESReportRepository : IGenericSPRepository<SetupAdjustmentRESReportEntity, npc_sp_par_getstmt_resintreport_Result> { }
    public interface ISetupAdjustmentSchAReportRepository : IGenericSPRepository<SetupAdjustmentSchAReportEntity, npc_sp_par_getpa_schadetail_Result> { }
    public interface ISetupAdjustmentSchBReportRepository : IGenericSPRepository<SetupAdjustmentSchBReportEntity, npc_sp_par_getstmt_schBreport_Result> { }
    public interface ISetupAdjustmentHVReportRepository : IGenericSPRepository<SetupAdjustmentHVReportEntity, npc_sp_par_getstmt_hvrreport_Result> { }
    public interface ISetupAdjustmentGRSReportRepository : IGenericSPRepository<SetupAdjustmentGRSReportEntity, npc_sp_par_getstmt_grspartreport_Result> { }
    public interface ISetupAdjustmentDIRReportRepository : IGenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_updpa_getdircostrpt_Result> { }
    public interface ISetupAdjustmentHVActReportRepository : IGenericSPRepository<SetupAdjustmentHVActReportEntity, npc_sp_par_getpa_hvactivity_Result> { }
    #endregion

    #region Cover Letter Node
    public interface IAdjustmentReportCoverLetterCreateRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_CreateLetters_Result> { }
    public interface IAdjustmentReportCoverLetterListRepository : IGenericSPRepository<AdjustmentReportCoverLetterGridModel, npc_sp_par_getcov_letterlst_Result> { }
    public interface IAdjustmentReportCoverLetterDetailRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_letterdetail_Result> { }
    public interface IAdjustmentReportCoverLetterAUDRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_CoverLetter_Result> { }
    public interface IAdjustmentReportCoverLetterClausesRepository : IGenericSPRepository<AdjustmentReportListClauseGridModel, npc_sp_par_getcov_clauses_Result> { }
    public interface IAdjustmentReportCoverLetterClausesDetailRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_clausetext_Result> { }
    public interface IAdjustmentReportCoverLetterClauseNameRepository : IGenericSPRepository<AdjustmentReportListClauseGridModel, npc_sp_par_getcov_templClauses_Result> { }
    public interface IAdjustmentReportCoverLetterClausesAUDRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_letterclauses_Result> { }
    public interface IAdjustmentReportCoverLetterClausesReseqRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_ClauseSeq_Result> { }
    public interface IAdjustmentReportCoverLetterMergeListRepository : IGenericSPRepository<AdjustmentReportCoverLetterGridModel, npc_sp_par_getcov_MergeVals_Result> { }
    public interface IAdjustmentReportCoverLetterMergeUpdateRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_MergeValues_Result> { }
    public interface IAdjustmentReportCoverLetterCopyRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_copyletter_Result> { }
    public interface IAdjustmentReportCoverLetterGenerateRepository : IGenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_buildletter_Result> { }
    #endregion
}
