namespace DataAccessLayer.DataStaging
{
    public static class DataStagingProcNames
    {

        #region Scheduling Source Status
        public const string SchedulingSourceStatusRepository = "npc_sp_stg_getsrcst_StatusLstNw";
        public const string SchedulingSourceStatusDetailRepository = "npc_sp_stg_getsrcst_statusdetail";
        #endregion

        #region Scheduling Calc Master R2M
        public const string SchedulingCalcMasterR2MRepository = "npc_sp_stg_HVARMaintR2MScreenData";
        #endregion

        #region Scheduling Calc Master Rates
        public const string SchedulingCalcMasterRatesRepository = "npc_sp_stg_HVARMaintRatesDisp";
        public const string SchedulingClacMasterRatesAUDRepository = "npc_sp_stg_HVARMaintRatesSave";
        #endregion

        #region Scheduling Calc Master GL Code
        public const string SchedulingCalcMasterGLCodeRepository = "npc_sp_stg_HVARMaintGLSrcUpd";
        public const string SchedulingCalcMasterGLCodeItemCodeRepository = "npc_sp_stg_HVARMaintOPGLSave";
        public const string SchedulingCalcMasterGLCodeDetailRepository = "npc_sp_stg_HVARMaintgetGLItem";
        #endregion       

        #region Scheduling Source
        public const string SchedulingSourceRepository = "npc_sp_stg_getsrc_source";
        public const string SchedulingSourceDetailRepository = "npc_sp_stg_getsrc_srcdetail";
        public const string SchedulingSourceAUDRepository = "npc_sp_stg_updsrc_srcdetail";

        public const string SchedulingSourceNotifyRepository = "npc_sp_stg_getsrc_notifylist";
        public const string SchedulingSourceNotifyDetailRepository = "npc_sp_stg_getsrc_notifydetail";
        public const string SchedulingSourceNotifyAUDRepository = "npc_sp_stg_updsrc_notifydetail";

        public const string SchedulingSourceScheduleRepository = "npc_sp_stg_getsrc_schedlist";
        public const string SchedulingSourceScheduleDetailRepository = "npc_sp_stg_getsrc_scheddetail";
        public const string SchedulingSourceScheduleAUDRepository = "npc_sp_stg_updsrc_scheddetail";

        public const string SchedulingSourceLayoutRepository = "npc_sp_stg_getsrc_lytlst";
        public const string SchedulingSourceLayoutDetailRepository = "npc_sp_stg_getsrc_lytdetail";
        public const string SchedulingSourceLayoutAUDRepository = "npc_sp_stg_updsrc_lytdetail";

        public const string SchedulingSourceLayoutSequenceRepository = "npc_sp_stg_getsrc_lytseqlst";
        public const string SchedulingSourceLayoutSequenceDetailRepository = "npc_sp_stg_getsrc_lytseqdetail";
        public const string SchedulingSourceLayoutSequenceAUDRepository = "npc_sp_stg_updsrc_lytseqdetail";
        public const string SchedulingSourceLayoutReSequenceRepository = "npc_sp_stg_updsrc_lytreseq";


        #endregion

        #region Scheduling Calc Master Territory
        public const string SchedulingCalcMasterTerritoryRepository = "npc_sp_par_get_territoryListAll";
        public const string SchedulingCalcMasterTerritorySavedList = "npc_sp_stg_GetSavedTerritory";
        public const string SchedulingCalcMasterTerritoryAUDRepository = "npc_sp_stg_SaveTerritory";

        #endregion

        #region Scheduling Suspended Source
        public const string SchedulingSuspendedSourceRepository = "npc_sp_stg_getsuspend_errors";
        public const string SchedulingSuspendedSourceDetailRepository = "npc_sp_stg_getsuspnd_errdetail";
        public const string SchedulingSuspendedStatusRepository = "npc_sp_stg_getsuspnd_status";
        public const string SchedulingSuspendedFieldSourceColumnRepository = "npc_sp_stg_getfldsrc_srcerrcollist";
        #endregion

        #region Scheduling Feeder System Status
        public const string SchedulingFeederSystemStatusRepository = "npc_sp_stg_getsrcst_StatusLstNw";
        public const string SchedulingFeederSystemStatusDetailRepository = "npc_sp_stg_getsrcst_statusdetail";
        #endregion

        #region Scheduling Calc Master Product and Source
        public const string SchedulingCalcMasterProductAndSourceRepository = "npc_sp_stg_ProdGrpSel";
        public const string SchedulingCalcMasterProductAndSourceAUDRepository = "npc_sp_stg_ProdGrpSave";
        #endregion           

        #region Scheduling Feeder System
        public const string SchedulingFeederSystemRepository = "npc_sp_stg_getfdr_syslst";
        public const string SchedulingFeederSystemDetailRepository = "npc_sp_stg_getfdr_systemdetail";
        public const string SchedulingFeederSystemAUDRepository = "npc_sp_stg_updfdr_systemdetail";
        #endregion 

