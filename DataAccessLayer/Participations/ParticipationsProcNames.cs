namespace DataAccessLayer.Participations
{
    public static class ParProcNames
    {

        #region Automated Statement Review

        public const string AutomatedStmtReviewList = "npc_sp_par_asr_get_all_asr_rules";
        public const string AutomatedStmtReviewDetail = "npc_sp_par_get_asr_rule";
        public const string AutomatedStmtReviewAUD = "npc_sp_par_asr_updset_asr_rule";

        public const string AutomatedStmtReviewExceptionList = "npc_sp_par_asr_get_all_asr_rule_exception";
        public const string AutomatedStmtReviewExceptionDetail = "npc_sp_par_asr_get_asr_rule_exception";
        public const string AutomatedStmtReviewExceptionAUD = "npc_sp_par_asr_updset_asr_rule_exception";
        public const string AutomatedStmtReviewHistoricalException = "npc_sp_par_asr_get_asr_rule_exception_historical";

        public const string AutomatedStmtReviewContractGroupExclusionList = "npc_sp_par_asr_get_all_asr_con_group_exclusion";
        public const string AutomatedStmtReviewContractGroupExclusionDetail = "npc_sp_par_get_asr_con_group_exclusion";
        public const string AutomatedStmtReviewContractGroupExclusionAUD = "npc_sp_par_asr_updset_asr_con_group_exclusion";

        public const string AutomatedStmtReviewListQueueList = "npc_sp_par_get_asr_job_list";

        #endregion

        #region OPSC

        public const string OPSCStmtQueueRepository = "NPC_SP_PAR_OPSC_GET_STATEMENT_PROCESSING_QUEUE";

        public const string OPSCContractListRepository = "NPC_SP_PAR_OPSC_GET_CONTRACT_LIST";

        public const string OPSCStatmentDetailRepository = "NPC_SP_PAR_OPSC_GET_STMT_DETAIL";

        public const string OPSCCheckRepository = "NPC_SP_PAR_OPSC_GET_STMT_CHECKS";

        public const string OPSCStatementTransactionRepository = "NPC_SP_PAR_OPSC_GET_STMT_TRANSACTIONS";

        public const string OPSCUsersRepository = "NPC_SP_PAR_OPSC_GET_USERS";

        public const string OPSCUsersByRoleRepository = "npc_sp_par_getque_userlst";

        //public const string OPSCUsersACRDirectorRepository = "npc_sp_par_getque_userlst";

        //public const string OPSCUsersACRManagerRepository = "npc_sp_par_getque_userlst";

        public const string OPSCPaymentTypeRepository = "NPC_SP_PAR_OPSC_GET_PAYMENT_TYPE";

        //public const string OPSCPriorityRepository = "NPC_SP_PAR_OPSC_GET_PRIORITIES";

        public const string OPSCScheduleTypeRepository = "NPC_SP_PAR_OPSC_GET_SCHEDULE_TYPE";

        public const string OPSCContractDetailRepository = "NPC_SP_PAR_OPSC_GET_CONTRACT_SPECIFICATION";

        public const string OPSCProductDivisionRepository = "NPC_SP_PAR_OPSC_GET_PROD_DIVISIONS";

        public const string OPSCProductOwnerRepository = "NPC_SP_PAR_OPSC_GET_PROD_OWNER";

        public const string OPSCStatementCycleReporistory = "NPC_SP_PAR_OPSC_GET_STATEMENT_CYCLES";

        public const string OPSCLevelsRepository = "NPC_SP_PAR_OPSC_GET_OPSC_LEVELS";

        public const string OPSCProductTypeRepository = "NPC_SP_PAR_OPSC_GET_OPSC_PRODUCT_TYPES";

        public const string OPSCAddCheckRepository = "NPC_SP_PAR_OPSC_SAVE_STMT_CHECKS";

        public const string OPSCAddContractDetailRepository = "npc_sp_par_opsc_save_free_form_contract_specification";

        public const string OPSCAddFreeformStatementRepository = "npc_sp_par_opsc_save_free_form_statement_specification";

        public const string OPSCForwardStatementRepository = "npc_sp_par_opsc_forward_statement";

        public const string OPSCCycleStatementRepository = "npc_sp_par_opsc_cycle_statement";

        public const string OPSCUpdateStatementRepository = "npc_sp_par_opsc_update_free_form_statement_specification";

        public const string OPSCUpdateContractNotesRepository = "npc_sp_par_opsc_update_contract_notes";

        public const string OPSCDeleteContractRepository = "npc_sp_par_opsc_delete_contract";

        public const string GenericExcelGeneratorRepository = "npc_sp_par_opsc_insert_into_tc_excel_gen_queue";

        public const string OPSCDeleteStatementRepository = "npc_sp_par_opsc_delete_statement";




        #endregion

        #region Payment Letter Templates
        public const string PaymentLetterTemplates = "npc_sp_par_getcov_templlst";
        public const string PymtDetail = "npc_sp_par_getcov_templDetail";
        public const string PymtAUD = "npc_sp_par_updcov_templDetail";

        public const string PymtListClauses = "npc_sp_par_getcov_templclauselst";
        public const string PymtListClausesDetail = "npc_sp_par_getcov_templClauses";
        public const string PymtListClausesAUD = "npc_sp_par_UpdCov_templClauses";
        public const string PymtListClausesResequence = "npc_sp_par_updcov_TemplClauseSeq";

        public const string PymtMaintainClauses = "npc_sp_par_getcov_clauselst";
        public const string PymtMaintainClausesDetail = "npc_sp_par_getcov_clauseDetail";
        public const string PymtMaintainClausesAUD = "npc_sp_par_updcov_clauseDetail";
        public const string PymtPreview = "npc_sp_par_getcov_LetterPreview";
        #endregion

        #region Setup Contract Statement Wizard
        public const string StmtWizardAssignTemplates = "npc_sp_par_getwiz_detail";
        public const string StmtWizardAssignTemplatesClone = "npc_sp_par_updwiz_clone_finalized";
        public const string StmtWizardAssignTemplatesAUD = "npc_sp_par_updwiz_detail";

        public const string StmtWizardGrossStmtTermsList = "npc_sp_par_getwiz_grslst";
        public const string StmtWizardGrossStmtTermsDetail = "npc_sp_par_getwiz_grsdetail";
        public const string StmtWizardGrossStmtTermsAUD = "npc_sp_par_updwiz_grsdetail";

        public const string StmtWizardNetStmtTermsList = "npc_sp_par_getwiz_netlst";
        public const string StmtWizardNetStmtTermsDetail = "npc_sp_par_getwiz_netdetail";
        public const string StmtWizardNetStmtTermsAUD = "npc_sp_par_updwiz_netdetail";
        public const string StmtWizardNetStmtTermsHeader = "npc_sp_par_getwiz_header";

        public const string StmtWizardRoyaltyRateOverride = "npc_sp_par_getwiz_hvr_override";
        public const string StmtWizardRoyaltyRateOverrideDetail = "npc_sp_par_getwiz_assignitm_hvcateg";
        public const string StmtWizardRoyaltyRateOverrideAUD = "npc_sp_par_updwiz_assignitm_hvcateg";
        public const string StmtWizardRoyaltyRateOverrideWizard = "npc_sp_par_getwiz_royalty_override";
        public const string StmtWizardRoyaltyRateOverrideWizardAUD = "npc_sp_par_updwiz_royalty_override";

        public const string StmtWizardContractStmtList = "npc_sp_par_getwiz_breakevenlst";
        public const string StmtWizardContractStmtDetail = "npc_sp_par_getwiz_breakevendetail";
        public const string StmtWizardContractStmtAUD = "npc_sp_par_updwiz_brkevndetail";

        public const string StmtWizardPartShareList = "npc_sp_par_getwiz_breaksharelst";
        public const string StmtWizardPartShareDetail = "npc_sp_par_getwiz_breaksharedetail";
        public const string StmtWizardPartShareAUD = "npc_sp_par_updwiz_breaksharedetail";
        public const string StmtWizardPartSharePresentationTemp = "npc_sp_par_getwiz_presentation_template";

        public const string StmtWizardBonusList = "npc_sp_par_getwiz_breakbonuslst";
        public const string StmtWizardBonusDetail = "npc_sp_par_getwiz_breakbonusdetail";
        public const string StmtWizardBonusAUD = "npc_sp_par_updwiz_breakbonusdetail";

        public const string StmtWizardFinalize = "npc_sp_par_getwiz_stmtdeletion_lst";
        public const string StmtWizardFinalizeGenerate = "npc_sp_par_getwiz_generate";
        public const string StmtWizardFinalizeBreakevenGenerate = "npc_sp_par_getwiz_begenerate";

        public const string StmtWizardTVAssignTemplates = "npc_sp_par_getwiz_TV_detail";
        public const string StmtWizardTVAssignTemplatesClone = "npc_sp_par_updwiz_TV_clone_finalized";
        public const string StmtWizardTVAssignTemplatesAUD = "npc_sp_par_updwiz_TV_detail";

        public const string StmtWizardTVStmt = "npc_sp_par_getwiz_TV_stmts";

        public const string StmtWizardTVDefineStmt = "npc_sp_par_getwiz_TV_stmt_terms";
        public const string StmtWizardTVDefineStmtDetail = "npc_sp_par_getwiz_TV_stmt_terms_detail";
        public const string StmtWizardTVDefineStmtAUD = "npc_sp_par_updwiz_TV_stmt_terms_detail";

        public const string StmtWizardTVRoyaltyRateOverride = "npc_sp_par_getwiz_TV_hvr_override";
        public const string StmtWizardTVRoyaltyRateOverrideDetail = "npc_sp_par_getwiz_TV_assignitm_hvcateg";
        public const string StmtWizardTVRoyaltyRateOverrideAUD = "npc_sp_par_updwiz_TV_assignitm_hvcateg";
        public const string StmtWizardTVRoyaltyRateOverrideWizard = "npc_sp_par_getwiz_TV_royalty_override";
        public const string StmtWizardTVRoyaltyRateOverrideWizardAUD = "npc_sp_par_updwiz_TV_royalty_override";
        public const string StmtWizardTVRoyaltyRateOverrideStmtId = "npc_sp_par_getwiz_TV_template_stmtid";

        public const string StmtWizardTVPartShareList = "npc_sp_par_getwiz_tv_breaksharelst";
        public const string StmtWizardTVPartShareDetail = "npc_sp_par_getwiz_TV_breaksharedetail";
        public const string StmtWizardTVPartShareAUD = "npc_sp_par_updwiz_tv_breaksharedetail";

        public const string StmtWizardTVBonusList = "npc_sp_par_getwiz_tv_breakbonuslst";
        public const string StmtWizardTVBonusDetail = "npc_sp_par_getwiz_TV_breakbonusdetail";
        public const string StmtWizardTVBonusAUD = "npc_sp_par_updwiz_TV_breakbonusdetail";

        public const string StmtWizardTVFinalize = "npc_sp_par_getwiz_TV_stmtdeletion_lst";
        public const string StmtWizardTVFinalizeGenerate = "npc_sp_par_getwiz_tv_generate";

        public const string ProductAssignList = "npc_sp_par_getwiz_TV_stmt_prodlst";
        public const string ProductAssignRemove = "npc_sp_par_updwiz_TV_stmt_prodlst";

        public const string StmtWizardTVUpdateInterestDetail = "npc_sp_par_getwiz_TV_stmt_interest";
        public const string StmtWizardTVUpdateInterestAUD = "npc_sp_par_updwiz_TV_stmt_interest_item";
        #endregion

        #region Contract group AUD 
        public const string SetupContractGroupDetail = "npc_sp_par_getset_congrpdetail";
        public const string SetupContractRouteStatus = "npc_sp_par_getque_stmtstsrtchk";
        public const string SetupContractGroupAUD = "npc_sp_par_updset_congrpdetail";
        #endregion

        public const string ItemSnapshot = "npc_sp_par_getset_stmtdrilldownlst";

        #region Setup Stmt Main
        public const string SetupStmtHierarchy = "npc_sp_par_getset_stmtlst";
        public const string SetupStmtItemHierarchy = "npc_sp_par_getset_stmtitmlst";
        public const string SetupStmtSearch = "npc_sp_par_getset_stmtsrch";
        public const string SetupStmtSelectionRangeAUD = "npc_sp_par_updset_stmtseldetail";
        public const string SetupStmtSelectionRangeDetails = "npc_sp_par_getset_stmtseldetail";
        public const string SetupStmtInludeExcludeAUD = "npc_sp_par_updset_stmtincexcdetail";
        public const string SetupStmtInludeExcludeDetails = "npc_sp_par_getset_stmtincexcdetail";
        #endregion

        #region Setup Stmt Format
        public const string FormatList = "npc_sp_par_getset_stmtformatlst";
        public const string RowDetail = "npc_sp_par_getset_stmtrowdetail";
        public const string RowUpdate = "npc_sp_par_updset_stmtrowdetail";
        public const string ColumnDetail = "npc_sp_par_getset_stmtcoldetail";
        public const string ColumnUpdate = "npc_sp_par_updset_stmtcoldetail";
        public const string FormatDetail = "npc_sp_par_getset_stmtcellformatdetail";
        public const string FormatUpdate = "npc_sp_par_updset_stmtcellformatdetail";
        public const string AssignItemDetail = "npc_sp_par_getset_stmtassignitmlst";
        public const string AssignItemUpdate = "npc_sp_par_updset_stmtassignitmlst";
        public const string PreviewHeader = "npc_sp_par_getset_stmtprevhdr";
        public const string PreviewList = "npc_sp_par_getset_stmtformatprev";
        public const string ExcludesList = "npc_sp_par_getset_stmtcolexcludelst";
        public const string FormatResequence = "npc_sp_par_updset_stmtcellformatreseq";
        public const string ItemRefList = "npc_sp_par_getset_stmtitmreftlst";
        public const string ItemRefApplyRemove = "npc_sp_par_updset_stmtitmreflst";
        public const string ItemRefStmtId = "npc_sp_par_getset_refstmt";
        #endregion

        #region Setup Contract
        public const string SetupContractHierarchy = "npc_sp_par_getset_conlst";
        public const string SetupContractStmtFrequency = "npc_sp_par_getset_constmtfreqlst";
        public const string SetupContractStmtFrequencyDetail = "npc_sp_par_getset_constmtfreqdetail";
        public const string SetupContractStmtFrequencyAUD = "npc_sp_par_updset_constmtfreqdetail";

        public const string SetupContractHistory = "npc_sp_par_getque_historylst";
        public const string SetupContractHistoryReport = "npc_sp_par_getque_history_report";
        public const string SetupContractStmtCopy = "npc_sp_par_updset_constmtdetail";
        #endregion

        #region Setup Contract Stmt Proc Order
        public const string SetupContractStmtProcOrder = "npc_sp_par_getset_constmtordrlst";
        public const string StmtProcOrderReseq = "npc_sp_par_updset_constmtordrseq";
        public const string StmtProcOrderUnassign = "npc_sp_par_getset_constmtordrdetail";
        public const string StmtProcOrderAssignRemove = "npc_sp_par_updset_constmtordrdetail";
        #endregion

        #region Territory Hierarchy
        public const string TerrHierarchyList = "npc_sp_par_getset_constmtterrlst";
        public const string TerrHierarchyMoveToUpdate = "npc_sp_par_updcont_terrhiercm";
        public const string TerrHierarchyIdentifyNewList = "npc_sp_par_getset_constmtterrneww";
        public const string TerrHierarchyIdentifyNewUpdate = "npc_sp_par_updset_constmtterrassign";
        public const string TerrHierarchyMassMoveList = "npc_sp_par_getset_conterrhierlst";
        public const string TerrHierarchyMassMoveUpdate = "npc_sp_par_updset_conterrmassmovedetail";
        public const string TerritoryNodeDetail = "npc_sp_par_getset_constmtterrdetail";
        public const string TerritoryNodeADU = "npc_sp_par_updset_constmtterrdetail";
        #endregion

        #region Setup Adjustments
        public const string SetupAdjustments = "npc_sp_par_getstmt_adjlst";
        public const string SetupTempFeeTempList = "npc_sp_par_gettemp_feelst";

        public const string SetupAdjustmentItemList = "npc_sp_par_getstmt_adjitmlst";
        #endregion

        #region Setup Contract Comments
        public const string SetupContractCommentsList = "npc_sp_par_getque_commentslst";
        public const string SetupContractCommentsDetail = "npc_sp_par_getque_commentsDetail";
        public const string SetupContractCommentsAUD = "npc_sp_par_updque_commentsDetail";
        #endregion

        #region Copy Contract
        public const string SetupContractCopyContractAUD = "npc_sp_par_updset_ConCopy";
        public const string SetupContractCopyContractValidate = "npc_sp_par_updset_ConCopy_validate";
        public const string SetupContractCopyToDiffContValidate = "npc_sp_par_validate_Copy_to_Diff_Cont_Group";
        #endregion

        public const string SetupContractSnapshot = "npc_sp_par_getset_consnap_sectionlst";

        public const string SetupContractAbstract = "npc_sp_par_setUploadAbstract";

        #region Contract 
        public const string SetupContractDetail = "npc_sp_par_getset_condetail";
        public const string SetupContractAUD = "npc_sp_par_updset_condetail";
        #endregion

        #region Setup Contract Override Route
        public const string SetupContractOverrideRouteHeader = "npc_sp_par_getque_groute_info";
        public const string SetupContractOverrideRouteFCAAUD = "npc_sp_par_updque_override_FCA";
        public const string SetupContractOverrideRouteACRAUD = "npc_sp_par_updque_override_ACR";
        #endregion

        public const string SetupContractStatementDetail = "npc_sp_par_getset_constmtdetail";

        #region Setup Contract Revision
        public const string SetupContractRevisionDetail = "npc_sp_par_getset_conrevdetail";
        public const string SetupContractRevisionDetailAUD = "npc_sp_par_updset_conrevdetail";
        #endregion

        #region Setup Contract Payee
        public const string SetupContractPayeeAUD = "npc_sp_par_updset_conpayeedetail";
        public const string SetupContractPayeeDetail = "npc_sp_par_getset_conpayeedetail";
        #endregion

        #region CCs
        public const string CCsDetail = "npc_sp_par_getset_conccdetail ";
        public const string CCsDetailAUD = "npc_sp_par_updset_conccdetail ";
        #endregion

        #region Participant
        public const string ParticipantDetail = "npc_sp_par_getset_conpartdetail  ";
        public const string ParticipantDetailAUD = "npc_sp_par_updset_conpartdetail  ";
        public const string ParticipantCountFlag = "npc_sp_par_getset_contpartflag  ";
        #endregion

        #region Group Product
        public const string SetupContractGroupProductAUD = "npc_sp_par_updset_congrpproddetail";
        public const string SetupContractGroupProductDetail = "npc_sp_par_getset_congrpproddetail";
        #endregion

        #region Setup Contract BCC
        public const string BCCDetail = "npc_sp_par_getset_conbccdetail";
        public const string BCCDetailAUD = "npc_sp_par_updset_conbccdetail";
        #endregion

        #region Setup Contract FSO
        public const string FSODetail = "npc_sp_par_getset_confsodetail";
        public const string FSODetailAUD = "npc_sp_par_updset_confsodetail";
        #endregion

        #region Contract Product
        public const string SetupContractContractProductUpdateDelete = "npc_sp_par_updset_conproddetail";
        public const string SetupContractContractProductDetail = "npc_sp_par_getset_conproddetail";
        public const string SetupContractContractProductAssignRemove = "npc_sp_par_updset_conprdassign";
        public const string SetupContractContractProductAssignRemoveDetail = "npc_sp_par_getset_conprdassign";
        #endregion

        #region Statement Wizard Contract TV 
        public const string StmtWizardContractStmtTVList = "npc_sp_par_getwiz_TV_stmts_lst";
        public const string StmtWizardContractStmtTVDetail = "npc_sp_par_getwiz_TV_stmt_detail";
        public const string StmtWizardContractStmtTVAUD = "npc_sp_par_updwiz_TV_stmt_detail";
        #endregion

        #region TV Update Percent
        public const string StmtWizardTVUpdatePercentList = "npc_sp_par_getwiz_TV_stmtprodpct";
        public const string StmtWizardTVUpdatePercentAUD = "npc_sp_par_updwiz_TV_stmtprodpct";
        #endregion

        #region Processing Manager Queue List
        public const string ProcessingManagerActionResult = "npc_sp_pmq_chk_getcells_references";
        public const string ProcessingManagerUpdateProcessingOrder = "npc_sp_pmq_upd_batch_processing_order";
        public const string ProcessingManagerMaxProcessingOrder = "npc_sp_pmq_getque_max_proc_order";
        public const string ProcessingManagerUpdateHoldStatus = "npc_sp_pmq_upd_batch_hold_status";
        public const string ProcessingManagerFilteredQueueList = "npc_sp_pmq_getfiltered_que_lst";
        public const string ProcessingManagerBatchSubmission = "npc_sp_pmq_manage_batch_submission";
        public const string ProcessingManagerQueueList = "npc_sp_pmq_getque_lst";
        #endregion

        #region Processing Manager Queue History
        public const string ProcessingManagerGetHistList = "npc_sp_pmq_get_hist_lst";
        public const string ProcessingManagerGetQueueHistList = "npc_sp_pmq_getque_hist_lst";
        #endregion

        #region Processing Manager Blackout Windows

        public const string GetBlackoutDetails = "npc_sp_pmq_Get_Blackout_details";
        public const string FilterBlackoutDetails = "npc_sp_pmq_getfiltered_blackout_lst";
        public const string DeleteBlackoutDetails = "npc_sp_pmq_Delete_Blackout_details";
        public const string AddEditBlackoutDetails = "npc_sp_pmq_Update_Blackout_details";
        public const string BlackoutDetail = "npc_sp_pmq_Get_Blackout_editdetails";

        #endregion

        #region Contract Group Priority
        public const string ContractGroupPriorityList = "npc_sp_pmq_getque_priority_lst";
        public const string ContractGroupPriorityFilteredList = "npc_sp_pmq_getfiltered_CGpriority_lst";

        public const string ContractGroupPriorityUpdate = "npc_sp_pmq_upd_contractgroup_priority";
        #endregion

        #region  Setup Stmt Product
        public const string SetupStmtProductDetail = "npc_sp_par_getset_stmtproddetail";
        public const string SetupStmtProductDetailUpdate = "npc_sp_par_updset_stmtproddetail";
        #endregion

        #region  Setup Stmt Dcoument
        public const string SetupStmtDocumentAssignedDetail = "npc_sp_par_getset_stmtassigneddocuments";
        public const string SetupStmtDocumentUnAssignedDetail = "npc_sp_par_getset_stmtunassigneddocuments";
        public const string SetupStmtDocumentMappingUpdate = "npc_sp_par_updset_stmtdocumentsassignremove";
        #endregion

        #region  Setup Adjustment Report
        public const string SetupAdjustmentUpdateReport = "npc_sp_par_updstmt_adjitmreport";
        public const string SetupAdjustmentStmtViewHierarchy = "npc_sp_par_getstmt_viewhierlst";
        public const string SetupAdjustmentViewHvar = "npc_sp_par_HVARDetailReport";
        public const string SetupAdjustmentStmtViewHvar = "npc_sp_par_getstmt_adjHVreport";
        public const string SetupAdjustmentReport = "npc_sp_par_getstmt_adjreport";
        public const string RecreateExcelDocument = "npc_sp_par_updrep_build_document_worksheet";
        public const string RecreateExcelStmt = "npc_sp_par_getrep_buildstmt";
        public const string SetupAdjustmenDocumentSelectionOverridden = "npc_sp_par_getset_stmtassigneddocuments_ovridind";
        public const string SetupAdjustmentDocumentSelectionStmtDocument = "npc_sp_par_updset_stmtdocumentperiod";

        public const string SetupAdjustmentINTReport = "npc_sp_par_getstmt_intreport";
        public const string SetupAdjustmentSTMTHeader = "npc_sp_par_getset_stmtprevhdr";
        public const string SetupAdjustmentSTMTReport = "npc_sp_par_stmt_view_report";
        public const string SetupAdjustmentSch1Detail = "npc_sp_par_getpa_sch1detail";
        public const string SetupAdjustmentSch1Report = "npc_sp_par_getset_sch1aprev";
        public const string SetupAdjustmentSch1Desc = "npc_sp_par_getset_stmtitmincexc_salescatdesc";
        public const string SetupAdjustmentDReport = "npc_sp_stg_getsum_dsparpt";
        public const string SetupAdjustmentDITReport = "npc_sp_par_getstmt_advintreport";
        public const string SetupAdjustmentRESReport = "npc_sp_par_getstmt_resintreport";
        public const string SetupAdjustmentSchAReport = "npc_sp_par_getpa_schadetail";
        public const string SetupAdjustmentSchBReport = "npc_sp_par_getstmt_schBreport";
        public const string SetupAdjustmentHVReport = "npc_sp_par_getstmt_hvrreport";
        public const string SetupAdjustmentGRSReport = "npc_sp_par_getstmt_grspartreport";
        public const string SetupAdjustmentDIRReport = "npc_sp_par_updpa_getdircostrpt";
        public const string SetupAdjustmentHVACTReport = "npc_sp_par_getpa_hvactivity";

        public const string AdjustmentReportCoverLetterList = "npc_sp_par_getcov_letterlst";
        public const string AdjustmentReportCoverLetterDetail = "npc_sp_par_getcov_letterdetail";
        public const string AdjustmentReportCoverLetterAUD = "npc_sp_par_updcov_CoverLetter";
        public const string AdjustmentReportCoverLetterUpdate = "npc_sp_par_updcov_CreateLetters";
        public const string AdjustmentReportCoverLetterClauses = "npc_sp_par_getcov_clauses";
        public const string AdjustmentReportCoverLetterClausesDetail = "npc_sp_par_getcov_clausetext";
        public const string AdjustmentReportCoverLetterClausesAUD = "npc_sp_par_updcov_letterclauses";
        public const string AdjustmentReportCoverLetterClausesReseq = "npc_sp_par_updcov_ClauseSeq";
        public const string AdjustmentReportCoverLetterMergeList = "npc_sp_par_getcov_MergeVals";
        public const string AdjustmentReportCoverLetterMergeUpdate = "npc_sp_par_updcov_MergeValues";
        public const string AdjustmentReportCoverLetterCopy = "npc_sp_par_updcov_copyletter";
        public const string AdjustmentReportCoverLetterGenerate = "npc_sp_par_getcov_buildletter";
        # endregion

        #region Stmt item hierarchy 
        public const string ContractAUD = "npc_sp_par_updset_stmtitmdetail";
        public const string ContractDetail = "npc_sp_par_getset_stmtitmdetail";

        public const string SetupStmtCalcGrossPartDetail = "npc_sp_par_getset_stmtitmgrspartdetail";
        public const string SetupStmtCalcGrossPartAUD = "npc_sp_par_updset_stmtitmgrspartdetail";

        public const string BonusAUD = "npc_sp_par_updset_stmtitmbondetail";
        public const string BonusDetail = "npc_sp_par_getset_stmtitmbondetail";

        public const string SetupStmtItemHierHomeVideoRoyaltyDetail = "npc_sp_par_getset_stmtitmhvrdetail";
        public const string SetupStmtItemHierHomeVideoRoyaltyAUD = "npc_sp_par_updset_stmtitmhvrdetail";
        public const string SetupStmtItemHierHomeVideoRoyaltyList = "npc_sp_par_getset_itmhvrlist";

        public const string SetupStmtItemHierAssignItem = "npc_sp_par_updset_stmtitemassign";

        public const string SetupStmtItemHierCalculateResidualsDetail = "npc_sp_par_getset_stmtitmresdetail";
        public const string SetupStmtItemHierCalculateResidualsAUD = "npc_sp_par_updset_stmtitmresdetail";

        public const string SetupStmtGetCellAUD = "npc_sp_par_updset_stmtitmcelldetail";
        public const string SetupStmtGetCellDetail = "npc_sp_par_getset_stmtitmcelldetail";

        public const string ExpressionDetail = "sp_par_expression";
        public const string ExpressionValidate = "npc_sp_par_getSet_stmtitmexpression_validate";
        public const string ExpressionAUD = "npc_sp_par_updSet_stmtitmexpression";

        public const string SetupStmtItemHierCalculateTermDealShareDetail = "npc_sp_par_getset_stmtitmtermdealdetail";
        public const string SetupStmtItemHierCalculateTermDealShareAUD = "npc_sp_par_updset_stmtitmtermdealdetail";

        public const string CopyAttributeItemList = "npc_sp_par_getset_stmtitm_updatesellst";
        public const string CopyAttributeItemDetail = "npc_sp_par_getset_stmtitm_updateseldet";
        public const string CopyAttributeAUD = "npc_sp_par_updset_stmt_copy_attr";
        public const string CopyItemLevel1AUD = "npc_sp_par_updset_stmt_Item_copy";
        public const string CopyItemLevel2AUD = "npc_sp_par_updset_stmt_Item_copy_update";

        public const string SetupStmtItemHierRoyaltyRatesList = "npc_sp_par_getset_stmtitmhvrratelst";
        public const string SetupStmtItemHierRoyaltiRatesDetail = "npc_sp_par_getset_stmtitmhvrratedetail";
        public const string SetupStmtItemHierRoyaltiRatesAUD = "npc_sp_par_updset_stmtitmhvrratedetail";

        public const string SetupStmtItemHierDueAUD = "npc_sp_par_updset_stmtitmduedetail";
        public const string SetupStmtItemHierDueDetail = "npc_sp_par_getset_stmtitmduedetail";

        public const string SetupStmtItemHierCalcFeeAUD = "npc_sp_par_updset_stmtitmcalcfeedetail";
        public const string SetupStmtItemHierCalcFeeDetail = "npc_sp_par_getset_stmtitmcalcfeedetail";

        public const string SetupStmtItemHierFeesList = "npc_sp_par_getset_stmtfeelst";
        public const string SetupStmtItemHierFeesDetail = "npc_sp_par_getset_stmtfeedetail";
        public const string SetupStmtItemHierFeesHeader = "npc_sp_par_getset_stmtfeehdr";
        public const string SetupStmtItemHierFeesApplyReverse = "npc_sp_par_updset_stmtfeedetail";
        public const string SetupStmtItemHierFeesReplace = "npc_sp_par_updset_stmtfeereplace";
        public const string TerritoryList = "npc_sp_par_getcont_terrlst";

        public const string SetupStmtItemHierCopyItemStmtList = "npc_sp_par_getset_stmtitm_updateseldet";
        public const string SetupStmtItemHierCopyAttributeUpdate = "npc_sp_par_updset_stmt_copy_attr";
        public const string SetupStmtItemHierCopyItem = "npc_sp_par_updset_stmt_Item_copy";
        public const string SetupStmtItemHierCopyItemUpdate = "npc_sp_par_updset_stmt_Item_copy_update";

        public const string DrillDownHeader = "npc_sp_par_getset_stmtdrilldownheader";
        public const string DrillDownDetail = "npc_sp_par_getset_stmtdrilldowndetail";
        public const string DrillDownExtract = "npc_sp_par_getset_stmtsumtabledetail";
        public const string DrillDownExtractDetail = "npc_sp_par_getset_stmtsumtableitemdetail";

        public const string SetupStmtItemHierCalculateProductionCostInterestDetail = "npc_sp_par_getset_stmtItemIntdetail";
        public const string SetupStmtItemHierCalculateProductionCostInterestAUD = "npc_sp_par_updset_stmtitemintdetail";

        public const string SetupStmtItemHierMinMaxAUD = "npc_sp_par_updset_stmtitmminmaxdetail";
        public const string SetupStmtItemHierMinMaxDetail = "npc_sp_par_getset_stmtitmminmaxdetail";

        public const string SetupStmtItemHierAdjustmentadjItmDetail = "npc_sp_par_getstmt_adjitmdetail";
        public const string SetupStmtItemHierAdjustmentadjItmDetailAUD = "npc_sp_par_updstmt_adjitmdetail";

        public const string SetupStmtItemHierAdjustmentHistoryList = "npc_sp_par_getstmt_adjitmhistlst";
        public const string SetupStmtItemHierAdjustmentCopyToList = "npc_sp_par_getstmt_adjitmmasslst";
        public const string SetupStmtItemHierAdjustmentCopyToUpdate = "npc_sp_par_updstmt_adjitmmasslst";
        public const string SetupStmtItemHierAdjustmentPermananet = "npc_sp_par_updstmt_adjitmhistmakeperm";

        public const string EventCode = "npc_sp_com_getmkt_itemeventlist";

        public const string SetupStmtItemHierEventAUD = "npc_sp_par_updset_stmtitmeventdetail";
        public const string SetupStmtItemHierEventDetail = "npc_sp_par_getset_stmtitmeventdetail";

        public const string SetupStmtItemHierMinMaxAllocationsAUD = "npc_sp_par_updset_stmtitmallocdetail";
        public const string SetupStmtItemHierMinMaxAllocationsDetail = "npc_sp_par_getset_stmtitmallocdetail";

        public const string SetupStmtItemHierAdvanceAUD = "npc_sp_par_updset_stmtitmadvdetail";
        public const string SetupStmtItemHierAdvanceDetail = "npc_sp_par_getset_stmtitmadvdetail";

        public const string SetupStmtItemHierTotalAUD = "npc_sp_par_updset_stmtitmtotaldetail";
        public const string SetupStmtItemHierTotalDetail = "npc_sp_par_getset_stmtitmtotaldetail";
        public const string SetupStmtItemHierTotalAvailable = "npc_sp_par_getset_stmtitmtotalformatlst";

        public const string SetupStmtItemHierRecoupableStmtAssign = "npc_sp_par_updset_stmtitmrecoupassign";
        public const string SetupStmtItemHierRecoupableStmtDetail = "npc_sp_par_getset_stmtitmrecoupdetail";
        public const string SetupStmtItemHierRecoupableStmtAUD = "npc_sp_par_updset_stmtitmrecoupdetail";

        public const string SetupStmtItemHierItemDeletionList = "npc_sp_par_getstmt_itmdellst";

        public const string SetupStmtItemHierRoyaltyItemsDetail = "npc_sp_par_getset_itmhvrdetail";
        public const string SetupStmtItemHierRoyaltyItemsAUD = "npc_sp_par_updset_itmhvrdetail";
        #endregion

        #region Setup Stmt Schedule A Hierarchy
        public const string SetupStmtSchAHierarchy = "npc_sp_par_getset_schA_tree";
        public const string SetupStmtSchAHierarchyDetail = "npc_sp_par_getset_schacoldetail";
        public const string SetupStmtSchAHierarchyAUD = "npc_sp_par_updset_schacoldetail";
        public const string SetupStmtSchAHierarchyResequence = "npc_sp_par_updset_schareseq";
        public const string SetupStmtSchAHierarchyColumnOrder = "npc_sp_par_getset_schAlst";
        public const string SetupStmtSchAHierarchyRowOrder = "npc_sp_par_getset_scha_rptlvl";
        public const string SetupStmtSchAHierarchyRowOrderDetail = "npc_sp_par_getset_scha_rowdetail";
        public const string SetupStmtSchAHierarchyRowOrderAUD = "npc_sp_par_updset_scharowdetail";
        #endregion

        #region Setup Stmt 3rd Party Participations
        public const string SetupStmtThirdPartyPartList = "npc_sp_par_Getstmt_3rdpartlst";
        public const string SetupStmtThirdPartyPartDetail = "npc_sp_par_Getstmt_3rdpartDetail";
        public const string SetupStmtThirdPartyPartAUD = "npc_sp_par_Updstmt_3rdpartDetail";
        #endregion

        #region Setup templates
        public const string SetupTempTerrTempList = "npc_sp_par_gettemp_terrLst";
        public const string SetupTempTerrTempDetail = "npc_sp_par_gettemp_terrdetail";
        public const string SetupTempTerrTempAUD = "npc_sp_par_updtemp_terrdetail";
        public const string SetupTempTerrTempSaveAs = "npc_sp_par_updtemp_terrsaveas";

        public const string SetupTempFeeTempSaveAsDetail = "npc_sp_par_gettemp_feesaveas";
        public const string SetupTempFeeTempSaveAsAUD = "npc_sp_par_updtemp_feesaveas";
        public const string SetupTempFeeTempDetail = "npc_sp_par_gettemp_feedetail";
        public const string SetupTempFeeTempAUD = "npc_sp_par_updtemp_feedetail";

        public const string SetupTempTerrTempTerritoryList = "npc_sp_par_gettemp_terrhierlst";
        public const string SetupTempTerrTempTerritoryMoveToUpdate = "npc_sp_par_updtemp_terrhiercm";
        public const string SetupTempTerrTempTerritoryIdentifyNewList = "npc_sp_par_gettemp_terrnewlst";
        public const string SetupTempTerrTempTerritoryIdentifyNewUpdate = "npc_sp_par_updtemp_terrnewcopy";
        public const string SetupTempTerrTempTerritoryDetail = "npc_sp_par_gettemp_terrhierdetail";
        public const string SetupTempTerrTempTerritoryAUD = "npc_sp_par_updtemp_terrhierdetail";

        public const string SetupTempStmtTempWizardOrder = "npc_sp_par_getwiz_lst";
        public const string SetupTempStmtTempWizardOrderResequence = "npc_sp_par_updset_wizseq";

        public const string SetupTempListMgmtExceptionReportList = "npc_sp_par_gettemp_chgmgr_report";
        public const string SetupTempListMgmtExceptionReportDetail = "npc_sp_par_gettemp_chgmgrdetail";

        public const string SetupTempFeeItemList = "npc_sp_par_gettemp_feeitemlst";
        public const string SetupTempFeeItemDetail = "npc_sp_par_gettemp_feeitemdetail";
        public const string SetupTempFeeItemAUD = "npc_sp_par_updtemp_feeitemdetail";
        #endregion

        #region Setup Stmt Conversion
        public const string StmtConversionList = "npc_sp_par_getstmt_convlist";
        public const string StmtConversionDetail = "npc_sp_par_getstmt_convdetail";
        public const string StmtConversionUpdate = "npc_sp_par_updstmt_convdetail";
        public const string StmtConversionDateDetail = "npc_sp_par_getstmt_convdatedetail";
        public const string StmtConversionDateUpdate = "npc_sp_par_updstmt_convdatedetail";
        public const string StmtConversionNPBEDetail = "npc_sp_par_getstmt_convNPBEdetail";
        public const string StmtConversionNPBEUpdate = "npc_sp_par_updstmt_convNPBEdetail";

        public const string SetupStmtConversionInterestDetail = "npc_sp_par_getstmt_convintdetail";
        public const string SetupStmtConversionInterestAUD = "npc_sp_par_updstmt_convintdetail";

        public const string SetupStmtConversionSourceUpdateList = "npc_sp_par_getstmt_convsrclist";
        public const string SetupStmtConversionSourceUpdateDetail = "npc_sp_par_getstmt_convsrcdetail";
        public const string SetupStmtConversionSourceUpdateAUD = "npc_sp_par_updstmt_convsrcdetail";
        #endregion

        #region Setup Picture Analysis 
        public const string SetupPictureAnalysisHeadingsTree = "npc_sp_par_getset_sch1acolassign";
        public const string SetupPictureAnalysisHeadingsDetail = "npc_sp_par_getset_sch1acoldetail";
        public const string SetupPictureAnalysisHeadingsAUD = "npc_sp_par_updset_sch1acoldetail";
        public const string SetupPictureAnalysisHeadingsAssign = "npc_sp_par_getset_sch1acolitmassign";
        public const string SetupPictureAnalysisHeadingsUnassign = "npc_sp_par_getset_sch1acolitmunassign";
        public const string SetupPictureAnalysisHeadingsAssignRemove = "npc_sp_par_updset_sch1acolitmassign";

        public const string SetupPictureAnalysisProfAnalysisList = "npc_sp_par_getset_profitrowlst";
        public const string SetupPictureAnalysisProfAnalysisDetail = "npc_sp_par_getset_profitrowdetail";
        public const string SetupPictureAnalysisProfAnalysisAUD = "npc_sp_par_updset_profitrowdetail";
        public const string SetupPictureAnalysisProfAnalysisResequence = "npc_sp_par_updset_profitrowordrseq";

        public const string SetupPictureAnalysisList = "npc_sp_par_getset_sch1alst";
        public const string SetupPictureAnalysisDetail = "npc_sp_par_getset_sch1arowdetail";
        public const string SetupPictureAnalysisAUD = "npc_sp_par_updset_sch1arowdetail";
        public const string SetupPictureAnalysisTemplateId = "npc_sp_par_getset_sch1atemp";
        public const string SetupPictureAnalysisProfAnalysisAssign = "npc_sp_par_getset_profitrowitmassign";
        public const string SetupPictureAnalysisProfAnalysisUnassign = "npc_sp_par_getset_profitrowitmunassign";
        public const string SetupPictureAnalysisProfAnalysisAssignRemove = "npc_sp_par_updset_profitrowitmunassign";
        public const string SetupPictureAnalysisSchedule1BLabelCodeList = "npc_sp_par_getset_sch1b_labelassign";
        public const string SetupPictureAnalysisSchedule1BLabelCodeAUD = "npc_sp_par_updset_sch1b_labelassign";
        public const string SetupPictureAnalysisSchedule1BChannelList = "npc_sp_par_getset_sch1b_channelassign";
        public const string SetupPictureAnalysisSchedule1BChannelAUD = "npc_sp_par_updset_sch1b_channelassign";
        public const string SetupPictureAnalysisSchedulePreview = "npc_sp_par_getset_sch1aprev";
        #endregion

        #region Setup template Template Mgmt
        public const string SetupTempTemplateMgmtList = "npc_sp_par_gettemp_chgmgrlst";
        public const string SetupTempTemplateMgmtDetail = "npc_sp_par_gettemp_chgmgrdetail";
        public const string SetupTempTemplateMgmtTerritoryFlyoff = "npc_sp_par_gettemp_chgmgrdetail_terrflyoff";
        public const string SetupTempTemplateMgmtAUD = "npc_sp_par_updtemp_chgmgrdetail";
        public const string SetupTempTemplateMgmtValidate = "npc_sp_par_gettemp_chgmgrdetail_validate";
        public const string SetupTempTemplateMgmtLayoutItemFlyoff = "npc_sp_par_gettemp_chgmgrdetail_itemflyoff";
        #endregion

        #region Setup Template List Mgmt
        public const string SetupTempTemplateListMgmtRecCount = "npc_sp_par_gettemp_chgmgrdetaillst_count";
        public const string SetupTempTemplateListMgmtHeaderDetail = "npc_sp_par_gettemp_chgmgrdetail";
        public const string SetupTempTemplateListMgmtList = "npc_sp_par_gettemp_chgmgrdetaillst";
        public const string SetupTempTemplateListMgmtAUD = "npc_sp_par_updtemp_chgmgr_selection";
        #endregion

        #region Stmts Change Calculate Reason
        public const string StmtChangeCalculateReasonList = "npc_sp_par_getstmt_changecalcrsn_stmtlst";
        public const string StmtChangeCalculateReasonAUD = "npc_sp_par_updstmt_changecalcrsn";
        public const string StmtChangeCalculateReasonValidateContractGroupForRollback = "npc_sp_par_validate_group_for_roll_back";
        public const string StmtChangeCalculateReasonRollbackContractGroup = "npc_sp_par_roll_back_contract_group";
        #endregion

        #region Stmt Incoming Group
        public const string StmtIncomingGroupList = "npc_sp_par_getstmt_incoming_contlist";
        public const string StmtIncomingGroupListDetail = "npc_sp_par_getstmt_incoming_contdetail";
        public const string StmtIncomingGroupAUDDetail = "npc_sp_par_updstmt_incoming_contdetail";
        public const string StmtIncomingGroupPymtList = "npc_sp_par_getstmt_incoming_pymtlist";
        public const string StmtIncomingGroupPymtDetail = "npc_sp_par_getstmt_incoming_pymtdetail";
        public const string StmtIncomingGroupPymtAUD = "npc_sp_par_updstmt_incoming_pymtdetail";
        public const string StmtIncomingGroupFreqList = "npc_sp_par_getstmt_incoming_freqlist";
        public const string StmtIncomingGroupFreqDetail = "npc_sp_par_getstmt_incoming_freqdetail";
        public const string StmtIncomingGroupFreqAUD = "npc_sp_par_updstmt_incoming_freqdetail";
        #endregion

        #region Setup Footnotes
        public const string SetupFootnotesList = "npc_sp_par_getset_stmtfootnotelst";
        public const string SetupFootnotesDetail = "npc_sp_par_getset_stmtfootnotedetail";
        public const string SetupFootnotesIndicatorList = "npc_sp_par_getset_stmtfootnoteindlst";
        public const string SetupFootnotesReseq = "npc_sp_par_updset_stmtfootnoteseq";
        public const string SetupFootnotesAUD = "npc_sp_par_updset_stmtfootnotedetail";
        #endregion

        #region Picture Analysis Residuals
        public const string PictureAnalysisResidualsList = "npc_sp_par_get_Res_Analysis_rpt";
        #endregion

        #region Picture Analysis Filters
        public const string PictureAnalysisFiltersList = "npc_sp_par_getpa_filterlist";
        public const string PictureAnalysisFiltersDetail = "npc_sp_par_getpa_filterdetail";
        public const string PictureAnalysisFiltersAUD = "npc_sp_par_updpa_filterdetail";

        public const string PictureAnalysisFiltersIncludeExcludeList = "npc_sp_par_getpa_filter_incexclist";
        public const string PictureAnalysisFiltersIncludeExcludeDetail = "npc_sp_par_getpa_filter_incexcdetail";
        public const string PictureAnalysisFiltersIncludeExcludeAUD = "npc_sp_par_updpa_filter_incexcdetail";
        #endregion

        #region Statement ProcessStmt
        public const string StatementProcessStmtList = "npc_sp_par_int_stmt_preprocess";
        public const string StatementProcessStmtAUD = "npc_sp_par_upd_batreq_submit";
        public const string StatementProcessStmtProdList = "npc_sp_par_init_getstmt_prod";
        public const string StatementProcessStmtProdType = "npc_sp_com_getproducttype";
        public const string StatementProcessStmtProdAUD = "npc_sp_par_init_updstmt_prod";
        #endregion

        #region Picture Analysis Product Report
        public const string PictureAnalysisProductReportList = "npc_sp_par_getpa_sch1lst";
        public const string PictureAnalysisProductReportAdd = "npc_sp_par_updpa_schreports";
        public const string SelectionNumbersSearch = "npc_sp_com_getfly_sellst";
        #endregion

        #region Batch Req Modify Queue
        public const string BatchRequestModifyQueueList = "npc_sp_par_get_batreq_list";
        public const string BatchRequestModifyQueueDetail = "npc_sp_par_getpa_filterdetail";
        public const string BatchRequestModifyQueueUpdate = "npc_sp_par_upd_batreq_submit";
        public const string BatchRequestModifyQueueUpdateUserPriority = "npc_sp_par_upd_batreq_assign_usrpriority";
        public const string BatchRequestModifyQueueResequencePriority = "npc_sp_par_upd_batreq_Resequence";
        public const string BatchRequestModifyQueueDelete = "npc_sp_par_del_batchreq";
        #endregion

        #region Batch Req ListQueue ViewStatus
        public const string BatchReqListQueueViewStatusList = "npc_sp_par_get_batreq_viewstatus";
        #endregion

        #region Batch Request View Log
        public const string BatchReqListQueueViewLogList = "npc_sp_par_get_batreq_viewlog";
        #endregion

        #region Batch Request View Errors
        public const string BatchReqListQueueViewErrors = "npc_Sp_par_get_batreq_viewerrors";
        public const string BatchReqListQueueViewErrorsUpdate = "npc_sp_par_upd_batreq_oktoprocess";
        #endregion

        #region Batch Requests 
        public const string BatchRequestsRequestAdd = "npc_sp_par_upd_batreq_submit";
        #endregion

        #region Route/Approval
        public const string RouteApprovalContractSummaryDetails = "npc_sp_par_get_contract_summary_det";
        public const string RouteApprovalStmtDetails = "npc_sp_par_get_stmt_details";
        public const string RouteApprovalContractStatus = "npc_sp_par_updque_route_status";
        public const string RouteApprovalContractApprove = "npc_sp_par_updque_conroute_approve";
        public const string RouteApprovalContractRework = "npc_sp_par_updque_conroute_rework";
        public const string RouteApprovalContractPDFDetail = "npc_sp_par_get_payee_package_details";
        public const string RouteApprovalCommentsList = "npc_sp_par_getque_commentslst";
        public const string RouteApprovalApproveUltimates = "npc_sp_par_updque_conroute_approve_ult";
        #endregion

        #region Print E-Statements
        public const string PrintStmtList = "npc_sp_par_getrep_docwks_list";
        public const string PrintStmtDeliveryType = "npc_sp_par_get_stmt_delivery_type";
        public const string PrintStmtESDDeliveryRequest = "npc_sp_par_upd_esd_del_req_doc";
        public const string PrintStmtESDDeliveryDocExists = "npc_sp_par_get_esd_del_doc_exists";
        public const string PrintStmtContractGrpPackageDetails = "npc_sp_par_get_contract_group_package_details";
        #endregion

        #region Route Queue
        public const string RouteQueueList = "npc_sp_par_getque_routelst";
        public const string RouteQueueReworkUpdate = "npc_sp_par_updque_conroute_rework";
        public const string RouteQueueRouteToSetupUpdate = "npc_sp_par_updque_reroute_setup";
        public const string RouteQueueApproveUpdate = "npc_sp_par_updque_conroute_approve";
        public const string RouteQueueReworkIncomingUpdate = "npc_sp_par_updstmt_incoming_rework";
        public const string RouteQueueDone = "npc_sp_par_updque_conroute_done";
        public const string RouteQueueProcessSubmitUpdate = "npc_sp_par_updque_batreq_submit";
        public const string RouteQueueApprovalStmtList = "npc_sp_par_getque_stmtlst";
        public const string RouteQueueUpdateIncomingStatus = "npc_sp_par_updstmt_incoming_status";
        public const string RouteQueueContractRoutingAUD = "npc_sp_par_updque_conroute_apply";
        public const string RouteQueueUltimateUpdate = "npc_sp_par_updque_conroute_approve_ult";
        public const string RouteQueueHistoricPymtCheckDetails = "npc_sp_par_get_hist_pymt_check_details";
        #endregion

        #region Route Contract
        public const string RouteContractList = "npc_sp_par_getque_conroutelst";

        public const string RouteContractReassignList = "npc_sp_par_getque_stmtroute_activity_lst";
        public const string RouteContractReassignDetail = "npc_sp_par_getque_stmtroutedetail";
        public const string RouteContractReassignUpdate = "npc_sp_par_updque_stmtroute_apply";
        public const string RouteContractReassignProcessIndicator = "npc_sp_par_getque_stmtroute_processind";

        public const string RouteContractAssignOTSUpdate = "npc_sp_par_updque_OTSroute_apply";
        public const string RouteContractRouteList = "npc_sp_par_getque_con_reroute";
        public const string RouteContractRouteAdd = "npc_sp_par_updque_con_reroute";

        public const string RouteContractAssignProcessMgrUpdate = "npc_sp_par_updque_assign_grp_to_processing_manager";
        #endregion        

        #region Delivery Manager
        public const string DeliveryManagerList = "npc_sp_par_getesd_delivery_payee_list";
        public const string DeliveryManagerPymtAutocomplete = "npc_sp_par_get_pymt_status_con_type";
        public const string PayeeSearch = "npc_sp_par_get_contract_payee";
        public const string DeliveryManagerView = "npc_sp_par_getesd_delivery_contact_list";
        public const string DeliveryManagerHoldStmt = "npc_sp_par_setesd_pymt_Comments";
        public const string DeliveryManagerReleaseStmt = "npc_sp_par_setesd_pymt_ResetEmailStatus";
        public const string DeliveryManagerCancelStmt = "npc_sp_par_setesd_pymt_CancelEmailStatus";
        public const string DeliveryManagerHoldPymt = "npc_sp_par_pymt_create_ap";
        public const string DeliveryManagerUpdateDate = "npc_sp_par_pymt_UpdateEmailDate";
        #endregion

        #region Audit DS Drill Down
        public const string AuditDSDrillDownHistoricalDate = "npc_get_min_historical_date";
        public const string AuditDSDrillDownSubmit = "npc_submit_drill_down_request";
        public const string AuditDSDrillDownList = "npc_get_data_staging_drill_down_list";
        public const string AuditDSDrillDownObligatedStmtDate = "npc_get_last_obligated_statement_date";
        public const string AuditDSDrillDownValidateMPMNumber = "npc_validate_mpm_number";
        #endregion

        #region Audit Mapping
        public const string AuditMappingDownloadFile = "U_GET_DS_MAPPING_DATA";
        public const string AuditMappingAccessRights = "u_Is_User_In_Role";
        public const string AuditMappingUpdateMapping = "U_UPDATE_DRILL_DOWN_MAPPING";
        #endregion

        #region Payment Jobs
        public const string PaymentJobsList = "npc_sp_pmq_get_Pymt_Job_Scrn_lst";
        #endregion
    }
}