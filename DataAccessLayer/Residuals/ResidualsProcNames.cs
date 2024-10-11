namespace DataAccessLayer.Residuals
{
    public static class ResProcNames
    {
        #region Process Pymt
        public const string ProcessPymtList = "npc_sp_res_getTV_pymtlst";
        public const string ProcessPymtDetailList = "npc_sp_res_getTV_pymtdetaillst";
        public const string ProcessPymtStatus = "npc_sp_res_get_pymt_status";
        public const string ProcessPymtRerelease = "npc_sp_res_updTV_pymtrerelease";
        public const string ProcessPymtAdjRelease = "npc_sp_res_updTV_pymtadjrelease";
        public const string ProcessPymtHoldUnholdStatus = "npc_sp_res_get_pymt_status_net";
        public const string ProcessPymtHold = "npc_sp_res_updTV_pymthold_net";
        public const string ProcessPymtUnhold = "npc_sp_res_updTV_pymtunhold_net";
        public const string SetupTalentLookupPymtHold = "npc_sp_res_updtal_lookup_pymthold";
        public const string SetupTalentLookupPymtUnhold = "npc_sp_res_updtal_lookup_pymtUnhold";
        #endregion

        #region Setup Talent
        public const string SetupTalentList = "npc_sp_res_getset_taltallst";
        public const string SetupTalentDetail = "npc_sp_res_getset_taldetail_net";
        public const string SetupTalentCompleteDate = "npc_sp_res_getset_prodguildstatus";
        public const string SetupTalentDetailFieldDisplay = "npc_sp_res_getset_taldetailfielddisplay_net";
        public const string SetupTalentR2MList = "npc_sp_res_getset_talr2mlst";
        public const string SetupTalentPymtOverridesList = "npc_sp_res_getset_talpymtoverrideslst";
        public const string SetupTalentDetailAutoCalc = "npc_sp_res_getset_taldetailautocalc_net";
        public const string SetupTalentDetailGuild = "npc_sp_res_getset_taldetailguild";
        public const string SetupTalentDetailPayeeList = "npc_sp_res_getset_taldetailpayeelst_net";
        public const string SetupTalentDetailOverrideStatus = "npc_sp_res_getset_taldetailoverridestatus";
        public const string SetupTalentPayeeList = "npc_sp_res_getset_taldetailpayeedtllst";
        public const string SetupTalentPayeeListUpdate = "npc_sp_res_updset_taldetailpayeedtllst";
        public const string SetupTalentDetailAUD = "npc_sp_res_updset_taldetail_net";
        public const string SetupTalentDetailGetWGA = "npc_sp_res_get_Tal_wga_flags";
        public const string SetupTalentDetailUpdateWGA = "npc_sp_res_updset_wga_tal_prorata";
        public const string SetupTalentDetailSSNDetail = "npc_sp_res_getset_taldetailtalentssnmatch";
        public const string SetupTalentR2MDetailList = "npc_sp_res_getset_taldetailr2mdetaillst";
        public const string SetupTalentR2MAUD = "npc_sp_res_updset_taldetailr2mdetaillst";
        public const string SetupTalentPayeeBeneficList = "npc_sp_res_gettal_payeelst_net";
        public const string SetupTalentPayeeBeneficDetail = "npc_sp_res_gettal_payeedetail";
        public const string SetupTalentPayeeBeneficTotalPercentage = "npc_sp_res_gettal_payeedetail_totalpct";
        public const string SetupTalentPayeeBeneficAUD = "npc_sp_res_updtal_payeedetail";
        public const string SetupTalentReportProductList = "npc_sp_res_getset_talreportsel";
        public const string SetupTalentPymtOverrideDetailList = "npc_sp_res_getset_talpymtoverridesdtlrunlst";
        public const string SetupTalentPymtOverrideAUD = "npc_sp_res_updset_talpymtoverridesdtlrunlst";
        public const string SetupTalentPymtOverrideLevelDetailList = "npc_sp_res_getset_talpymtoverridesdtllevellst";
        public const string SetupTalentPymtOverrideLevelAUD = "npc_sp_res_updset_talpymtoverridesdtllevellst";
        public const string SetupTalentPymtOverrideZoneDetailList = "npc_sp_res_getset_talpymtoverridesdtlzonelst";
        public const string SetupTalentPymtOverrideZoneAUD = "npc_sp_res_updset_talpymtoverridesdtlzonelst";
        public const string SetupTalentAdvanceList = "npc_sp_res_getset_talent_advance";
        public const string SetupTalentAdvanceEarnedDetailsList = "npc_sp_res_get_talent_advance_earned";
        public const string SetupTalentAdvanceDetailsList = "npc_sp_res_get_talent_advance_by_advance_id";
        public const string SetupTalentAdvanceExcelExportList = "npc_sp_res_getset_talent_advance_for_excel_export";
        public const string SetupTalentAdvanceEarnedExcelExportList = "npc_sp_res_get_talent_advance_earned_for_excel_export";
        public const string SetupTalentAdvanceUserRoleList = "npc_sp_com_get_user_application_role";
        public const string SetupTalentAdvanceAUD = "npc_sp_res_upd_talent_advance";
        #endregion

        #region Process Monitor
        public const string ProcessMonitorList = "npc_sp_res_getTV_monitor_productstatus_net";
        public const string ProcessMonitorProductResort = "npc_sp_res_getTV_monitor_product_resort";
        public const string ProcessMonitorValidateDriver = "npc_sp_res_getTV_monitor_validate_driver";
        public const string ProcessMonitorReject = "npc_sp_res_updTV_monitor_reject";
        public const string ProcessMonitorDefer = "npc_sp_res_updTV_monitor_defer";
        public const string ProcessMonitorUnDefer = "npc_sp_res_updTV_monitor_undefer";
        public const string ProcessMonitorApprove = "npc_sp_res_updTV_monitor_approve";
        public const string ProcessMonitorReturnToPrep = "npc_sp_res_updTV_monitor_return_to_prep";
        public const string ProcessMonitorCertify = "npc_sp_res_updTV_monitor_certify";
        public const string ProcessMonitorRelease = "npc_sp_res_updTV_monitor_release";
        public const string ProcessMonitorCleanup = "npc_sp_res_updTV_monitor_validate_cleanup_results";
        public const string ProcessMonitorValidate = "npc_sp_res_updTV_monitor_validate_results";
        public const string ProcessMonitorValidateCleanup = "npc_sp_res_updTV_monitor_validate_cleanup";
        public const string ProcessMonitorGuildReport = "npc_sp_res_gettv_monitor_guildrptdetl";
        public const string ProcessMonitorMergeRequest = "npc_sp_res_upd_guild_merge_batch_request_details";
        public const string ProcessMonitorValidateNextDayRecord = "npc_sp_res_validate_nextday_record";
        #endregion

        #region Setup Status
        public const string SetupStatusDetail = "npc_sp_res_getset_statusSer";
        public const string SetupStatusList = "npc_sp_res_getset_statusser_obligation";
        public const string SetupStatusAUD = "npc_sp_res_updset_status";
        public const string SetupStatusGuildDetail = "npc_sp_res_getset_statusser_oblig_guild";
        public const string SetupStatusGuildR2MDetail = "npc_sp_res_getset_statusser_oblig_guildgridDtl";
        public const string SetupStatusNavigateProduct = "npc_sp_res_getprd_navigate";
        public const string SetupStatusGuildDetailUpdate = "npc_sp_res_updset_status_guild";
        #endregion

        #region Process Paymt Adjustments
        public const string PymtAdjustmentsList = "npc_sp_res_getTV_pymtadjlst";
        public const string PymtAdjustmentsDetail = "npc_sp_res_getTV_pymtadjdetail";
        public const string PymtAdjustmentsR2MGroupVerified = "npc_sp_res_getTV_r2mgroupVerified";
        public const string PymttAdjustmentsAUD = "npc_sp_res_updTV_pymtadjdetail";
        public const string PymtAdjustmentsPeriod = "npc_sp_res_getTV_pymtadjperiod";
        #endregion

        #region Process Initiate and Batch Detail
        public const string ProcessInitiateList = "npc_sp_res_getTV_procbatchlist";
        public const string ProcessInitiatePriority = "npc_sp_res_updbatch_priority";
        public const string ProcessInitiateBatchDetailList = "npc_sp_res_getTV_procbatchdetaillist";
        public const string ProcessInitiateBatchDetailErrorList = "npc_sp_res_getTV_procbatchdetailerrorlist";
        public const string ProcessInitiateAdd = "npc_sp_res_updbatch_init";
        public const string ProcessInitiateDelete = "npc_sp_res_updbatch_delete";
        public const string ProcessInitiateProductList = "npc_sp_res_getTV_procbatchdetailprodlist_net";
        public const string ProcessInitiateProductDetail = "npc_sp_res_getprd_detail";
        #endregion

        #region Process HVAllocation
        public const string ProcessHVAllocationList = "npc_sp_res_getTV_ManAllocLst";
        public const string ProcessHVAllocationDetailList = "npc_sp_res_getTV_ManAllocDetl";
        public const string ProcessHVAllocationAUD = "npc_sp_res_updTV_ManAllocDetl";
        #endregion

        #region Rules Guild Obligation
        public const string RulesGuildObligationContractHier = "npc_sp_res_getcon_conhierlst";
        public const string RulesGuildHeaderDetail = "npc_sp_res_getcon_conheader";
        public const string RulesGuildObligationCalculationMatrix = "npc_sp_res_getcon_gldoblmfmcalclst";
        public const string RulesGuildObligationDetailsSel = "npc_sp_res_getcon_gldobldtlsel";
        public const string RulesGuildObligationDetail = "npc_sp_res_getcon_gldobldtl";
        public const string RulesGuildObligationCopy = "npc_sp_res_updcon_gldoblmfmcopy";
        public const string RulesGuildObligationRES02 = "npc_sp_res_getcon_gldoblRES02dtl";
        public const string RulesGuildObligationRES02BaseDetails = "npc_sp_res_getcon_gldoblRES02basedtl";
        public const string RulesGuildObligationRES03Detail = "npc_sp_res_getcon_gldoblRES03dtl";
        public const string RulesGuildObligationRES04Exclusive = "npc_sp_res_getcon_gldoblRES04dtl_exclusive";
        public const string RulesGuildObligationRES04Detail = "npc_sp_res_getcon_gldoblRES04dtl";
        public const string RulesGuildObligationRES05Exclusive = "npc_sp_res_getcon_gldoblRES05dtl_exclusive";
        public const string RulesGuildObligationRES06 = "npc_sp_res_getcon_gldoblRES06dtl";
        public const string RulesGuildObligationRES07 = "npc_sp_res_getcon_gldoblRES07dtl";
        public const string RulesGuildObligationRES08R2M = "npc_sp_res_getcon_gldoblRES08dtlR2M";
        public const string RulesGuildObligationRES08Detail = "npc_sp_res_getcon_gldoblRES08dtl";
        public const string RulesGuildObligationRES08DetailTalCeiling = "npc_sp_res_getcon_gldoblRES08dtlTalCeiling";
        public const string RulesGuildObligationRES08DetailR2M = "npc_sp_res_getcon_gldoblRES08dtlR2M";
        public const string RulesGuildObligationRES13 = "npc_sp_res_getcon_gldoblRES13dtl";
        public const string RulesGuildObligationRES15 = "npc_sp_res_getcon_gldoblRES15dtl";
        public const string RulesGuildObligationRES17 = "npc_sp_res_getcon_gldoblRES17dtlplateau";
        public const string RulesGuildObligationRES18 = "npc_sp_res_getcon_gldoblRES18dtl";
        public const string RulesGuildObligationRES22 = "npc_sp_res_getcon_gldoblRES22dtl";
        public const string RulesGuildObligationRES24 = "npc_sp_res_getcon_gldoblRES24dtl";
        public const string RulesGuildObligationRES25 = "npc_sp_res_getcon_gldoblRES25dtl";
        public const string RulesGuildObligationRES26 = "npc_sp_res_getcon_gldoblRES26dtl";
        public const string RulesGuildObligationRES27 = "npc_sp_res_getcon_gldoblRES27dtl";
        public const string RulesGuildObligationRES28Details = "npc_sp_res_getcon_gldoblRES28dtl";
        public const string RulesGuildObligationRES28ContractType = "npc_sp_res_getcon_gldoblRES28contracttypedtl";
        public const string RulesGuildObligationRES29Details = "npc_sp_res_getcon_gldoblRES29dtl";
        public const string RulesGuildObligationRES29DetailfreeWin = "npc_sp_res_getcon_gldoblRES29dtlfreewin";
        public const string RulesGuildObligationRES30 = "npc_sp_res_getcon_exhibtnRES30dtl";
        public const string RulesGuildObligationRES31 = "npc_sp_res_getcon_exhibtnRES31dtl";
        public const string RulesGuildObligationRES31SubscriberFactor = "npc_sp_res_get_subs_factorRES31dtl";
        public const string RulesGuildObligationRES31TalentCeiling = "npc_sp_res_getcon_gldoblRES31dtlTalCeiling";
        public const string RulesGuildObligationDetailRevItemList = "npc_sp_res_getcon_gldobldtlrevitemlst";
        public const string RulesGuildObligationDetaillJobCategory = "npc_sp_res_getcon_gldobldtl_jobcat";
        public const string RulesGuildObligationDetailAUD = "npc_sp_res_updcon_gldobldtl";
        public const string RulesGuildObligationRES02UpdateDetail = "npc_sp_res_getcon_gldoblRES02dtldtl";
        public const string RulesGuildObligationRES02BaseUpdateDetail = "npc_sp_res_getcon_gldoblRES02dtldtlbase";
        public const string RulesGuildObligationRES03UpdateDetail = "npc_sp_res_getcon_gldoblRES03dtldtl";
        public const string RulesGuildObligationRES04UpdateDetail = "npc_sp_res_getcon_gldoblRES04dtldtl";
        public const string RulesGuildObligationRES04ExclusiveUpdateDetail = "npc_sp_res_getcon_gldoblRES04dtldtl_exclusive";
        public const string RulesGuildObligationRES05ExclusiveUpdateDetail = "npc_sp_res_getcon_gldoblRES05dtldtl_exclusive";
        public const string RulesGuildObligationRES06UpdateDetail = "npc_sp_res_getcon_gldoblRES06dtldtl";
        public const string RulesGuildObligationRES07UpdateDetail = "npc_sp_res_getcon_gldoblRES07dtldtl";
        public const string RulesGuildObligationRES08UpdateDetail = "npc_sp_res_getcon_gldoblRES08dtldtl";
        public const string RulesGuildObligationRES08TalCeilUpdateDetail = "npc_sp_res_getcon_gldoblRES08dtldtlTalCeil";
        public const string RulesGuildObligationRES05UpdateDetail = "npc_sp_res_getcon_gldoblRES05dtldtl";
        public const string RulesGuildObligationRES13UpdateDetail = "npc_sp_res_getcon_gldoblRES13dtldtl";
        public const string RulesGuildObligationRES15UpdateDetail = "npc_sp_res_getcon_gldoblRES15dtldtl";
        public const string RulesGuildObligationRES17PlateauUpdateDetail = "npc_sp_res_getcon_gldoblRES17dtldtlplateau";
        public const string RulesGuildObligationRES18UpdateDetail = "npc_sp_res_getcon_gldoblRES18dtldtl";
        public const string RulesGuildObligationRES22UpdateDetail = "npc_sp_res_getcon_gldoblRES22dtldtl";
        public const string RulesGuildObligationRES24UpdateDetail = "npc_sp_res_getcon_gldoblRES24dtldtl";
        public const string RulesGuildObligationRES25UpdateDetail = "npc_sp_res_getcon_gldoblRES25dtldtl";
        public const string RulesGuildObligationRES26UpdateDetail = "npc_sp_res_getcon_gldoblRES26dtldtl";
        public const string RulesGuildObligationRES27UpdateDetail = "npc_sp_res_getcon_gldoblRES27dtldtl";
        public const string RulesGuildObligationRES28UpdateDetail = "npc_sp_res_getcon_gldoblRES28dtldtl";
        public const string RulesGuildObligationRES28ContractTypeDetailUpdateDetail = "npc_sp_res_getcon_gldoblRES28contracttypedtldtl";
        public const string RulesGuildObligationRES29UpdateDetail = "npc_sp_res_getcon_gldoblRES29dtldtl";
        public const string RulesGuildObligationRES29FreeWinUpdateDetail = "npc_sp_res_getcon_gldoblRES29dtldtlfreewin";
        public const string RulesGuildObligationRES02AUD = "npc_sp_res_updcon_gldoblRES02dtldtl";
        public const string RulesGuildObligationRES02BaseAUD = "npc_sp_res_updcon_gldoblRES02dtldtlbase";
        public const string RulesGuildObligationRES03AUD = "npc_sp_res_updcon_gldoblRES03dtldtl";
        public const string RulesGuildObligationRES04AUD = "npc_sp_res_updcon_gldoblRES04dtldtl";
        public const string RulesGuildObligationRES04ExclusiveAUD = "npc_sp_res_updcon_gldoblRES04dtldtl_exclusive";
        public const string RulesGuildObligationRES05ExclusiveAUD = "npc_sp_res_updcon_gldoblRES05dtldtl_exclusive";
        public const string RulesGuildObligationRES06AUD = "npc_sp_res_updcon_gldoblRES06dtldtl";
        public const string RulesGuildObligationRES07AUD = "npc_sp_res_updcon_gldoblRES07dtldtl";
        public const string RulesGuildObligationRES08AUD = "npc_sp_res_updcon_gldoblRES08dtldtl";
        public const string RulesGuildObligationRES08TalCeilingAUD = "npc_sp_res_updcon_gldoblRES08dtldtlTalCeil";
        public const string RulesGuildObligationRES05AUD = "npc_sp_res_updcon_gldoblRES05dtldtl";
        public const string RulesGuildObligationRES12AUD = "npc_sp_res_updcon_gldoblRES05dtldtl";
        public const string RulesGuildObligationRES13AUD = "npc_sp_res_updcon_gldoblRES13dtldtl";
        public const string RulesGuildObligationRES15AUD = "npc_sp_res_updcon_gldoblRES15dtldtl";
        public const string RulesGuildObligationRES17PlateauAUD = "npc_sp_res_updcon_gldoblRES17dtldtlplateau";
        public const string RulesGuildObligationRES18AUD = "npc_sp_res_updcon_gldoblRES18dtldtl";
        public const string RulesGuildObligationRES22AUD = "npc_sp_res_updcon_gldoblRES22dtldtl";
        public const string RulesGuildObligationRES24AUD = "npc_sp_res_updcon_gldoblRES24dtldtl";
        public const string RulesGuildObligationRES25AUD = "npc_sp_res_updcon_gldoblRES25dtldtl";
        public const string RulesGuildObligationRES26AUD = "npc_sp_res_updcon_gldoblRES26dtldtl";
        public const string RulesGuildObligationRES27AUD = "npc_sp_res_updcon_gldoblRES27dtldtl";
        public const string RulesGuildObligationRES28AUD = "npc_sp_res_updcon_gldoblRES28dtldtl";
        public const string RulesGuildObligationRES28ContractTypeDetailAUD = "npc_sp_res_updcon_gldoblRES28contracttypedtl";
        public const string RulesGuildObligationRES29AUD = "npc_sp_res_updcon_gldoblRES29dtldtl";
        public const string RulesGuildObligationRES29FreeWinAUD = "npc_sp_res_updcon_gldoblRES29dtldtlfreewin";
        public const string RulesGuildObligationRES30AUD = "npc_sp_res_upd_contract_stream_rev_pct_RES30dtl";
        public const string RulesGuildObligationRES31ExhibitionYearAUD = "npc_sp_res_upd_contract_exhibition_year_RES31dtl";
        public const string RulesGuildObligationRES31SubscriberFactorAUD = "npc_sp_res_upd_contract_subscriber_factor_RES31dtl";
        public const string RulesGuildObligationRES31TalentCeilingAUD = "npc_sp_res_upd_talent_ceiling_RES31dtl";
        public const string RulesGuildObligationRES05Detail = "npc_sp_res_getcon_gldoblRES05dtl";
        #endregion

        #region Process Pay TV
        public const string ProcessPayTVList = "npc_sp_res_updTV_paytvlst";
        public const string ProcessPayTVDetail = "npc_sp_res_getTV_paytvdetail";
        public const string ProcessPayTVAUD = "npc_sp_res_updTV_paytvdetail";
        public const string ProcessPayTVSubscriberList = "npc_sp_res_getcon_tabsubmaint_lst";
        public const string ProcessPayTVSubscriberDetail = "npc_sp_res_getcon_tabsubmaint_detail";
        public const string ProcessPayTVSubscriberAUD = "npc_sp_res_updcon_tabsubmaint_detail";
        public const string ProcessPayTVSubscriberExtract = "npc_sp_res_getcon_tabsubmaint_lst_extract_net";
        #endregion

        #region Setup Product Item Hier
        public const string SetupProductDetailItemHierList = "npc_sp_res_getSetTVPrd_ItmHierLst_net";
        public const string SetupProductDetailItemHierIncExcDetail = "npc_sp_res_getsetTVPrd_itemIncExcDetl";
        public const string SetupProductDetailItemHierIncExcAUD = "npc_sp_res_updsetTVPrd_itemIncExcDetl_net";
        public const string SetupProductDetailItemHierDefinitionDetail = "npc_sp_res_getSetTVPrd_ItmHierItmDefDetl";
        public const string SetupProductDetailItemHierDefinitionTree = "npc_sp_res_getSetTVPrd_ItmHierGlItmLst";
        public const string SetupProductDetailItemHierDefinitionList = "npc_sp_res_getsetTVPrd_itemlst";
        public const string SetupProductDetailItemHierDefinitionAUD = "npc_sp_res_updSetTVPrd_ItmHierItmDefDetl";
        public const string SetupProductDetailItemHierAdjustmentDetail = "npc_sp_res_getsetTVPrd_itemAdjDetl";
        public const string SetupProductDetailItemHierAdjustmentAUD = "npc_sp_res_updsetTVPrd_itemAdjDetl_net";
        public const string SetupProductDetailItemHierItemDetail = "npc_sp_res_getSetTVPrd_ItmHierItmDetl";
        public const string SetupProductDetailItemHierItemDetailAUD = "npc_sp_res_updSetTVPrd_ItmHierItmDetl_net";
        public const string SetupProductDetailItemHierProductVerionAUD = "npc_sp_res_updSetTVPrd_ItmHierProdVersion_net";
        public const string SetupProductDetailItemHierCopyProductDetail = "npc_sp_res_getSetTVPrd_ItmHierCopyPrdLst";
        public const string SetupProductDetailItemHierCopyProductAUD = "npc_sp_res_updSetTVPrd_ItmHierCopyProd";
        #endregion

        #region Rules Tables Calc Formulas
        public const string RulesTablesCalcFormulasList = "npc_sp_res_getTVtab_con_formulaLst";
        public const string RulesTablesCalcFormulasDetail = "npc_sp_res_getTVtab_con_formulaDetail";
        public const string RulesTablesCalcFormulasAUD = "npc_sp_res_updTVtab_con_formulaDetail";
        public const string RulesTablesCalcFormulasGuildList = "npc_sp_res_getTVtab_con_formulaGuildLst";
        public const string RulesTablesCalcFormulasMarketList = "npc_sp_res_getTVtab_con_formulaMktMtrxLst";
        public const string RulesTablesCalcFormulasMarketMatrixList = "npc_sp_res_getTVtab_con_formula_mktmtrx";
        #endregion

        #region Setup Product Multiple Product List
        public const string SetupProductDetailMultiProdList = "npc_sp_res_getset_multiple_product_rel";
        public const string SetupProductDetailMultiProdDetail = "npc_sp_res_get_multiple_product_detail";
        public const string SetupProductDetailMultiProdAUD = "npc_sp_res_getset_multiple_product_alloc";
        #endregion

        #region Setup Product Detail
        public const string ProductDetailStreamingDate = "npc_sp_res_getset_prod_streamingdate";
        public const string ProductDetailAUD = "npc_sp_res_updprd_detail";
        public const string ProductDetailStreamingDateAUD = "npc_sp_res_updprd_streaming_dt";
        public const string ProductDetailAllocationExcludesList = "npc_sp_res_getset_proddetail_alloc_excludes";
        #endregion

        #region Setup Product Detail Revenue Allocation
        public const string RevenueAllocationList = "npc_sp_res_get_revenue_allocation_indicator";
        public const string RevenueAllocationAUD = "npc_sp_res_upd_revenue_allocation_indicator";
        #endregion

        #region Setup Product Detail Streaming Dates
        public const string StreamingDatesList = "npc_sp_res_getavail_streaming_dates_list";
        #endregion

        #region Rev Matrix Extract Report
        public const string RevMatrixExtractReportAUD = "npc_sp_res_updTV_revenue_matrix_batch_submit";
        #endregion

        #region Rules Tables Time Slot Conversion
        public const string RulesTablesTimeSlotConversionList = "npc_sp_res_getTV_tabtimeslotconvlst";
        public const string RulesTablesTimeSlotConversionDetail = "npc_sp_res_getTV_tabtimeslotconvdtl";
        public const string RulesTablesTimeSlotConversionAUD = "npc_sp_res_updTV_tabtimeslotconvdtl";
        #endregion

        #region Setup Product Detail TalentList
        public const string SetupProductTalentList = "npc_sp_res_get_product_talent_list";
        public const string SetupProductTalentListWorkingTable = "npc_sp_res_get_product_talent_list_working_table";
        public const string SetupProductTalentPayeeDetail = "npc_sp_res_get_talent_payee_looup_using_empl_id";
        public const string SetupProductTalentFieldDisplay = "npc_sp_res_getset_taldetailfielddisplay_All";
        public const string SetupProductTalentWorkingTableUpdate = "npc_sp_res_upd_product_talent_list_working_table";
        public const string SetupProductTalentWorkingTableDelete = "npc_sp_res_updset_product_talent_list_working_table";
        public const string SetupProductTalentContractList = "npc_sp_res_getset_taldetailcontractlst";
        #endregion

        #region Rules Contract Due Dates
        public const string RulesContractDueDatesList = "npc_sp_res_getcon_converduedatelst";
        public const string RulesContractDueDatesDetail = "npc_sp_res_getcon_converduedate";
        public const string RulesContractDueDatesAUD = "npc_sp_res_updcon_converduedate";
        #endregion

        #region Rules Contract Pension Groups
        public const string RulesContractPensionGroupsList = "npc_sp_res_getcon_conpengrplst";
        public const string RulesContractPensionGroupsDetail = "npc_sp_res_getcon_conpengrpdetl";
        public const string RulesContractPensionGroupsAUD = "npc_sp_res_updcon_conpengrpdetl";
        #endregion

        #region Rules Contract Allocation
        public const string RulesContractAllocationList = "npc_sp_res_getcon_converalloclst";
        public const string RulesContractAllocationDetail = "npc_sp_res_getcon_converallocdetail";
        public const string RulesContractAllocationAUD = "npc_sp_res_updcon_converallocdetail";
        #endregion

        #region Rules Minimums Contract Type List
        public const string RulesMinimumsContractTypeList = "npc_sp_res_getTVRule_Min_JobCateglst";
        public const string RulesMinimumsContractTypeListDetail = "npc_sp_res_getTVRule_Min_JobCateg_detl";
        public const string RulesMinimumsContractTypeListAUD = "npc_sp_res_updTVRule_Min_JobCateg_detl";
        #endregion

        #region Rules Minimums Initial Compensation
        public const string RulesMinimumInitialCompensationList = "npc_sp_res_getcon_mindircomplst";
        public const string RulesMinimumInitialCompensationDetail = "npc_sp_res_getcon_mindircompdtl";
        public const string RulesMinimumInitialCompensationAUD = "npc_sp_res_updcon_mindircompdtl";
        public const string RulesMinimumInitialCompensationHistoryList = "npc_sp_res_getcon_mindircomphistlst";
        #endregion

        #region Rules Initial Compensation By Job Category
        public const string RulesInitialCompByJobCategoryList = "npc_sp_res_getTVRule_Min_InitComp_by_MFM_net";
        public const string RulesInitialCompByJobCategoryAUD = "npc_sp_res_updTVRule_InitComp_by_MFM_MinDetl_net";
        public const string RulesInitialCompByJobCategoryHistory = "npc_sp_res_getcon_mindircompbyjobcategoryhistlst";
        #endregion

        #region Rules Minimums By Made For Market
        public const string RulesMinimumsByMadeForMarketList = "npc_sp_res_getTVRule_Min_Minlst_by_MFM_net";
        public const string RulesMinimumsByMadeForMarketAUD = "npc_sp_res_updTVRule_Min_by_MFM_MinDetl_net";
        public const string RulesMinimumsByMadeForMarketHistory = "npc_sp_res_getTVRule_Min_by_MFM_MinHistlst_net";
        #endregion

        #region Rules Contract Hierarchy
        public const string RulesContractGuildDetail = "npc_sp_res_getcon_conguilddetaillst";
        public const string RulesContractGuildAUD = "npc_sp_res_updcon_conguilddetail";
        public const string RulesContractContractDetail = "npc_sp_res_getcon_condetail";
        public const string RulesContractContractAUD = "npc_sp_res_updcon_condetail_net";
        public const string RulesContractVersionDetail = "npc_sp_res_getcon_converdetail";
        public const string RulesContractVersionAUD = "npc_sp_res_updcon_converdetail_net";
        #endregion

        #region Rules Minimums Prime Time Base
        public const string RulesMinimumsPrimeTimeBaseList = "npc_sp_res_gettvrule_min_ptblst";
        public const string RulesMinimumsPrimeTimeBaseAUD = "npc_sp_res_updtvrulemin_ptbdetl";
        public const string RulesMinimumsPrimeTimeBaseHistoryList = "npc_sp_res_gettvrule_min_ptbhistlst";
        #endregion

        #region Rules Minimums
        public const string RulesMinimumsList = "npc_sp_res_getTVRule_Min_Minlst_net";
        public const string RulesMinimumsAUD = "npc_sp_res_updTVRuleMin_MinDetl_net";
        public const string RulesMinimumsHistory = "npc_sp_res_getTVRule_Min_MinHistlst_net";
        #endregion

        #region Rules Minimums Time and Salary Unit
        public const string RulesMinimumsTimeSalaryUnitsList = "npc_sp_res_getTVRule_Min_TSUlst";
        public const string RulesMinimumsTimeSalaryUnitsAUD = "npc_sp_res_updTVRuleMin_TSUDetl";
        public const string RulesMinimumsTimeSalaryUnitsHistoryList = "npc_sp_res_getTVRule_Min_TSUHistlst";
        #endregion

        #region Rules Tables Allocation Base List
        public const string RulesTablesAllocationBaseList = "npc_sp_res_getTV_taballocbaselst";
        public const string RulesTablesAllocationBaseAUD = "npc_sp_res_updTV_allocationBaseDtl";
        #endregion

        #region Rules Pension
        public const string RulesPensionPercentList = "npc_sp_res_getTVRule_Pen_PenPctLst";
        public const string RulesPensionPercentAUD = "npc_sp_res_updTVRulePen_PenPctDetl";
        public const string RulesPensionPercentHistoryList = "npc_sp_res_getTVRule_Pen_PenPctHistLst";
        public const string RulesPensionCeilingList = "npc_sp_res_getTVRule_Pen_PenCeilingLst";
        public const string RulesPensionCeilingAUD = "npc_sp_res_updTVRulePen_PenCeilingDetl";
        public const string RulesPensionCeilingHistoryList = "npc_sp_res_getTVRule_Pen_PenCeilingHistLst";
        public const string RulesPensionCodesList = "npc_sp_res_getTVRule_Pen_PenCodeLst";
        public const string RulesPensionCodesDetail = "npc_sp_res_getTVRulePen_PenCodeDetl";
        public const string RulesPensionCodesAUD = "npc_sp_res_updTVRulePen_PenCodeDetl";
        #endregion

        #region Rules Minimums Allocation by Job Category Unit
        public const string RulesMinimumsAllocationJobCatList = "npc_sp_res_getTVRule_Min_AllocJobCateglst_net";
        public const string RulesMinimumsAllocationJobCatAUD = "npc_sp_res_updTVRuleMin_AllocJobCategDetl";
        #endregion

        #region Rules Minimums Allocation by Job Category Unit History
        public const string RulesMinimumsAllocationJobCatHistoryList = "npc_sp_res_getTVRule_Min_AllocJobCategHistlst";
        #endregion

        #region Process Reports Payments Extract
        public const string ProcessReportsPymtsExtractAUD = "npc_sp_res_updTV_reports_payments_extract_batch_submit";
        public const string ProcessReportsPymtsExtractList = "npc_sp_res_getTV_reports_payment_extracts";
        #endregion

        #region Process Reports Payments Extract For SAG
        public const string ProcessReportsPymtsExtractForSAGList = "npc_sp_res_getTV_reports_payment_extracts_SAG";
        #endregion

        #region Process Reports Forecasting Extract
        public const string ProcessReportsForecastingExtractAUD = "npc_sp_res_getTV_reports_extract_net";
        #endregion

        #region Process Reports Re-Bill Extract
        public const string ProcessReportsReBillExtractProductList = "npc_sp_res_gettv_reports_nwrebill_prodlst";
        public const string ProcessReportsReBillExtractAUD = "npc_sp_res_gettv_reports_nwrebill_email_net";
        #endregion

        #region Process Reports Estimating Extract
        public const string ProcessReportsEstimatingExtractAUD = "npc_sp_res_gettv_reports_estimate";
        #endregion

        #region Process Reports Audit Reports
        public const string ProcessReportsAuditReportsAdjAUD = "npc_sp_res_gettv_reports_calc_adj_rpt";
        public const string ProcessReportsAuditReportsRevExpAUD = "npc_sp_res_gettv_reports_revexp";
        public const string ProcessReportsAuditReportsCalcItemAUD = "npc_sp_res_gettv_reports_calc_item_rpt";
        public const string ProcessReportsAuditReportsList = "npc_sp_res_gettv_reports_auditrptlst_net";
        #endregion

        #region Process Reports EP/Paris Payment Comparison
        public const string ProcessReportsEPParisPaymentComparisonAUD = "npc_sp_res_gettv_reports_eppymtcompare_email_net";
        #endregion

        #region Process Reports Pension Extract
        public const string ProcessReportsPensionExtractAUD = "npc_sp_res_updTV_reports_pension_extract_batch_submit";
        #endregion

        #region Process Reports Residuals Status
        public const string ProcessReportsResidualsStatusAUD = "npc_sp_res_gettv_reports_residuals_status_extract_net";
        #endregion

        #region Process Reports Obligation Detail Extract
        public const string ProcessReportsObligationDetailExtractAUD = "npc_sp_res_updTV_reports_obligation_extract_batch_submit";
        public const string ProcessReportsObligationDetailExtractList = "npc_sp_res_getTV_reports_Obligation_extracts";
        #endregion

        #region Process Reports Guild Revenue By WorldArea Extract
        public const string ProcessReportsGuildRevenueExtractAUD = "npc_sp_res_updTV_reports_guild_revenue_by_worldarea_extract_batch_submit";
        public const string ProcessReportsGuildRevenueExtractList = "npc_sp_res_getTV_reports_guild_revenue_by_worldarea_extracts";
        #endregion

        #region Process Reports SAP Payment Request Extract
        public const string ProcessReportsSAPPaymentRequestExtractAUD = "npc_sp_res_updTV_reports_sap_payment_request_batch_submit";
        public const string ProcessReportsSAPPaymentRequestExtractList = "npc_sp_res_getTV_reports_sap_payment_request_extracts";
        #endregion

        #region SAP Market Format Mapping List
        public const string RulesTablesSAPMktFmtMappingList = "npc_sp_res_get_SAP_Market_Format_Mapping_List";
        public const string RulesTablesSAPMktFmtMappingAUD = "npc_sp_res_upd_SAP_Market_Format_Mapping_List";
        #endregion

        #region SAP GL Account Mapping List
        public const string RulesTablesSAPGLAccMappingList = "npc_sp_res_get_SAP_GL_Account_Mapping_List";
        public const string RulesTablesSAPGLAccMappingAUD = "npc_sp_res_upd_SAP_GL_Account_Mapping_List";
        #endregion

        #region Setup Talent Lookup
        public const string SetupTalentLookupPymtHoldsList = "npc_sp_res_gettal_lookup_pymthld_lst";
        public const string SetupTalentLookupPymtHoldsHeader = "npc_sp_res_gettal_lookup_pymthld_lsthdr";
        public const string SetupTalentLookupPymtHoldsDetail = "npc_sp_res_gettal_lookup_pymthld_det";
        public const string SetupTalentLookupPymtHoldsDetailHeader = "npc_sp_res_gettal_lookup_pymthld_dethdr";

        public const string SetupTalentLookupProductList = "npc_sp_res_gettal_lookup_prod_talent_lst";
        public const string SetupTalentLookupProductDetail = "npc_sp_res_gettal_payeelst_lookup_sel";
        public const string SetupTalentLookupProductAdd = "npc_sp_res_updtal_lookup_payeedetailadd_net";
        public const string SetupTalentLookupProductUpdate = "npc_sp_res_updtal_lookup_payeedetail_net";
        public const string SetupTalentLookupProductPayeeList = "npc_sp_res_gettalent_payeelst";
        #endregion

        #region Setup Product Detail Guild/Contract Setup
        public const string SetupProductGuildContractSetupPercentageMgrList = "npc_sp_res_getset_prodcontractguild_pctdetail_mgr";
        public const string SetupProductGuildContractSetupPercentagePrepList = "npc_sp_res_getset_prodcontractguild_pctdetail_prep";
        public const string SetupProductGuildContractSetupCalculationList = "npc_sp_res_getset_proddetail_calc_overrides";
        public const string SetupProductGuildContractSetupGuildStatus = "npc_sp_res_validate_product_guilds_total";
        public const string SetupProductGuildContractSetupCalculationStatus = "npc_sp_res_get_product_calc_status";
        public const string SetupProductGuildContractSetupR2MStatus = "npc_sp_res_check_guild_r2m_status";
        public const string SetupProductGuildContractSetupWorkingTableStatus = "npc_sp_res_get_product_talent_list_working_table_guild_status";
        public const string SetupProductGuildContractSetupUpdatePercentageMgr = "npc_sp_res_updset_prodcontractguild_pctdetail_mgr";
        public const string SetupProductGuildContractSetupUpdatePercentagePrep = "npc_sp_res_updset_prodcontractguild_pctdetail_prep";
        #endregion

        #region Rules Templates
        public const string RulesTemplatesTerritoryPercentageList = "npc_sp_res_getTVRule_Temp_TerrPctTemplateLst";
        public const string RulesTemplatesTerritoryPercentageAUD = "npc_sp_res_updTVRuleTemp_TerrPctTempDetl";

        public const string RulesTemplatesTerritoryList = "npc_sp_res_getTVRule_Temp_TerrPctlst";
        public const string RulesTemplatesTerritoryDetail = "npc_sp_res_getTVRule_Temp_TerrPctDetail";
        public const string RulesTemplatesTerritoryAUD = "npc_sp_res_updTVRule_Temp_TerrPctDetl";
        #endregion

        #region Setup Product Detail Copy Setup
        public const string SetupProductCopySetupGuildList = "npc_sp_res_getset_prodepisodecopy_guildlst";
        public const string SetupProductCopySetupEpisodeList = "npc_sp_res_getset_prodepisodecopy_episodelst";
        public const string SetupProductCopySetupAUD = "npc_sp_res_updset_prod_episodecopy";
        #endregion

        #region Delete Talent
        public const string SetupProductDeleteTalentAUD = "npc_sp_res_updprd_taldelete";
        #endregion

        #region Setup Product Detail Season - View Episodes
        public const string SetupProductViewEpisodeList = "npc_sp_res_getset_prodepisodelst";
        #endregion

        #region Setup Product Detail Season - Complete
        public const string SetupProductSeasonComplete = "npc_sp_res_updprd_talcomplete";
        #endregion

        #region Availability Dates
        public const string AvailabilityDatesAddList = "npc_sp_res_get_product_availablity_date_add_mode";
        public const string AvailabilityDatesEditList = "npc_sp_res_get_product_availablity_date_edit_mode";
        public const string AvailabilityDatesAUD = "npc_sp_res_upd_product_availablity_date";
        #endregion

        #region Queue Usage
        public const string QueueUsageList = "npc_sp_res_getque_usg_trigrunlst_net";
        public const string QueueUsageAUD = "npc_sp_res_updque_usg_trigrun_submit";
        public const string QueueUsageTriggeringRunList = "npc_sp_res_getTV_usagetriggeringrundetail";
        public const string QueueUsageTriggeringRunDetail = "npc_sp_res_getTV_usagetriggeringrunnbr";
        public const string QueueUsageTriggeringRunAUD = "npc_sp_res_updTV_usagetriggeringrundetail";
        public const string QueueUsageMassDetail = "npc_sp_res_getTV_usage_massdetail";
        public const string QueueUsageMassDetailAUD = "npc_sp_res_updTV_usage_massdetail";
        public const string QueueUsageUploadUsageAUD = "npc_sp_res_updset_usage_interfaced_upload";
        public const string MarketSelectionSearch = "npc_sp_res_getusage_mktxref_lst";
        #endregion

        #region Process Advances Earned
        public const string ProcessAdvancesEarnedList = "npc_sp_res_getTV_talent_advance";
        #endregion

        #region Process Reports Talent Advance Extract
        public const string ProcessReportsTalentAdvanceExtractAUD = "npc_sp_res_updTV_reports_talent_advance_extract_batch_submit";
        public const string ProcessReportsTalentAdvanceExtractList = "npc_sp_res_getTV_reports_talent_advance_extracts";
        #endregion

        #region Process Monitor Offline
        public const string ProcessMonitorOfflineList = "npc_sp_res_getTV_monitor_offline_net";
        public const string ProcessMonitorOfflineUpdate = "npc_sp_res_updTV_monitor_offline_batch_submit";
        #endregion

        #region Rules Tables Platform Maintenance
        public const string RulesTablesPlatformMaintenanceList = "npc_sp_res_getTVtab_con_platformLst";
        public const string RulesTablesPlatformMaintenanceAUD = "npc_sp_res_updTV_platformLst";
        #endregion

        #region Rules Tables Platform Maintenance Subscriber 
        public const string RulesTablesPlatformSubscriberMaintenanceList = "npc_sp_res_getTVtab_con_platform_subscriber_countLst";
        public const string RulesTablesPlatformSubscriberMaintenanceAUD = "npc_sp_res_updTV_platform_subscriber_count";
        #endregion
    }
}