        #region Tmp Data Staging Upload
        public const string TmpDataStagingUploadRepository = "npc_sp_stg_gettds_fileuploadlst";
        public const string TmpDataStagingUploadAUDRepository = "npc_sp_stg_updtds_fileupload";
        #endregion

        #region Data Staging Adjustments
        public const string DataStagingAdjustmentsRepository = "npc_sp_stg_getds_adjfileupload_lst";
        public const string DataStagingAdjustmentsAUDRepository = "npc_sp_stg_updds_adjfileupload_detail";
        #endregion

        #region Data Staging Request Status 
        public const string DataStagingRequestStatusRepository = "npc_sp_stg_getdsa_console_request_list";
        public const string DataStagingRequestStatusAUDStatusRepository = "npc_sp_stg_upddsa_console_list_change_status";
        public const string DataStagingRequestStatusAUDModeRepository = "npc_sp_stg_upddsa_console_list_change_mode";
        public const string DataStagingRequestStatusErrorRepository = "npc_sp_stg_getdsa_console_req_error_list";
        #endregion

        #region Expense Revenue 
        public const string RevenueExpenseDataSourceSearchRepository = "npc_sp_stg_getsrc_dolst";
        public const string RevenueExpenseHeadingDetailRepository = "npc_sp_stg_getsrc_headingdetail";
        public const string RevenueExpenseDetailRepository = "npc_sp_stg_gettds_schdttot";
        public const string RevenueExpenseTitleSearchRepository = "npc_sp_stg_getprod_prodsearch";
        public const string RevenueExpenseTitleSearchSeriesDetailRepository = "npc_sp_com_getprod_lvlvals";
        public const string RevenueExpenseSearchDetailRepository = "npc_sp_stg_gettds_revexpsrch_lst";
        public const string DSRevenueExpenseSearchRepository = "npc_sp_stg_getds_revexplst";
        public const string DSRevenueExpenseProdCostSearchRepository = "npc_sp_stg_getds_revexpPClst";
        public const string DSRevenueExpenseHomeVedioSearchRepository = "npc_sp_stg_getds_RevExphvLst";
        public const string DSRevenueExpenseDetailRepository = "npc_sp_stg_getds_revexpdetail";
        public const string DSRevenueExpenseTotalDetailsRepository = "npc_sp_stg_getds_revexptot";
        #endregion

        #region DataStaging Console
        public const string DataStagingConsoleRepository = "npc_sp_stg_getdsa_console_list";
        public const string DataStagingConsoleClosePeriodRepository = "npc_sp_stg_getdsa_console_list_close_period";
        public const string DataStagingConsoleAUDRepository = "npc_sp_stg_upddsa_console_list";
        public const string DataStagingConsoleClosePeriodAUDRepository = "npc_sp_stg_upddsa_console_list_close_period";
        public const string DatastagingConsoleCheckDependencyRepository = "npc_sp_stg_upddsa_console_chk_Dependency";
        public const string DataStagingConsoleRoleForwardDetailRepository = "npc_sp_stg_getdsa_console_rollforward_detail";
        #endregion

        #region Source Tables Licensee(sor) 
        public const string SourceTableLicensorRepository = "npc_sp_stg_getsrctab_licsrclst";
        public const string SourceTableLicensorDetailRepository = "npc_sp_stg_getsrctab_licsrcdetail";
        public const string SourceTableLicensorAUDRepository = "npc_sp_stg_updsrctab_licsrcdetail";
        #endregion

        #region Source Tables License 
        public const string SourceTableLicenseRepository = "npc_sp_stg_getsrctab_liclst";
        public const string SourceTableLicenseDetailRepository = "npc_sp_stg_getsrctab_licdetail";
        public const string SourceTableLicenseAUDRepository = "npc_sp_stg_updsrctab_licdetail";
        #endregion

        #region Licensee/Contract 
        public const string SourceTablesLicenseeContractRepository = "npc_sp_stg_getsrctab_liccontlst";
        #endregion

        #region Reports Picture Recon
        public const string ReportsPictureReconRepository = "npc_sp_stg_getsum_dsparep";
        public const string ReportsPictureReconAUDRepository = "npc_sp_stg_getsum_dspareplst";
        #endregion

        #region Reports Summary Recon
        public const string ReportsSummaryReconRepository = "npc_sp_stg_getrpt_sum_table_recon";
        #endregion

        #region Reports Feed Status
        public const string ReportsFeedStatusRepository = "npc_sp_stg_getrpt_source_feed_status";
        #endregion

        #region Reports Unmapped
        public const string ReportsUnmappedRepository = "npc_sp_stg_getsum_unglreplst";
        public const string ReportsUnmappedEmailRepository = "npc_sp_stg_getsum_email_reports";
        #endregion

