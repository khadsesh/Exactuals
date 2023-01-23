namespace DataAccessLayer.Admin
{
    public static class AdminProcNames
    {
        public const string SecurityApplicationRepository = "npc_sp_com_getsec_appl";
        public const string SecurityApplicationAUDRepository = "npc_sp_com_updsec_appl";
        public const string SecurityUserRepository = "npc_sp_com_getsec_user";
        public const string SecurityUserDetailRepository = "npc_sp_com_getsec_userdetail";
        public const string ProductDetailRepository = "npc_sp_com_getprd_product";
        public const string ProductDetailSearchRepository = "npc_sp_com_getprd_productsel";
        public const string ProductAdditionalDetailSearchRepository = "npc_sp_com_getprd_productres_detail";
        public const string ProductDetailUpdateRepository = "npc_sp_com_updprd_proddtl";
        public const string ProductTitleRepository = "npc_sp_com_get_product_product_title";
        public const string ProductGuildCompleteStatusRepository = "npc_sp_res_get_product_guild_completed_status";

        #region Security User Constants
        public const string SecurityUserAssignRepository = "npc_sp_com_getsec_winuserassign";
        public const string SecurityUserAssignAUDRepository = "npc_sp_com_updsec_winuserassign";
        public const string SecurityUserContractAssignRepository = "npc_sp_com_getsec_userreassignlst";
        public const string SecurityUserContractAssignAUDRepository = "npc_sp_com_updsec_userreassignlst";
        public const string SecurityUserContractAssignResidualAUDRepository = "npc_sp_com_updsec_userreassignlst_residuals";
        #endregion

        #region Product Budget Constants
        public const string ProductBudgetRepository = "npc_sp_com_getprd_budgetdetail";
        public const string ProductBudgetAUDRepository = "npc_sp_com_updprd_budgetdetail";

        #endregion

        #region Product Loc Constants
        public const string ProductLocationRepository = "npc_sp_com_getprd_location";
        public const string ProductLocationDetailRepository = "npc_sp_com_getprd_locdetail";
        public const string ProductLocationAUDRepository = "npc_sp_com_updprd_locdetail";
        #endregion

        #region Product RelStakeholder
        public const string ProductRelStakeholderRepository = "npc_sp_com_getprd_RelStk";
        #endregion

        #region Product Xref
        public const string ProductXrefRepository = "npc_sp_com_getprd_keyxref";
        public const string ProductXrefUpdateRepository = "npc_sp_com_updprd_keyxrefdtl";
        #endregion

        #region StakeHolder Constants
        public const string StakeHolderSearchRepository = "npc_sp_com_getstk_stkhldr";
        public const string StakeHolderDetailRepository = "npc_sp_com_getstk_hldrdetail";
        public const string StakeHolderVendorRepository = "npc_sp_com_getstk_vendorid";
        public const string StakeHolderDetailAUDRepository = "npc_sp_com_updstk_hldrdetail";
        public const string StakeHolderRoleRepository = "npc_sp_com_getstk_stkrole";
        public const string StakeHolderRoleAssignRepository = "npc_sp_com_getstk_roleassign";
        public const string StakeHolderRoleAssignAUDRepository = "npc_sp_com_updstk_roleassign";

        public const string StakeHolderCommonDetailRepository = "npc_sp_com_getstk_commondetail";
        public const string StakeHolderAddressRepository = "npc_sp_com_getstk_commondetail";
        public const string StakeHolderAddressDetailRepository = "npc_sp_com_getstk_addrdetail";
        public const string StakeholderAddressDetailAUDRepository = "npc_sp_com_updstk_addrdetail";
        public const string StakeholderPhoneDetailRepository = "npc_sp_com_getstk_phonedetail";
        public const string StakeHolderRoleDetailRepository = "npc_sp_com_getstk_roledetail";
        public const string StakeHolderRoleDetailAUDRepository = "npc_sp_com_updstk_roledetail";
        public const string StakeholderPhoneDetailAUDRepository = "npc_sp_com_updstk_phonedetail";

        public const string StakeHolderRelProductRepository = "npc_sp_com_getstk_prodlst";
        public const string StakeHolderOnHoldSearchRepository = "npc_sp_par_getset_con_onholdlst";

        public const string StakeHolderOnHoldActiveDatesRepository = "npc_sp_par_getset_con_onhold_stkactivedates";
        public const string StakeHolderOnHoldDetailRepository = "npc_sp_par_getset_con_onholddetail";
        public const string StakeHolderOnHoldUpdateRepository = "npc_sp_par_updset_con_onholddetail";
        public const string StakeHolderOnHoldExtendNextPeriodEndRepository = "npc_sp_par_getset_con_onhold_extend_nextperiodend";
        public const string StakeHolderOnHoldExtendRepository = "npc_sp_par_getset_con_onhold_extend";
        public const string StakeHolderOnHoldUpdateExtendRepository = "npc_sp_par_updset_con_onhold_extend";
        public const string StakeHolderOnHoldReleaseRepository = "npc_sp_par_getset_con_onhold_release_hdr";      
        public const string StakeHolderOnHoldReleaseListRepository = "npc_sp_par_getset_con_onhold_release_lst";
        public const string StakeHolderOnHoldUpdateReleaseDetailsRepository = "npc_sp_par_updset_con_onhold_release";
        public const string StakeHolderOnHoldUpdateReinstateDetailsRepository = "npc_sp_par_updset_con_onhold_reinstate";

        public const string StakeholderEmailDetailRepository = "npc_sp_com_getstk_emaildetail";
        public const string StakeholderEmailAUDRepository = "npc_sp_com_updstk_emaildetail";

        public const string ContractGroupSearchRepository = "npc_sp_par_getset_congrpsrch";
        public const string ContractSearchRepository = "npc_sp_par_getset_consrch";

        public const string StakeHolderAddressListRepository = "npc_sp_com_getfly_stkaddrlst";
        #endregion

        #region Codes MarketList
        public const string CodesMarketListDetailRepository = "npc_sp_com_getmkt_codedetail";
        public const string CodesMarketListDetailAUDRepository = "npc_sp_com_updmkt_codedetail";
        public const string CodesMarketListRepository = "npc_sp_com_getmkt_codelist";
        #endregion

        #region Codes Market group
        public const string CodesMarketGroupListDetailRepository = "npc_sp_com_getmkt_grpdetail";
        public const string CodesMarketGroupListDetailAUDRepository = "npc_sp_com_updmkt_grpdetail";
        public const string CodesMarketGroupListRepository = "npc_sp_com_getmkt_grplist";
        public const string CodesMarketGroupRepository = "npc_sp_com_getmkt_grplistall";
        public const string CodesMarketGroupAssignRepository = "npc_sp_com_getmkt_grpassign";
        public const string CodesMarketGroupAssignAUDRepository = "npc_sp_com_updmkt_grpassign";
        #endregion

        #region Codes GL Item
        public const string CodesGLItemRepository = "npc_sp_com_getmkt_itemcodesrchlst";
        public const string CodesGLItemTreeDetailRepository = "npc_sp_com_getmkt_itemcodegllst";
        public const string CodesGLItemDetailRepository = "npc_sp_com_getmkt_itemcodegldetail";
        public const string CodesGLItemAUDRepository = "npc_sp_com_updmkt_itemcodegldetail";
        public const string CodesGLItemActivityDateRepository = "npc_sp_com_getmkt_itemcodeglActivityDtLst";
        public const string CodesGLItemActivityDateAUDRepository = "npc_sp_com_updmkt_itemcodeglActivityDtLst";
        public const string CodesGLItemAssignRepository = "npc_sp_com_getmkt_itemcodeglassign";
        public const string CodesGLItemMoveToAUDRepository = "npc_sp_com_updmkt_itemcodeglmove";
        public const string CodesGLItemUnAssignRepository = "npc_sp_com_getmkt_itemcodeglunassign";
        public const string CodesGLItemAssignUnAssignAUDRepository = "npc_sp_com_updmkt_itemcodeglassign";
        #endregion

        #region System Codes
        public const string CodesSystemCodeTypeRepository = "npc_sp_com_getmkt_codetypeall";
        public const string CodesSystemCodeDetailRepository = "npc_sp_com_getmkt_syscodedetail";
        public const string CodesSystemCodeDetailAUDRepository = "npc_sp_com_updmkt_sys_codedetail";
        public const string CodesSystemCodeRepository = "npc_sp_com_getmkt_syscode";
        #endregion

        #region Market Group Matrix        
        public const string CodesMarketMatrixParticipantRepository = "npc_sp_com_getmkt_grpmatrix";
        public const string CodesMarketMatrixParticipantAUDRepository = "npc_sp_com_updmkt_grpmatrix";
        public const string CodesMarketMatrixResidualAUDRepository = "npc_sp_com_updmkt_matrix";
        public const string CodesMarketMatrixResidualRepository = "npc_sp_com_getmkt_matrix";
        #endregion

        #region Security Role
        public const string SecurityRoleRepository = "npc_sp_com_getsec_role";
        public const string SecurityRoleDetailAUDRepository = "npc_sp_com_updsec_roledetail";
        public const string SecurityRoleAssignRepository = "npc_sp_com_getsec_roleassign";
        public const string SecurityRoleAssignAUDRepository = "npc_sp_com_updsec_roleassign";
        #endregion

        #region Security Tab Band
        public const string SecurityWindowTypeRepository = "npc_sp_com_getsec_winbytype";
        public const string SecurityTabBandWindowAssignAUDRepository = "npc_sp_com_updsec_winobjassign";
        public const string SecurityTabBandWindowAssignRepository = "npc_sp_com_getsec_winobjassign";
        public const string SecurityTabBandRepository = "npc_sp_com_getsec_wintab";
        #endregion

        #region Security Window
        public const string SecurityWindowRepository = "npc_sp_com_getsec_win";
        public const string SecurityWindowDetailRepository = "npc_sp_com_getsec_windetail";
        public const string SecurityWindowAUDRepository = "npc_sp_com_updsec_windetail";

        public const string SecurityWindowAssignStatusRepository = "npc_sp_com_getsec_winassign";
        public const string SecurityWindowAssignUnassignedAUDRepository = "npc_sp_com_updsec_winassign";

        #endregion

        #region Codes Other Item
        public const string CodesOtherItemListRepository = "npc_sp_com_getmkt_itemcodeothlist";
        public const string CodesOtherItemDetailRepository = "npc_sp_com_getmkt_itemcodeothdetail";
        public const string CodesOtherItemUpdateRepository = "npc_sp_com_updmkt_itemcodeothdetail";
        public const string CodesExpressionRepository = "sp_com_expression";
        public const string CodesExpressionUpdateRepository = "npc_sp_com_updmkt_itmexpression";
        #endregion

        #region Financial Tables Territory Codes
        public const string FinancialTblsTerritoryCodesDetailRepository = "npc_sp_com_getfin_terrdetail";
        public const string FinancialTblsTerritoryCodesDetailAUDRepository = "npc_sp_com_updfin_terrdetail";
        public const string FinancialTblsTerritoryCodesListRepository = "npc_sp_com_getfin_terrlst";
        public const string FinancialTblsTerritoryCodesCopyMoveRepository = "npc_sp_com_updfin_terrlstcm";
        #endregion

        #region Financial GL Source
        public const string FinancialGLSourceRepository = "npc_sp_com_getgl_srclst";
        public const string FinancialGLSourceDetailRepository = "npc_sp_com_getgl_srcdetail";
        public const string FinancialGLSourceAUDRepository = "npc_sp_com_updgl_srcdetail";
        #endregion

        #region Financial GL Codes
        public const string FinancialGLCodesRepository = "npc_sp_com_flysrc_glacctsrch";
        public const string FinancialGLCodesDetailRepository = "npc_sp_com_getgl_cddetail";
        public const string FinancialGLCodesAUDRepository = "npc_sp_com_updgl_cddetail";
        public const string FinancialGLUpdateGLCodesRepository = "npc_sp_com_getgl_updatedetail";
        public const string FinancialGLUpdateGLCodesAUDRepository = "npc_sp_com_updgl_updatedetail";
        #endregion

        #region  Approva lQueue Setup Route
        public const string ApprovalQueueSetupRouteRepository = "npc_sp_com_getque_routelst";
        public const string ApprovalQueueSetupRouteDetailRepository = "npc_sp_com_getque_routedetail";
        public const string ApprovalQueueSetupRouteAUDRepository = "npc_sp_com_updque_routedetail";
        public const string ApprovalQueueSetupRouteDetailDropDownRepository = "npc_sp_com_getmkt_syscode";
        public const string ApprovalQueueSetupRouteActivitiesRepository = "npc_sp_com_getque_routeactivitylist";        
        public const string ApprovalQueuectivitiesAssignRespUserRepository = "npc_sp_com_getque_routeactivity_dept_user";
        public const string ApprovalQueueSetupRouteActivitiesDetailRepository = "npc_sp_com_getque_routeactivitydetail";
        public const string ApprovalQueueActivitiesReseqenceRepository = "npc_sp_com_updque_routeactivityseq";
        public const string ApprovalQueueActivitiesAssignRespUserAUDRepository = "npc_sp_com_updque_routeactivity_dept_user";
        public const string ApprovalQueueSetupRouteActivitiesAUDRepository = "npc_sp_com_updque_routeactivitydetail";

        #endregion

        #region Financial Interest Rate
        public const string FinancialInterestRateSearchRepository = "npc_sp_com_getfin_intratelst";
        public const string FinancialInterestRateDetailRepository = "npc_sp_com_getfin_intratedetail";
        public const string FinancialInterestRateUpdateDetailRepository = "npc_sp_com_updfin_intratedetail";
        public const string FinancialInterestRateNextDay = "npc_sp_com_getfin_intratenextday";
        public const string FinancialInterestRateNextDayEdit = "npc_sp_com_getfin_intratenextdayedit";
        #endregion

        #region Financial DB Location
        public const string FinancialDBLocationRepository = "npc_sp_com_getgl_dbloclst";
        public const string FinancialDBLocationDetailRepository = "npc_sp_com_getgl_dblocdetail";
        public const string FinancialDBLocationAUDRepository = "npc_sp_com_updgl_dblocdetail";
        #endregion

        #region Financial Terr Type Cds
        public const string FinancialTblsTerrTypeCdsRepository = "npc_sp_com_getfin_typelst";
        public const string FinancialTblsTerrTypeCdsAUDRepository = "npc_sp_com_updfin_typedetail";
        public const string FinancialTblsTerrTypeCdsDetail = "npc_sp_com_getfin_typedetail";
        #endregion

        #region Financial Lang Codes
        public const string FinancialLangCodesRepository = "npc_sp_com_getfin_langlst";
        public const string FinancialLangCodesAUDRepository = "npc_sp_com_updfin_langdetail";
        public const string FinancialTblsLangCodesDetailRepository = "npc_sp_com_getfin_langdetail";
        #endregion

        #region Financial Currency Rate
        public const string FinancialTblsCurrencyRateRepository = "npc_sp_com_getfin_excratelst";
        public const string FinancialTblsCurrencyRateDetailRepository = "npc_sp_com_getfin_excratedetail";
        public const string FinancialTblsCurrencyRateDetailAUDRepository = "npc_sp_com_updfin_excratedetail";
        public const string FinancialTblsCurrencyRateNextDayRepository = "npc_sp_com_getfin_excratenextday";
        #endregion


    };
}