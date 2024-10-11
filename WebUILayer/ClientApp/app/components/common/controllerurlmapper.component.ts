import { Injectable } from '@angular/core';

@Injectable()
export abstract class ControllerURLMapperComponent {
    public controllerName: string;

    public controllerurlMapper: Array<{ itemURL: string, itemController: string, winTagId: string, winTagDesc: string, screenNotInUse: boolean }> =
        [
            { itemURL: "/admin/admin-product-detail", itemController: "ProductDetail", winTagId: "NPCS3010", winTagDesc: "PRODUCT SELECTION", screenNotInUse: false }
            , { itemURL: "/admin/admin-security-appl", itemController: "SecurityApplication", winTagId: "NPCS1000", winTagDesc: "APPLICATION SECURITY MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/admin/admin-security-user", itemController: "SecurityUser", winTagId: "NPCS1110", winTagDesc: "USER SECURITY DETAIL", screenNotInUse: false }
            , { itemURL: "/admin/admin-product-budget", itemController: "ProductBudget", winTagId: "NPCS3020", winTagDesc: "BUDGET LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-product-xref", itemController: "ProductXref", winTagId: "NPCS3110", winTagDesc: "PRODUCT CROSS REFERENCE", screenNotInUse: false }
            , { itemURL: "/admin/admin-product-location", itemController: "ProductLocation", winTagId: "NPCS3050", winTagDesc: "PRODUCTION LOCATION LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-product-rel-stkhol", itemController: "ProductRelStakeholder", winTagId: "NPCS3120", winTagDesc: "RELATED STAKEHOLDER", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-detail", itemController: "StakeHolder", winTagId: "NPCS4010", winTagDesc: "STAKEHOLDER DETAIL", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-role", itemController: "StakeHolderRole", winTagId: "NPCS4020", winTagDesc: "STAKEHOLDER ROLE LIST", screenNotInUse: false }
            , { itemURL: "/login", itemController: "Login", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/login/routeapproval", itemController: "Login", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/landingpage", itemController: "Login", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/home", itemController: "Home", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/admin/notifications", itemController: "Notification", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-address", itemController: "StakeHolderAddress", winTagId: "NPCS4050", winTagDesc: "STAKEHOLDER ADDRESS LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-phone", itemController: "StakeHolderPhone", winTagId: "NPCS4070", winTagDesc: "STAKEHOLDER PHONE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-prod", itemController: "StakeHolderRelProduct", winTagId: "NPCS4110", winTagDesc: "RELATED PRODUCT LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-email", itemController: "StakeHolderEmail", winTagId: "NPCS4090", winTagDesc: "STAKEHOLDER EMAIL LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-gl-item", itemController: "CodesGLItem", winTagId: "NPCS2610", winTagDesc: "ITEM HIERARCHY", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-mkt-group", itemController: "MarketGroup", winTagId: "NPCS2030", winTagDesc: "MARKET GROUP LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-sys-code", itemController: "CodesSystemCode", winTagId: "NPCS2160", winTagDesc: "SYSTEM CODE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-mkt-list", itemController: "CodesMarketList", winTagId: "NPCS2000", winTagDesc: "MARKET CODE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-mkt-grp-mat", itemController: "CodesMarketGroupMatrix", winTagId: "NPCS2020", winTagDesc: "MARKET MATRIX", screenNotInUse: false }
            , { itemURL: "/admin/admin-stk-on-hold", itemController: "StakeHolderOnHold", winTagId: "NPCS4120", winTagDesc: "STAKEHOLDER HOLD", screenNotInUse: false }
            , { itemURL: "/admin/admin-security-role", itemController: "SecurityRole", winTagId: "NPCS1020", winTagDesc: "ROLE SECURITY MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/admin/admin-security-tab-band", itemController: "SecurityTabBand", winTagId: "NPCS1080", winTagDesc: "TAB SECURITY MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/admin/admin-security-window", itemController: "SecurityWindow", winTagId: "NPCS1050", winTagDesc: "WINDOW SECURITY MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/admin/admin-codes-other-item", itemController: "CodesOtherItem", winTagId: "NPCS2611", winTagDesc: "COMMON CONTRACT ITEM LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-gl-src", itemController: "FinancialGLSource", winTagId: "NPCS2210", winTagDesc: "G/L SOURCE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-terr-cd", itemController: "FinancialTblsTerritoryCodes", winTagId: "NPCS6505", winTagDesc: "TERRITORY LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-gl-cd", itemController: "FinancialGLCodes", winTagId: "NPRS5079", winTagDesc: "FORECAST EXTRACT", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-terr-type", itemController: "FinancialTblsTerrTypeCds", winTagId: "NPSS6520", winTagDesc: "TERRITORY TYPE CODE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-lang-cd", itemController: "FinancialTblsLangCodes", winTagId: "NPSS6530", winTagDesc: "LANGUAGE CODE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-int-rate", itemController: "FinancialInterestRate", winTagId: "NPCS6540", winTagDesc: "INTEREST RATE HISTORY", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-db-loc", itemController: "FinancialDBLocation", winTagId: "NPCS2220", winTagDesc: "DATABASE LOCATION LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-appq-route", itemController: "ApprovalQueueSetupRoute", winTagId: "NPCS2300", winTagDesc: "ROUTE TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-appq-route-activities", itemController: "ApprovalQueueSetupRouteActivities", winTagId: "NPCS2320", winTagDesc: "ROUTE ACTIVITY LIST", screenNotInUse: false }
            , { itemURL: "/admin/admin-fintbl-curr-rate", itemController: "FinancialTblsCurrencyRate", winTagId: "NPCS6550", winTagDesc: "CURRENCY RATE", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source", itemController: "SchedulingSource", winTagId: "NPSS1005", winTagDesc: "SOURCE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source_status", itemController: "SchedulingSourceStatus", winTagId: "NPSS1120", winTagDesc: "SOURCE STATUS LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source-notify", itemController: "SchedulingSourceNotify", winTagId: "NPSS1030", winTagDesc: "SOURCE NOTIFY LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source-schedule", itemController: "SchedulingSourceSchedule", winTagId: "NPSS1040", winTagDesc: "SOURCE SCHEDULE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source-layout", itemController: "SchedulingSourceLayout", winTagId: "NPSS1050", winTagDesc: "SOURCE LAYOUT LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-source-sequence", itemController: "SchedulingSourceLayoutSequence", winTagId: "NPSS1060", winTagDesc: "SOURCE LAYOUT SEQUENCE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-r2m", itemController: "SchedulingCalcMasterR2M", winTagId: "NPPS3400", winTagDesc: "SOURCE CALC MASTER R2M LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-rates", itemController: "SchedulingCalcMasterRates", winTagId: "NPPS3400", winTagDesc: "SOURCE CALC MASTER RATES", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-GLCode", itemController: "SchedulingCalcMasterGLCode", winTagId: "NPSS8000", winTagDesc: "GL CODE", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-territory", itemController: "SchedulingCalcMasterTerritory", winTagId: "NPSS0001", winTagDesc: "DATA STAGING TERRITORY", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-suspended-src", itemController: "SchedulingSuspendedSource", winTagId: "NPSS1510", winTagDesc: "SUSPEND LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-fdr-sys-status", itemController: "SchedulingFeederSystemStatus", winTagId: "NPSS1120", winTagDesc: "SOURCE STATUS LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-scd-feeder-system", itemController: "SchedulingFeederSystem", winTagId: "NPSS1220", winTagDesc: "FEEDER SYSTEM LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-product", itemController: "SchedulingCalcMasterProduct", winTagId: "NPPS3400", winTagDesc: "PRODUCTS", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-calc-source", itemController: "SchedulingCalcMasterSource", winTagId: "NPPS3400", winTagDesc: "SOURCE", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-tds-upload", itemController: "TmpDataStagingUpload", winTagId: "NPSS0002", winTagDesc: "MANUAL FILE UPLOAD LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-ds-adjustment", itemController: "DataStagingAdjustments", winTagId: "NPSS3610", winTagDesc: "ADJUSTMENT FILE UPLOAD LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-tmp-revexp", itemController: "TmpDataStagingRevenueExp", winTagId: "NPSS2010", winTagDesc: "REVENUE/EXPENSE TOTALS", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-tmp-revexpsearchdtls", itemController: "TmpDataStagingRevenueExp", winTagId: "NPSS2015", winTagDesc: "REVENUE/EXPENSE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-ds-request-status", itemController: "DataStagingRequestStatus", winTagId: "NPSS3820", winTagDesc: "DATA STAGING CONSOLE REQUEST LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-ds-console", itemController: "DataStagingConsole", winTagId: "NPSS0003", winTagDesc: "DATA STAGING CONSOLE", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-rpt-unmapped", itemController: "ReportsUnmapped", winTagId: "NPSS3033", winTagDesc: "UNMAPPED REPORT", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-rpt-summary-recon", itemController: "ReportsSummaryRecon", winTagId: "NPSS3032", winTagDesc: "SUM TABLE RECONCILIATION REPORT", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-rpt-feed-status", itemController: "ReportsFeedStatus", winTagId: "NPSS3034", winTagDesc: "SOURCE FEEDS STATUS REPORT", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-rpt-hvar-report", itemController: "ReportsHvarReport", winTagId: "NPSS3034", winTagDesc: "SOURCE HVAR REPORT", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-ds-revenue-exp", itemController: "DataStagingRevenueExp", winTagId: "NPSS0003", winTagDesc: "REVENUE/EXPENSE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-rpt-picture-recon", itemController: "ReportsPictureRecon", winTagId: "NPSS3031", winTagDesc: "PICTURE ANALYSIS RECONCILIATION REPORT", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-calendar", itemController: "SourceTablesCalendar", winTagId: "NPSS4010", winTagDesc: "CALENDAR LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-calendar-day", itemController: "SourceTablesCalendarDay", winTagId: "NPSS4060", winTagDesc: "CALENDAR DAY LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-data-org-src", itemController: "SourceTablesDataOriginSource", winTagId: "NPSS4100", winTagDesc: "DATA ORIGIN SOURCE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-data-origin", itemController: "SourceTablesDataOrigin", winTagId: "NPSS4110", winTagDesc: "DATA ORIGIN LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-licensee-sor", itemController: "SourceTablesLicensor", winTagId: "NPSS4400", winTagDesc: "LICENSEE/LICENSOR SOURCE LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-licensee-sor-license", itemController: "SourceTablesLicense", winTagId: "NPSS4410", winTagDesc: "LICENSEE/LICENSOR SEARCH/LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-licensee-ctrct", itemController: "SourceTablesLicenseeContract", winTagId: "NPSS4430", winTagDesc: "LICENSEE/CONTRACT SEARCH/LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-src-call-letter", itemController: "SourceTablesCallLetter", winTagId: "NPSS4200", winTagDesc: "CALL LETTER LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-customer", itemController: "MappingTablesCustomer", winTagId: "NPS5400", winTagDesc: "CUSTOMER MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-r2m", itemController: "MappingTablesR2M", winTagId: "NPSS5200", winTagDesc: "R2M MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-r2m-maint", itemController: "MappingTablesR2MMaint", winTagId: "NPSS5210", winTagDesc: "R2M MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-licensor", itemController: "MappingTablesLicensor", winTagId: "NPSS5700", winTagDesc: "PROFIT CENTER MAPPING", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-label", itemController: "MappingTablesLabel", winTagId: "NPSS5500", winTagDesc: "LABEL CODE MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-HVMarket", itemController: "MappingTablesHVMarket", winTagId: "NPSS5600", winTagDesc: "HV MARKET MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-territory", itemController: "MappingTablesTerritory", winTagId: "NPSS5000", winTagDesc: "TERRITORY MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/datastaging/datastg-map-territory-maint", itemController: "MappingTablesTerritoryMaintenance", winTagId: "NPSS5200", winTagDesc: "TERRITORY MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract", itemController: "SetupContractHierarchy", winTagId: "NPPS2010", winTagDesc: "CONTRACT HIERARCHY", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt", itemController: "SetupStmtHierarchy", winTagId: "NPPS2310", winTagDesc: "STATEMENT HIERARCHY", screenNotInUse: false }
            , { itemURL: "/participation/setup-adjustments", itemController: "SetupAdjustments", winTagId: "NPPS3100", winTagDesc: "STATEMENT ADJUSTMENTS", screenNotInUse: false }
            , { itemURL: "/participation/payment-lettertemplates", itemController: "PaymentLetterTemplates", winTagId: "NPPS4000", winTagDesc: "COVER LETTER TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/processingmanager/promgr-processing-queue", itemController: "ProMgrProcessingQueue", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/processingmanager/promgr-processing-queue-history", itemController: "ProMgrProcessingQueueHistory", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/processingmanager/promgr-blackout-windows", itemController: "ProMgrBlackoutWindows", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/processingmanager/promgr-contract-group-priority", itemController: "ProMgrContractGroupPriority", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/processingmanager/payment-jobs", itemController: "ProMgrPaymentJobs", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/admin", itemController: "", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/datastaging", itemController: "", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/participation", itemController: "", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/participation/payment-lettertemplates-maintainclauses", itemController: "PymtMaintainClauses", winTagId: "NPPS4020", winTagDesc: "COVER LETTER CLAUSE LIST", screenNotInUse: false }
            , { itemURL: "/participation/payment-lettertemplates-listclauses", itemController: "PymtListClauses", winTagId: "NPPS4040", winTagDesc: "LETTER TEMPLATE CLAUSES", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-stmt-frequency", itemController: "SetupContractStmtFrequency", winTagId: "NPPS2090", winTagDesc: "STATEMENT FREQUENCY LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-stmt-wizard", itemController: "StmtWizardAssignTemplates", winTagId: "NPPS2205", winTagDesc: "ASSIGN TEMPLATES", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-history", itemController: "SetupContractHistory", winTagId: "NPPS1250", winTagDesc: "CONTRACT HISTORY", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-stmt-proc-order", itemController: "SetupContractStmtProcOrder", winTagId: "NPPS2100", winTagDesc: "STATEMENT PROCESSING ORDER", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-terrhierarchy", itemController: "SetupContractTerrHierarchy", winTagId: "NPPS2110", winTagDesc: "STATEMENT TERRITORY HIERARCHY", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-active-frequency", itemController: "SetupContractStmtFrequency", winTagId: "NPPS2091", winTagDesc: "ACTIVE FREQUENCY LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-adjustment-report", itemController: "", winTagId: "NPPS3150", winTagDesc: "ADJUSTMENT REPORT REQUEST", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-schahierarchy", itemController: "SetupStmtScheduleAHierarchy", winTagId: "NPPS2805", winTagDesc: "SCHEDULE A COLUMN HEADINGS", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-conversion", itemController: "StmtConversion", winTagId: "NPPS3180", winTagDesc: "STATEMENT CONVERSION", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-format", itemController: "Format", winTagId: "NPPS2350", winTagDesc: "FORMAT STATEMENT CELLS", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemhierarchy", itemController: "SetupStmtItemHierarchy", winTagId: "NPPS2400", winTagDesc: "ITEM HIERARCHY", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-net-stmt-terms", itemController: "StmtWizardNetStmtTerms", winTagId: "NPPS2240", winTagDesc: "NET STATEMENT TERMS", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-net-stmt-terms/loadF", itemController: "StmtWizardNetStmtTerms", winTagId: "NPPS2240", winTagDesc: "NET STATEMENT TERMS", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-net-stmt-terms/loadR", itemController: "StmtWizardNetStmtTerms", winTagId: "NPPS2240", winTagDesc: "NET STATEMENT TERMS", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-royalty-rate-override", itemController: "StmtWizardRoyaltyRateOverride", winTagId: "NPPS2218", winTagDesc: "HOME VIDEO ROYALTY OVERRIDES", screenNotInUse: false }
            , { itemURL: "/participation/setup-temp-terrtemplate", itemController: "SetupTempTerrTemplate", winTagId: "NPPS2500", winTagDesc: "TERRITORY TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-temp-feetemplate", itemController: "SetupTempFeeTemplate", winTagId: "NPPS2540", winTagDesc: "FEE TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-contracthold", itemController: "StakeHolderOnHold", winTagId: "NPPS1305", winTagDesc: "CONTRACT/PAYEE HOLD", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-comments", itemController: "SetupContractComments", winTagId: "NPPS1357", winTagDesc: "COMMENTS LOG", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-hold", itemController: "StakeHolderOnHold", winTagId: "NPPS1305", winTagDesc: "CONTRACT/PAYEE HOLD", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-gross-stmt-terms", itemController: "StmtWizardGrossStmtTerms", winTagId: "NPPS2210", winTagDesc: "GROSS STATEMENT TERMS", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-breakeven", itemController: "StmtWizardContractStmt", winTagId: "NPPS2250", winTagDesc: "CONTRACT STATEMENT LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-break-part-share", itemController: "StmtWizardPartShare", winTagId: "NPPS2252", winTagDesc: "PARTICIPANT SHARE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-finalize", itemController: "StmtWizardFinalize", winTagId: "NPPS2230", winTagDesc: "GENERATE STATEMENTS", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-bonus-list", itemController: "StmtWizardBonus", winTagId: "NPPS2227", winTagDesc: "ADVANCE / BONUS LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-breakbonus", itemController: "StmtWizardBreakBonus", winTagId: "NPPS2254", winTagDesc: "BONUS LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-contract-stmt-tv", itemController: "StmtWizardContractStmtTv", winTagId: "NPPS2620", winTagDesc: "CONTRACT STATEMENT LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-schdahierarchy", itemController: "SetupStmtSchdAHierarchy", winTagId: "NPPS2805", winTagDesc: "SCHEDULE A COLUMN HEADINGS", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-schdahierarchy-columnorder", itemController: "SetupStmtSchdAHierarchyColumnOrder", winTagId: "NPPS2820", winTagDesc: "SCHEDULE A COLUMN ORDER", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-schdahierarchy-roworder", itemController: "SetupStmtSchdAHierarchyRowOrder", winTagId: "NPPS2830", winTagDesc: "SCHEDULE A ROW ORDER", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-format-excludes", itemController: "FormatExcludes", winTagId: "NPPS2340", winTagDesc: "COLUMN EXCLUDE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemhierarchy-fees", itemController: "SetupStmtItemHierarchy", winTagId: "NPPS2380", winTagDesc: "STATEMENT ITEM FEE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemsnapshot", itemController: "SetupStmtHierarchy", winTagId: "NPPS2357", winTagDesc: "STATEMENT DRILLDOWN", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemhierarchy-drilldown", itemController: "SetupStmtItemHierarchy", winTagId: "NPPS2358", winTagDesc: "CONTRACT ITEM DETAIL", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-3rdParty", itemController: "ThirdPartyParticipations", winTagId: "NPPS2387", winTagDesc: "3rd Party Participants List", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemhierarchy-adjustment-history", itemController: "SetupStmtItemHierAdjustmentHistory", winTagId: "NPPS3120", winTagDesc: "ADJUSTMENT HISTORY", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates", itemController: "", winTagId: "", winTagDesc: "Setup Templates", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-terr-template", itemController: "SetupTempTerrTemplate", winTagId: "NPPS2500", winTagDesc: "TERRITORY TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-fee-template", itemController: "SetupTempFeeTemplate", winTagId: "NPPS2540", winTagDesc: "FEE TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-conversion-source-update", itemController: "SetupStmtConversionSourceUpdate", winTagId: "NPPS3120", winTagDesc: "CONVERSION SOURCE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-adjustments-item-list", itemController: "SetupAdjustmentItemList", winTagId: "NPPS3110", winTagDesc: "LIST OF ITEMS FOR ADJUSTMENT", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis", itemController: "SetupPictureAnalysis", winTagId: "NPPS2710", winTagDesc: "PICTURE ANALYSIS", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis-schedule1A", itemController: "SetupPictureAnalysisSchedule", winTagId: "NPPS2710", winTagDesc: "SETUP SCHEDULE 1A FORMAT", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis-schedule1B", itemController: "SetupPictureAnalysisSchedule", winTagId: "NPPS2710", winTagDesc: "SETUP SCHEDULE 1B FORMAT", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis-schedule1", itemController: "SetupPictureAnalysisSchedule", winTagId: "NPPS2710", winTagDesc: "SETUP SCHEDULE 1 FORMAT", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis-prof-analysis", itemController: "SetupPictureAnalysisProfAnalysis", winTagId: "NPPS2713", winTagDesc: "PROFITABILITY ANALYSIS SETUP", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-terr-template-territory", itemController: "SetupTempTerrTemplateTerritory", winTagId: "NPPS2510", winTagDesc: "TERRITORY TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-picture-analysis-headings", itemController: "SetupPictureAnalysisHeadings", winTagId: "NPPS2760", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-stmt-wizard-order", itemController: "SetupTempStmtTemplateWizardOrder", winTagId: "NPPS2311", winTagDesc: "WIZARD ITEM SEQUENCE", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-terr-template-mgmt", itemController: "SetupTempTerrTemplateMgmt", winTagId: "NPPS2572", winTagDesc: "TEMPLATE CHANGE MANAGER - LIST SELECTION", screenNotInUse: false }
            , { itemURL: "/participation/stmt-incoming-group", itemController: "StmtIncomingGroup", winTagId: "NPPS4015", winTagDesc: "INCOMING STATEMENTS", screenNotInUse: false }
            , { itemURL: "/participation/stmt-incoming-active-frequency", itemController: "StmtIncomingActiveFrequency", winTagId: "NPPS4015", winTagDesc: "INCOMING ACTIVE FREQUENCY LIST", screenNotInUse: false }
            , { itemURL: "/participation/stmt-incoming-view-payment", itemController: "StmtIncomingGroupViewPymt", winTagId: "NPPS4015", winTagDesc: "INCOMING VIEW PAYMENTS", screenNotInUse: false }
            , { itemURL: "/participation/stmt-view-print", itemController: "", winTagId: "NPPS3500", winTagDesc: "REPORT HIERARCHY", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-list-mgmt", itemController: "SetupTempTemplateListMgmt", winTagId: "NPPS2579", winTagDesc: "TEMPLATE CHANGE MANAGER", screenNotInUse: false }
            , { itemURL: "/participation/stmt-chng-calc-reason", itemController: "StmtChangeCalculateReason", winTagId: "NPPS3600", winTagDesc: "CHANGE CALCULATE REASON", screenNotInUse: false }
            , { itemURL: "/participation/setup-footnotes", itemController: "SetupFootnotes", winTagId: "NPPS2391", winTagDesc: "LIST FOOTNOTES", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-list-queue", itemController: "BatchRequestModifyQueue", winTagId: "NPPS3820", winTagDesc: "List Batch Queue", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-modify-queue", itemController: "BatchRequestModifyQueue", winTagId: "NPPS3840", winTagDesc: "MODIFY BATCH QUEUE", screenNotInUse: false }
            , { itemURL: "/participation/pict-analysis-residuals", itemController: "PictureAnalysisResiduals", winTagId: "NPPS7100", winTagDesc: "RESIDUAL PROCESSING REQUEST", screenNotInUse: false }
            , { itemURL: "/participation/pict-analysis-filters", itemController: "PictureAnalysisFilters", winTagId: "NPPS3715", winTagDesc: "PRODUCT REPORT FILTER LIST", screenNotInUse: false }
            , { itemURL: "/participation/statements-process-statements", itemController: "StatementProcessStmt", winTagId: "NPPS3400", winTagDesc: "CALCULATION REQUEST", screenNotInUse: false }
            , { itemURL: "/participation/pict-analysis-product-report", itemController: "PictureAnalysisProductReport", winTagId: "NPPS3710", winTagDesc: "PRODUCT REPORTS", screenNotInUse: false }
            , { itemURL: "/participation/pict-analysis-filters-include-exclude", itemController: "PictureAnalysisFiltersIncludeExclude", winTagId: "NPPS3716", winTagDesc: "PRODUCT REPORT FILTER INCLUDE/EXCLUDE LIST", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-list-queue-view-status", itemController: "BatchReqListQueueViewStatus", winTagId: "NPPS3825", winTagDesc: "VIEW STATUS", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-list-queue-view-log", itemController: "BatchRequestListQueueViewLog", winTagId: "NPPS3830", winTagDesc: "View Log", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-request", itemController: "BatchRequestsRequest", winTagId: "NPPS3810", winTagDesc: "BATCH PROCESSING REQUEST", screenNotInUse: false }
            , { itemURL: "/participation/bat-req-list-queue-view-errors", itemController: "BatchRequestListQueueViewErrors", winTagId: "NPPS3835", winTagDesc: "View Errors", screenNotInUse: false }
            , { itemURL: "/processingmanager/promgr-route-approval", itemController: "ProMgrRouteApproval", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/processingmanager/print-e-statements", itemController: "PrintStatement", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/participation/stmt-incoming-payment", itemController: "StmtIncomingGroupViewPymt", winTagId: "NPPS4025", winTagDesc: "INCOMING PAYMENT HISTORY", screenNotInUse: false }
            , { itemURL: "/participation/setup-stmt-itemhierarchy-royaltyrate", itemController: "SetupStmtItemHierRoyaltyRate", winTagId: "NPPS2418", winTagDesc: "List Royalty Rates", screenNotInUse: false }
            , { itemURL: "/participation/route-queue", itemController: "RouteQueue", winTagId: "NPPS1300", winTagDesc: "CONTRACT QUEUE", screenNotInUse: false }
            , { itemURL: "/participation/route-contract", itemController: "RouteContract", winTagId: "NPPS1220", winTagDesc: "CONTRACT ROUTE LIST", screenNotInUse: false }
            , { itemURL: "/processingmanager/delivery-manager", itemController: "DeliveryManager", winTagId: "", winTagDesc: "Delivery Manager", screenNotInUse: false }
            , { itemURL: "/participation/setup-adjustmentsreport-coverletter", itemController: "AdjustmentReportCoverLetter", winTagId: "NPPS4100", winTagDesc: "COVER LETTER PAYEE LIST", screenNotInUse: false }
            , { itemURL: "/participation/setup-adjustmentsreport-coverletter-listclause", itemController: "AdjustmentReportCoverLetterListClause", winTagId: "NPPS4120", winTagDesc: "COVER LETTER CLAUSES LIST", screenNotInUse: false }
            , { itemURL: "/", itemController: "Home", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/participation/route-history", itemController: "SetupContractHistory", winTagId: "NPPS1250", winTagDesc: "CONTRACT HISTORY", screenNotInUse: false }
            , { itemURL: "/participation/route-onhold", itemController: "StakeHolderOnHold", winTagId: "NPPS1305", winTagDesc: "CONTRACT/PAYEE HOLD", screenNotInUse: false }
            , { itemURL: "/participation/setup-templates-fee-item", itemController: "SetupTempFeeItem", winTagId: "NPPS2550", winTagDesc: "FEE TEMPLATE ITEM LIST", screenNotInUse: false }
            , { itemURL: "/participation/audit-ds-drilldown", itemController: "AuditDSDrillDown", winTagId: "NPPS3825", winTagDesc: "AUDIT", screenNotInUse: false }
            , { itemURL: "/participation/audit-mapping", itemController: "AuditMapping", winTagId: "NPPS3825", winTagDesc: "AUDIT", screenNotInUse: false }
            , { itemURL: "/residuals", itemController: "", winTagId: "", winTagDesc: "", screenNotInUse: false }
            , { itemURL: "/residuals/setup", itemController: "", winTagId: "NPRS0001", winTagDesc: "SETUP", screenNotInUse: false }
            , { itemURL: "/residuals/availability", itemController: "", winTagId: "NPRS0010", winTagDesc: "AVAILABILITY", screenNotInUse: false }
            , { itemURL: "/residuals/queue", itemController: "", winTagId: "NPRS0005", winTagDesc: "QUEUE", screenNotInUse: false }
            , { itemURL: "/residuals/process", itemController: "", winTagId: "NPRS0008", winTagDesc: "PROCESS", screenNotInUse: false }
            , { itemURL: "/residuals/revenue-matrix", itemController: "", winTagId: "NPRS0009", winTagDesc: "REVENUE MATRIX", screenNotInUse: false }
            , { itemURL: "/residuals/rules", itemController: "", winTagId: "NPRS0007", winTagDesc: "RULES", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail", itemController: "SetupProductDetail", winTagId: "NPRS2001", winTagDesc: "PRODUCT SELECTION", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-streaming-dates", itemController: "SetupProductDetailStreamingDates", winTagId: "NPRS2047", winTagDesc: "PRODUCT STREAMING DATES", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-rev-allocation", itemController: "SetupProductDetailRevAllocation", winTagId: "NPRS2045", winTagDesc: "REVENUE ALLOCATION", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-multi-prod-list", itemController: "SetupProductDetailMultiProdList", winTagId: "NPRS2040", winTagDesc: "MULTIPLE PRODUCT ASSOCIATION", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-talent-list", itemController: "SetupProductDetailTalentList", winTagId: "NPRS2048", winTagDesc: "TALENT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/setup/talent", itemController: "SetupTalent", winTagId: "NPRS2301", winTagDesc: "TALENT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/setup/status", itemController: "SetupStatus", winTagId: "NPRS2328", winTagDesc: "TV RESIDUALS STATUS", screenNotInUse: false }
            , { itemURL: "/residuals/availability/dates", itemController: "AvailabilityDates", winTagId: "NPRS8300", winTagDesc: "AVAILABILITY DATE", screenNotInUse: false }
            , { itemURL: "/residuals/process/initiate", itemController: "ProcessInitiate", winTagId: "NPRS3001", winTagDesc: "INITIATE BATCH LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/monitor", itemController: "ProcessMonitor", winTagId: "NPRS8050", winTagDesc: "MONITOR/MANAGE CALCULATIONS", screenNotInUse: false }
            , { itemURL: "/residuals/process/payments", itemController: "ProcessPymt", winTagId: "NPRS5070", winTagDesc: "VIEW PAYMENT REQUESTS LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/pymt-adjustment", itemController: "ProcessPymtAdjustment", winTagId: "NPRS5075", winTagDesc: "PROCESS PAYMENT ADJUSTMENTS", screenNotInUse: false }
            , { itemURL: "/residuals/process/hv-allocation", itemController: "ProcessHVAllocation", winTagId: "NPRS8200", winTagDesc: "MANUAL PRODUCT ALLOCATION", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports", itemController: "ResidualProcessReports", winTagId: "NPRS5079", winTagDesc: "PROCESS REPORTS", screenNotInUse: false }
            , { itemURL: "/residuals/process/pay-tv", itemController: "ProcessPayTV", winTagId: "NPRS2900", winTagDesc: "PAY TV MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/residuals/process/pay-tv-subscriber", itemController: "ProcessPayTVSubscriber", winTagId: "NPRS2740", winTagDesc: "SUBSCRIBER HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/revenue-matrix/extract-report", itemController: "RevMatrixExtractReport", winTagId: "NPRS8203", winTagDesc: "EXTRACT REVENUE MATRIX REPORT", screenNotInUse: false }
            , { itemURL: "/residuals/rules/contract", itemController: "RulesContractHierarchy", winTagId: "NPRS2505", winTagDesc: "CONTRACT HIERARCHY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/guild-obligation", itemController: "RulesGuildObligation", winTagId: "NPRS2600", winTagDesc: "OBLIGATION MATRIX LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums", itemController: "RulesMinimums", winTagId: "NPRS2650", winTagDesc: "MINIMUMS LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension", itemController: "RulesPensionPercent", winTagId: "NPRS2680", winTagDesc: "PENSION PERCENT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/filter", itemController: "ResidualRuleFilter", winTagId: "NPRS2800", winTagDesc: "RULES FILTER LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables", itemController: "RulesTablesCalcFormulas", winTagId: "NPRS2710", winTagDesc: "FORMULA LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/templates-territory-percentage-templates", itemController: "RulesTemplatesTerritoryPercentageTemplate", winTagId: "NPRS2780", winTagDesc: "ANIMATION TERRITORY PERCENTAGE TEMPLATES", screenNotInUse: false }
            , { itemURL: "/residuals/rules/templates-territory-template", itemController: "SetupTempTerrTemplate", winTagId: "NPPS2500", winTagDesc: "TERRITORY TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/templates-territory-template-territory", itemController: "SetupTempTerrTemplateTerritory", winTagId: "NPPS2510", winTagDesc: "TERRITORY TEMPLATE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/templates-territory-percentage-list", itemController: "RulesTemplatesTerritoryPercentageList", winTagId: "NPRS2785", winTagDesc: "ANIMATION TERRITORY PERCENTAGE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/intiate-batchdetail", itemController: "ProcessInitiateBatchDetail", winTagId: "NPRS3008", winTagDesc: "BATCH BREAKDOWN", screenNotInUse: false }
            , { itemURL: "/residuals/setup/talent-payees-benefic", itemController: "SetupTalentPayeeBenefic", winTagId: "NPRS2350", winTagDesc: "PAYEE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-itemhier", itemController: "SetupProductDetailItemHierarchy", winTagId: "NPRS2800", winTagDesc: "RULES FILTER LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-calcformulas-market-matrix", itemController: "RulesTablesCalcFormulasMarketMatrix", winTagId: "NPRS2512", winTagDesc: "MARKET MATRIX LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-time-slot-conversion", itemController: "RulesTablesTimeSlotConversion", winTagId: "NPRS2720", winTagDesc: "TIME SLOT CONVERSION", screenNotInUse: false }
            , { itemURL: "/residuals/rules/contract-duedates", itemController: "RulesContractDueDates", winTagId: "NPRS2509", winTagDesc: "LIST DUE DATES", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-groups", itemController: "RulesContractPensionGroups", winTagId: "NPRS2612", winTagDesc: "PENSION GROUPS", screenNotInUse: false }
            , { itemURL: "/residuals/rules/allocation", itemController: "RulesContractAllocation", winTagId: "NPRS2517", winTagDesc: "LIST ALLOCATION OPTIONS", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-contract-type-list", itemController: "RulesMinimumsContractTypeList", winTagId: "NPRS2670", winTagDesc: "CONTRACT TYPE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-initial-compensation", itemController: "RulesMinimumInitialCompensation", winTagId: "NPRS2750", winTagDesc: "INITIAL COMPENSATION", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-by-made-for-market", itemController: "RulesMinimumsByMadeForMarket", winTagId: "NPRS2661", winTagDesc: "MINIMUMS BY MADE FOR MARKET", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-initial-compensation-history", itemController: "RulesMinimumInitialCompensation", winTagId: "NPRS2752", winTagDesc: "INITIAL COMPENSATION HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-by-made-for-market-history", itemController: "RulesMinimumsByMadeForMarket", winTagId: "NPRS2660", winTagDesc: "MINIMUMS HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-history", itemController: "RulesMinimums", winTagId: "NPRS2660", winTagDesc: "MINIMUMS HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-prime-time-base", itemController: "RulesMinimumsPrimeTimeBase", winTagId: "NPRS2755", winTagDesc: "PRIME TIME BASE", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-prime-time-base-history", itemController: "RulesMinimumsPrimeTimeBase", winTagId: "NPRS2756", winTagDesc: "PRIME TIME BASE HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-time-and-salary-units", itemController: "RulesMinimumsTimeSalaryUnits", winTagId: "NPRS2665", winTagDesc: "TIME AND SALARY LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-allocation-base-list", itemController: "RulesTablesAllocationBaseList", winTagId: "NPRS2725", winTagDesc: "ALLOCATION BASE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-time-and-salary-units-history", itemController: "RulesMinimumsTimeSalaryUnits", winTagId: "NPRS2667", winTagDesc: "TIME AND SALARY HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-sap-market-format-mapping-list", itemController: "RulesTablesSAPMktFmtMappingList", winTagId: "NPRS2730", winTagDesc: "SAP MARKET FORMAT MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-percent-history", itemController: "RulesPensionPercent", winTagId: "NPRS2682", winTagDesc: "PENSION PERCENT HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-ceiling", itemController: "RulesPensionCeiling", winTagId: "NPRS2686", winTagDesc: "DGA/SAG PENSION CEILING LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-ceiling-wga", itemController: "RulesPensionCeiling", winTagId: "NPRS2683", winTagDesc: "WGA PENSION CEILING LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-ceiling-history", itemController: "RulesPensionCeiling", winTagId: "NPRS2688", winTagDesc: "DGA/SAG PENSION CEILING HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-ceiling-wga-history", itemController: "RulesPensionCeiling", winTagId: "NPRS2685", winTagDesc: "WGA PENSION CEILING HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-allocation-by-job-category-unit", itemController: "RulesMinimumsAllocationJobCat", winTagId: "NPRS2676", winTagDesc: "ALLOCATION BY JOB CATEGORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-allocation-by-job-category-unit-history", itemController: "RulesMinimumsAllocationJobCatHistory", winTagId: "NPRS2678", winTagDesc: "ALLOCATION BY JOB CATEGORY HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/setup/talentlookup-pymt-holds", itemController: "SetupTalentLookupPymtHolds", winTagId: "NPRS4120", winTagDesc: "STAKEHOLDER PAYMENT HOLDS", screenNotInUse: false }
            , { itemURL: "/residuals/setup/talentlookup-product-list", itemController: "SetupTalentLookupProductList", winTagId: "NPRS4110", winTagDesc: "RELATED PRODUCT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-sap-gl-account-mapping-list", itemController: "RulesTablesSAPGLAccMappingList", winTagId: "NPRS2731", winTagDesc: "SAP GL ACCOUNT MAPPING LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/pension-codes", itemController: "RulesPensionCodes", winTagId: "NPRS2689", winTagDesc: "PAYROLL PENSION CODE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-pension-extract", itemController: "ProcessReportsPensionExtract", winTagId: "NPRS6520", winTagDesc: "PENSION EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/setup/talentlookup-product-list-payee-update", itemController: "SetupTalentLookupProductListPayeeUpdate", winTagId: "NPRS4112", winTagDesc: "RELATED PRODUCT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-forecasting-extract", itemController: "ProcessReportsForecastingExtract", winTagId: "NPRS5079", winTagDesc: "FORECAST EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-payments-extract", itemController: "ProcessReportsPymtsExtract", winTagId: "NPRS5091", winTagDesc: "PAYMENTS EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-epparis-payment-comparision", itemController: "ProcessReportsEPParisPaymentComparison", winTagId: "NPRS6510", winTagDesc: "EP/PARIS PAYMENT COMPARISON", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-residual-status", itemController: "ProcessReportsResidualsStatus", winTagId: "NPRS5089", winTagDesc: "RESIDUALS STATUS", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-payments-extract-for-sag", itemController: "ProcessReportsPymtsExtractForSAG", winTagId: "NPRS5091", winTagDesc: "PAYMENTS EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-obligation-detail-extract", itemController: "ProcessReportsObligationDetailExtract", winTagId: "NPRS5080", winTagDesc: "OBLIGATION DETAIL EXTRACT ", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-audit-reports", itemController: "ProcessReportsAuditReports", winTagId: "NPRS6500", winTagDesc: "AUDIT REPORT LIST", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-estimating-extract", itemController: "ProcessReportsEstimatingExtract", winTagId: "NPRS5088", winTagDesc: "ESITMATING EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-re-bill-extract", itemController: "ProcessReportsReBillExtract", winTagId: "NPRS5090", winTagDesc: "NETWORK RE-BILL", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-season-view-episodes", itemController: "SetupProductSeason", winTagId: "NPRS2005", winTagDesc: "VIEW EPISODES", screenNotInUse: false }
            , { itemURL: "/residuals/queue/usage", itemController: "QueueUsage", winTagId: "NPRS5030", winTagDesc: "USAGE TRIGGERING RUNS", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-series-allocation-base", itemController: "RulesTablesAllocationBaseList", winTagId: "NPRS2007", winTagDesc: "ALLOCATION BASE LIST", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-allocation-by-job-category-percent", itemController: "RulesMinimumsAllocationJobCat", winTagId: "NPRS2676", winTagDesc: "ALLOCATION BY JOB CATEGORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-allocation-by-job-category-percent-history", itemController: "RulesMinimumsAllocationJobCatHistory", winTagId: "NPRS2678", winTagDesc: "ALLOCATION BY JOB CATEGORY HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/process/advances-earned", itemController: "ProcessAdvancesEarned", winTagId: "NPRS2901", winTagDesc: "PROCESS TALENT ADVANCE", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-talent-advance-extract", itemController: "ProcessReportsTalentAdvanceExtract", winTagId: "NPRS5092", winTagDesc: "TALENT ADVANCE EXTRACT", screenNotInUse: false }
            , { itemURL: "/residuals/process/monitor-offline", itemController: "ProcessMonitorOffline", winTagId: "NPRS8051", winTagDesc: "MANAGE CALCULATIONS OFFLINE", screenNotInUse: false }
            , { itemURL: "/residuals/setup/product-detail-guild-contract-setup", itemController: "SetupProductGuildContractSetup", winTagId: "NPRS2011", winTagDesc: "CONTRACT SETUP", screenNotInUse: false }
            , { itemURL: "/residuals/process/initiate-add", itemController: "ProcessInitiate", winTagId: "NPRS3004", winTagDesc: "SUBMIT BATCH CALCULATION", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-initial-compensation-by-job-category", itemController: "RulesInitialCompByJobCategory", winTagId: "NPRS2662", winTagDesc: "INITIAL COMPENSATION BY JOB CATEGORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/minimums-initial-compensation-by-job-category-history", itemController: "RulesInitialCompByJobCategory", winTagId: "NPRS2663", winTagDesc: "INITIAL COMPENSATION BY JOB CATEGORY HISTORY", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-platform-maintenance", itemController: "RulesTablesPlatformMaintenance", winTagId: "NPRS2732", winTagDesc: "PLATFORM MAINTENANCE", screenNotInUse: false }
            , { itemURL: "/residuals/rules/tables-platform-subscriber-maintenance", itemController: "RulesTablesPlatformSubscriberMaintenance", winTagId: "NPRS2733", winTagDesc: "PLATFORM SUBSCRIBER MAINTENANCE", screenNotInUse: false }

            , { itemURL: "/participation/opsc-statements", itemController: "OPSCStatementQueue", winTagId: "OPSC", winTagDesc: "Statement Queue", screenNotInUse: false }
            , { itemURL: "/participation/opsc-contracts", itemController: "OPSCContractList", winTagId: "OPSC", winTagDesc: "Contract List", screenNotInUse: false }
            , { itemURL: "/participation/opsc-contract-hist", itemController: "OPSCStatementQueue", winTagId: "OPSC", winTagDesc: "Payment History", screenNotInUse: false }
            , { itemURL: "/participation/opsc-statement", itemController: "OPSCStatmentDetail", winTagId: "OPSC", winTagDesc: "Statement Detail", screenNotInUse: false }
            , { itemURL: "/participation/opsc-users", itemController: "OPSCStatmentDetail", winTagId: "OPSC", winTagDesc: "Statement Detail", screenNotInUse: false }
            , { itemURL: "/participation/opsc-addcheck", itemController: "OPSCCheckController", winTagId: "OPSC", winTagDesc: "Statement Detail", screenNotInUse: false }

            , { itemURL: "/participation/asr-rules", itemController: "AutomatedStmtReview", winTagId: "ASR", winTagDesc: "Rules", screenNotInUse: false }
            , { itemURL: "/participation/asr-exceptions", itemController: "AutomatedStmtReviewException", winTagId: "ASR", winTagDesc: "Exceptions", screenNotInUse: false }         
            , { itemURL: "/participation/asr-exclusions", itemController: "AutomatedStmtReviewContractGroupExclusion", winTagId: "ASR", winTagDesc: "Exclusions", screenNotInUse: false }
            , { itemURL: "/participation/asr-list-queue", itemController: "AutomatedStmtReviewListQueue", winTagId: "ASR", winTagDesc: "List Queue", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-guild-revenue-by-worldarea-extract", itemController: "ProcessReportsGuildRevenueExtract", winTagId: "NPRS5093", winTagDesc: "GUILD REVENUE BY WORLDAREA EXTRACT ", screenNotInUse: false }
            , { itemURL: "/residuals/process/reports-sap-payment-request-extract", itemController: "ProcessReportsSAPPaymentRequestExtract", winTagId: "NPRS5094", winTagDesc: "SAP PAYMENT REQUEST EXTRACT", screenNotInUse: false }



        ];
    constructor() {
    }

    protected appendChildRouteMappingsResiduals(globalSettings: any) {
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/pay-tv-subscriber', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Subscriber History" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/talent-payees-benefic', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Payee List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-calcformulas-market-matrix', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Market Matrix List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-rev-allocation', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Revenue Allocation" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-streaming-dates', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Streaming Dates" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-time-slot-conversion', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Time Slot Conversion" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-talent-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Talent List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/contract-duedates', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "List Due Dates" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/pension-groups', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Pension Groups" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/allocation', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "List Allocation Options" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-contract-type-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Contract Type List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-by-made-for-market', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Minimums By Made For Market" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-prime-time-base', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Prime Time Base" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-initial-compensation', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Initial Compensation" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-allocation-base-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation Base List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-time-and-salary-units', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Minimums Time and Salary Units" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/pension-ceiling', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Dga/Sag Pension Ceiling List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/pension-ceiling-wga', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Wga Pension Ceiling List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-allocation-by-job-category-unit', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation By Job Category" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-allocation-by-job-category-unit-history', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation By Job Category History" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/talentlookup-pymt-holds', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Talent Lookup Payment Holds" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-sap-gl-account-mapping-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "SAP GL Account Mapping List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/pension-codes', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Payroll Pension Code List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-pension-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Pension Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/talentlookup-product-list-payee-update', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Talent Lookup Product List Payee Update" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-forecasting-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Forecasting Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-payments-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Payments Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/templates-territory-template', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Rules Territory Template" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/templates-territory-percentage-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Rules Territory Percentage List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-epparis-payment-comparision', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "EP Paris Payment Comparison" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-residual-status', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Residuals Status" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-payments-extract-for-sag', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Payments Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-obligation-detail-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Obligation Detail Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-audit-reports', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Audit Report List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/templates-territory-template-territory', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Rules Territory Templates Territory" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-estimating-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Estimating Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-re-bill-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Re-Bill Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-season-view-episodes', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "View Episodes" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-series-allocation-base', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation Base List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-allocation-by-job-category-percent', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation By Job Category" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-allocation-by-job-category-percent-history', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Allocation By Job Category History" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-multi-prod-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Multiple Product Association" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/setup/product-detail-itemhier', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Rules Filter List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/contract-duedates', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "List Due Dates" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/pension-groups', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Pension Groups" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/allocation', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "List Allocation Options" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-sap-market-format-mapping-list', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "SAP Market Format Mapping List" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/minimums-initial-compensation-by-job-category', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Initial Compensation By Job Category" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-platform-maintenance', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Tables Platform Maintenanace" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/rules/tables-platform-subscriber-maintenance', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Tables Platform Subscriber Maintenanace" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-guild-revenue-by-worldarea-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Guild Revenue By WorldArea Extract" });
        globalSettings.routeWinIdMapping.push({ routeLink: '/residuals/process/reports-sap-payment-request-extract', winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "SAP Payment Request Extract" });
    }
}