        #region Source Tables Data Origin Source
        public const string SourceTablesDataOriginSourceRepository = "npc_sp_stg_getsrc_dosrclst";
        public const string SourceTablesDataOriginSourceDetailRepository = "npc_sp_stg_getsrc_dosrcdetail";
        public const string SourceTablesDataOriginSourceAUDRepository = "npc_sp_stg_updsrc_dosrcdetail";
        #endregion

        #region Source Tables Data Origin 
        public const string SourceTablesDataOriginRepository = "npc_sp_stg_getsrc_dolst";
        public const string SourceTablesDataOriginDetailRepository = "npc_sp_stg_getsrc_dodetail";
        public const string SourceTablesDataOriginAUDRepository = "npc_sp_stg_updsrc_dodetail";
        #endregion

        #region Source Tables Calendar
        public const string SourceTablesCalendarRepository = "npc_sp_stg_getcal_callist";
        public const string SourceTablesCalendarDetailRepository = "npc_sp_stg_getcal_caldetail";
        public const string SourceTablesCalendarAUDRepository = "npc_sp_stg_updcal_caldetail";
        public const string SourceTablesCalendarDayRepository = "npc_sp_stg_getcal_daylist";
        public const string SourceTablesCalendarDayDetailRepository = "npc_sp_stg_getcal_daydetail";
        public const string SourceTablesCalendarDayAUDRepository = "npc_sp_stg_updcal_daydetail";
        #endregion        

        #region Source Tables Call Letter
        public const string SourceTablesCallLetterRepository = "npc_sp_stg_getsrctab_calltrlst";
        public const string SourceTablesCallLetterDetailRepository = "npc_sp_stg_getsrctab_calltrdetail";
        public const string SourceTablesCallLetterAUDRepository = "npc_sp_stg_updsrc_callltrdetail";
        #endregion

        #region Mapping Tables Customer Repository
        public const string MappingTablesCustomerRepository = "npc_sp_stg_getmap_custlst";
        public const string MappingTablesCustomerDetailRepository = "npc_sp_stg_getmap_custdetail";
        public const string MappingTablesCustomerAUDRepository = "npc_sp_stg_updmap_custdetail";
        #endregion

        #region Mapping Tables R2M
        public const string MappingTablesR2MRepository = "npc_sp_stg_getmap_r2mlst";
        public const string MappingTablesR2MDetailRepository = "npc_sp_stg_getmap_r2mdetail";
        public const string MappingTablesR2MAUDRepository = "npc_sp_stg_updmap_r2mdetail";
        public const string MappingTablesR2MMaintRepository = "npc_sp_stg_getmap_r2m_maintenancelst";
        public const string MappingTablesR2MMaintDetailRepository = "npc_sp_stg_getmap_r2m_maintenancedtl";
        public const string MappingTablesR2MMaintAUDRepository = "npc_sp_stg_updmap_r2m_maintenancedtl";
        #endregion

        #region Mapping Tables Licensor
        public const string MappingTablesLicensorRepository = "npc_sp_stg_getmap_ProfitCenterlst";
        public const string MappingTablesLicensorDetailRepository = "npc_sp_stg_getmap_ProfitCentertdetail";
        public const string MappingTablesLicensorAUDRepository = "npc_sp_stg_updmap_ProfitCenterdetail";
        #endregion

        #region Mapping Tables Label 
        public const string MappingTablesLabelRepository = "npc_sp_stg_getmap_labellst";
        public const string MappingTablesLabelDetailRepository = "npc_sp_stg_getmap_labeldtl";
        public const string MappingTablesLabelAUDRepository = "npc_sp_stg_updmap_labeldetail";
        #endregion

        #region Mapping Tables HV Market 
        public const string MappingTablesHVMarketRepository = "npc_sp_stg_getmap_HvMarketMaplst";
        public const string MappingTablesHVMarketDetailRepository = "npc_sp_stg_getmap_HvMarketMapdtl";
        public const string MappingTablesHVMarketAUDRepository = "npc_sp_stg_updmap_HvMarketMapdetail";
        #endregion

        #region Mapping Tables Territory
        public const string MappingTablesTerritoryRepository = "npc_sp_stg_getmap_othterrlst";
        public const string MappingTablesTerritoryListRepository = "npc_sp_stg_getmap_eraterrlst";
        public const string MappingTablesTerritoryDetailRepository = "npc_sp_stg_getmap_terrdetail";
        public const string MappingTablesTerritoryAUDRepository = "npc_sp_stg_updmap_terrdetail";
        public const string MappingTablesTerritoryMaintenanceRepository = "npc_sp_stg_getmap_terr_maintenancelst";
        public const string MappingTablesTerritoryMaintenanceDetailRepository = "npc_sp_stg_getmap_terr_maintenancedtl";
        public const string MappingTablesTerritoryMaintenanceAUDRepository = "npc_sp_stg_updmap_terr_maintenancedtl";
        #endregion
    }
}