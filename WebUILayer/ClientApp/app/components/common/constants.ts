export enum ActionFlags {
    Add = 1,
    Update = 2,
    Delete = 3,
    ReActivate = 4,
    Search = 5
}

export enum UserPreferences {
    SearchDefinition = 1,
    GridDefinition = 2,
    FavouritesDefinition = 3,
    DefaultScreenDefinition = 4
}

export const ProductSearchType =
{
    Exact: 3143
}

export const Formats = {
    DateFormat: "MM/dd/yyyy",
    DateTimeFormat: "MM/dd/yyyy HH:mm:ss",
    DateTimeFormatMS: "MM/dd/yyyy HH:mm:ss.SSS",
    DatePlaceHolder: "month/day/year"
}

export enum ToasterType {
    Success = 1,
    Error = 2,
    Warning = 3,
    Info = 4
}

export enum SearchSetting {
    Exact = 3143,
    MaxNumofRecsforProductAutocomplete = 200,
    MinimumLettersForSearch = 0,
    DBPaggingSize = 199,
}

export const SystemCodeConstants = {
    TAXID_TYPE: "TAXID_TYPE",
    STK_ROLE: "STK_ROLE",
    STMT_DELIVERY_TYPE: "STMT_DELIVERY_TYPE",
    PHONE: "PHONE",
    ADDRESS: "ADDR",
    TAX_AREA: "TAX_AREA",
    PYMT_METHOD_CD: "PYMT_METHOD_CD",
    PYMT_DELIVERY: "PYMT_DELIVERY",
    EMAIL_TYPE: "EMAIL_TYPE",
    PHONE_TYPE: "PHONE_TYPE",
    PRODUCT_TYPE: "PRODUCT_TYPE",
    PRODUCT_LENGTH: "PRODUCT_LENGTH",
    GENRE: "GENRE",
    PERFORMANCE_TYPE: "PERFORMANCE_TYPE",
    ADDR_TYPE: "ADDR_TYPE",
    DOMESTIC_STATE: "DOMESTIC_STATE",
    WINDOW_TYPE: "WINDOW_TYPE",
    SERIES_TYPE: "SERIES_TYPE",
    PART_GROUP_TYPE: "PART_GROUP_TYPE",
    HOLD_TYPE: "HOLD_TYPE",
    DEPT: "DEPT",
    PART_JOB_CATEGORY: "PART_JOB_CATEGORY",
    FINANCIAL_INDEX: "FINANCIAL_INDEX",
    INDEX_RATE_FREQ: "INDEX_RATE_FREQ",
    DB_LOCATION_TBLS: "DB_LOCATION_TBLS",
    UOM: "UOM",
    ROUTE_TYPE: "ROUTE_TYPE",
    skill_level: "skill_level",
    JOB_TITLE: "JOB_TITLE",
    APPROVAL_LEVEL: "APPROVAL_LEVEL",
    INITIAL_STATUS: "INITIAL_STATUS",
    STATUS_IN_PROG: "STATUS_IN_PROG",
    INDEX_RATE_SOURCE: "INDEX_RATE_SOURCE",
    EXCHANGE_RATE_FREQ: "EXCHANGE_RATE_FREQ",
    EXCHANGE_RATE_SOURCE: "EXCHANGE_RATE_SOURCE",
    PARIS: "PARIS",
    CRCY: "CRCY",
    PRIMARY_PAYEE: "PRIMARY PAYEE",
    ITEM_CATEGORY: "ITEM_CATEGORY",
    TC_PRODUCT: "tc_product",
    CURRENT_AND_FUTURE_PERIODS: "current_and_future_periods",
    NOTIFY_REASON: "NOTIFY_REASON",
    MEAS_TYPE: "MEAS_TYPE",
    QTY_TYPE: "QTY_TYPE",
    DATA_ORIGIN_TYPE: "DATA_ORIGIN_TYPE",
    COLL_TYPE: "COLL_TYPE",
    REV_TYPE: "REV_TYPE",
    QUEUE_PERIOD: "QUEUE_PERIOD",
    CALC_REASON_INFORMATION_CODE: "1683",
    PARTICIPATION_SECTION_CODE: "1225",
    APPLYPCTTO: "APPLY_PCT_TO",
    FREEWINDOWTYPE: "FREE_WINDOW_TYPE",
    DOMAIN_TYPE_CODE: "3226"
}

export const TerritaryTypeConstants = {
    Type: "type",
    Lang: "lang"
}

export const TerritoryGroupTypeConstants = {
    LISTALL: 'LISTALL'
}

export const ApiActionName = {
    SearchData: "SearchData",
    SearchDataForDetail: "SearchDataForDetail",
    GetUserPreferences: "GetUserpreferences",
    LoadSecurityUserAssign: "LoadSecurityUserAssign",
    GetVendorDetails: "GetVendorDetails",
    GetStakeHolderRoleAssigned: "GetStakeHolderRoleAssigned",
    GetStakeHolderPhoneDetails: "GetStakeHolderCommonDetails",
    GetStakeHolderAddressDetails: "GetStakeHolderAddressDetails",
    GetStakeHolderAddress: "GetStakeHolderAddress",
    GetStakeHolderPhoneNumberDetail: "GetStakeHolderPhoneDetails",
    GetStakeHolderEmails: "GetStakeHolderEmails",
    GetStakeHolderEmailDetail: "GetStakeHolderEmailDetail",
    GetStakeHolderActiveDates: "GetStakeHolderActiveDates",
    GetStakeHolderOnHoldExtendDetails: "GetStakeHolderOnHoldExtendDetails",
    GetStakeHolderOnHoldExtendNextPeriodEndDates: "GetStakeHolderOnHoldExtendNextPeriodEndDates",
    GetStakeHolderOnHoldReleaseDetails: "GetStakeHolderOnHoldReleaseDetails",
    GetStakeHolderReleaseDetailsList: "GetStakeHolderReleaseDetailsList",
    GetMarketGroupList: "GetMarketGroupList",
    GetMarketGroupDetail: "GetMarketGroupDetail",
    GetMarketGroupAssign: "GetMarketGroupAssign",
    GetMarketCodeTypeAll: "GetMarketCodeTypeAll",
    GetMarketSystemCode: "GetMarketSystemCode",
    GetMarketCodeList: "GetMarketCodeList",
    GetMarketCodeListDetail: "GetMarketCodeListDetail",
    GetMarketSystemCodeDetail: "GetMarketSystemCodeDetail",
    GetMarketMatrixResidual: "GetMarketMatrixResidual",
    GetMarketMatrixParticipant: "GetMarketMatrixParticipant",
    GetFinancialTablesCurrencyRates: "GetFinancialTablesCurrencyRates",
    GetFinancialTablesCurrencyDetail: "GetFinancialTablesCurrencyDetail",
    GetNextDateInterval: "GetNextDateInterval",
    CodesGLItemGetGLItemToAssign: "GetGLItemToAssign",
    CodesGLItemGetGLItemActivityDate: "GetItemCodeGLActivitityDateList",
    CodesGLItemPostGLItemActivityDate: "UpdateItemCodeGLActivitityDateList",
    CodesGLItemPostGLItemMoveTo: "UpdateItemCodeGLMoveToList",
    CodesGLItemGetGLItemToUnAssign: "GetGLItemToUnAssign",
    CodesGLItemPostGLItemAssignRemove: "UpdateItemCodeGLAssignUnAssignList",
    SecurityTabBandGetWindowsTab: "GetWindowsTab",
    SecurityTabBandGetWindowsTabAssign: "GetWindowsTabAssign",
    SecurityTabBandAddRemoveWindowsTabAssign: "AddRemoveWindowsTabAssign",
    SecurityWindowAssignStatus: "GetSecurityWindowAssignStatus",
    GetFinancialInterestRateNextDay: "GetFinancialInterestRateNextDay",
    GetFinancialInterestRateNextDayEdit: "GetFinancialInterestRateNextDayEdit",
    GetDetailsOfTerrTypeCd: "GetDetailsOfTerrTypeCd",
    FinancialTblUpdateGLGetFinancialGLUpdateGLCodesItem: "GetFinancialGLUpdateGLCodesItem",
    FinancialTblUpdateGLpostFinancialupdateGLCodes: "UpdateFinancialUpdateGLCodes",
    OtherItemGetExpressionIdDetails: "GetExpressionIdDetails",
    GetSuspendedStatus: "GetSuspendedStatus",
    GetSchedulingSuspendedSourceDetail: "GetSchedulingSuspendedSourceDetail",
    GetProductTypeList: "GetProductTypeList",
    GetSystemNumericId: "GetSystemNumericId",
    GetFinancialGLSourceItem: "GetFinancialGLSourceItem",
    GetClosePeriodRecordList: "GetClosePeriodRecordList",
    GetRollForwardDetail: "GetRollForwardDetail",
    GetDependencyRecordList: "GetDependencyRecordList",
    GetContractAndObligationList: "GetContractAndObligationList",
    StmtProcOrderUnassignList: "StmtProcOrderUnassignList",
    UpdateAssignUnassignList: "UpdateAssignUnassignList",
    GetCommentsLogList: "GetCommentsLogList",
    //ADD
    AddRemoveMarketCodeAssign: "AddRemoveMarketCodeAssign",
    AddRemoveStakeHolderRoleAssign: "AddRemoveStakeHolderRoleAssign",
    UpdateSecurityUserResidualContract: "UpdateSecurityUserResidualContract",
    UpdateSecurityUserContract: "UpdateSecurityUserContract",
    SaveSecurityUserAssign: "SaveSecurityUserAssign",
    UpdateOnHoldExtendDetail: "UpdateOnHoldExtendDetail",
    UpdateOnHoldReleaseDetail: "UpdateOnHoldReleaseDetail",
    UpdateOnHoldReinstateDetail: "UpdateOnHoldReinstateDetail",
    SaveSecurityWindowAssignUnassign: "UpdateSecurityWindowAssignUnassign",
    GetFinancialTblsTerritoryDetail: "GetFinancialTblsTerritoryDetail",
    FinancialtblsCopyMoveTerritoryCodes: "CopyMoveTerritoryCodes",
    DataStagingUpdateProcessMode: "UpdateProcessMode",
    DataStagingUpdateRequestStatus: "UpdateRequestStatus",
    DataStagingConsoleUpdateClosePeriod: "UpdateClosePeriod",
    UpdateSchedulingSourceLayoutReSequence: "UpdateSchedulingSourceLayoutReSequence",
    StmtProcOrderResequence: "StmtProcOrderResequence",

    //Auto Complete
    GetApplicationList: "GetApplicationList",
    GetRoleList: "GetRoleList",
    GetSystemCodeList: "GetSystemCodeList",
    GetReportList: "GetReportList",
    GetSystemCodeNetList: "GetSystemCodeNetList",
    GetSystemCodesList: "GetSystemCodesList",
    GetMarketList: "GetMktCodeList",
    GetMarketR2MList: "GetMktR2MList",
    GetReassignContractList: "GetReassignContractList",
    GetProductLocationTaxList: "GetProductLocationTaxList",
    GetProductTitleList: "GetProductTitleList",
    GetMktSystemCodeList: "GetMktSystemCodeList",
    GetStakeHolderOnHoldAddressList: "GetStakeHolderOnHoldAddressList",
    GetContractPayeeList: "GetContractPayeeList",
    GetGLLocationList: "GetGLLocationList",
    GetGLSourceList: "GetGLSourceList",
    GetWindowNameTypeList: "GetWindowNameTypeList",
    GetExpressionFunctionList: "GetExpressionFunctionList",
    GetExpressionOperatorList: "GetExpressionOperatorList",
    SaveUpdateExpression: "NewUpdateExpression",
    GetStakeHolderOnHoldReleaseDates: "GetStakeHolderOnHoldReleaseDates",
    GetTerritoryTypeLangList: "GetTerritoryTypeLangList",
    GetTerritoryGroupList: "GetTerritoryGroupList",
    GetGLCodeList: "GetGLCodeList",
    GetMktR2MListDescription: "GetMktR2MListDescription",
    GetSystemCalendarSourceCodes: "GetSystemCalendarSourceCodes",
    GetSystemFrequencySourceCodes: "GetSystemFrequencySourceCodes",
    GetSystemSourceCodesDescription: "GetSystemSourceCodesDescription",
    GetSystemSourceCodesFeeder: "GetSystemSourceCodesFeeder",
    GetTableColumnNames: "GetTableColumnNames",
    GetApprovalQueueActivitiesDetail: "GetApprovalQueueActivitiesDetail",
    UpdateApprovalQueueResequence: "UpdateApprovalQueueResequence",
    GetActivityList: "GetActivityList",
    GetUserList: "GetUserList",
    GetApprovalQueueActivitiesAssignRespUserList: "GetApprovalQueueActivitiesAssignRespUserList",
    UpdateApprovalQueueActivitiesAssignRespUser: "UpdateApprovalQueueActivitiesAssignRespUser",
    GetSystemCodeListCommonCode: "GetSystemCodeListCommonCode",
    GetDaysIntervalList: "GetDaysIntervalList",
    GetComplexSystemCodeList: "GetComplexSystemCodeList",
    GetSecurityRoles: "GetSecurityRoles",
    GetSecurityRoleDetail: "GetSecurityRoleDetail",
    UpadateSecurityRoleAssign: "UpadateSecurityRoleAssign",
    GetSecurityRoleAssign: "GetSecurityRoleAssign",
    GetSystemSourceCodes: "GetSystemSourceCodes",
    GetCalcMasterR2MSourceList: "GetCalcMasterR2MSourceList",
    GetPreviousPeriodsList: "GetPreviousPeriodsList",
    GetTemplateTerritoryList: "GetTemplateTerritoryList",
    GetMktR2MListCode: "GetMktR2MListCode",
    GetSuspendedSourceCodeTypeList: "GetSuspendedSourceCodeList",
    GetSuspendedScheduleDateTypeList: "GetSuspendedScheduleDateList",
    GetSuspendedScheduleDateTimeTypeList: "GetSuspendedScheduleDateTimeList",
    GetSuspendedSortTypeList: "GetSuspendedSortList",
    GetFeederSystemSourceCodes: "GetFeederSystemSourceCodes",
    GetFeederSystemList: "GetFeederSystemList",
    GetSchedulingCalcMasterGLCodeItemCode: "GetSchedulingCalcMasterGLCodeItemCode",
    PostSaveOutputGLCode: "SaveOutputGLCode",
    GetCalcMasterSourcePriorPeriod: "GetCalcMasterSourcePriorPeriod",
    GetDataStagingAdjustmentMenuList: "GetDataStagingAdjustmentMenuList",
    GetCriteriaTypeList: "GetCriteriaTypeList",
    GetProductCategoryTypeList: "GetProductCategoryTypeList",
    SearchRevenueExpenseProductType: "SearchRevenueExpenseProductType",
    GetLicenseSourceList: "GetLicenseSourceList",
    GetLicenseSortTypeList: "GetLicenseSortTypeList",
    SearchRevenueExpenseLicenseDetails: "SearchRevenueExpenseLicenseDetails",
    GetTableIndicatorTypeList: "GetTableIndicatorTypeList",
    GetRevenueExpenseSourceCodeTypeList: "GetRevenueExpenseSourceCodeTypeList",
    GetRevenueExpenseScheduleDateList: "GetRevenueExpenseScheduleDateList",
    GetRevenueExpenseScheduleDateTimeList: "GetRevenueExpenseScheduleDateTimeList",
    GetRevenueExpenseSortTypeList: "GetRevenueExpenseSortTypeList",
    GetRevenueExpenseLevelList: "GetRevenueExpenseLevelList",
    GetDataOriginSourceTypeList: "GetDataOriginSourceTypeList",
    GetTitleSeriesSelectionTypeList: "GetTitleSeriesSelectionTypeList",
    GetMarketGlCodeList: "GetMarketGlCodeList",
    SchedulingSourceLayoutReSequence: "SchedulingSourceLayoutReSequence",
    GetDataStagingConsoleUserList: "GetDataStagingConsoleUserList",
    GetDataStagingSourceCodesTypeList: "GetDataStagingSourceCodesTypeList",
    GetDataStagingConsoleActionList: "GetDataStagingConsoleActionList",
    GetDataStagingConsoleRequestStatusList: "GetDataStagingConsoleRequestStatusList",
    GetTempDataStagingUploadSourceCode: "GetTempDataStagingUploadSourceCode",
    GetSortTypeList: "GetSortTypeList",
    GetReportsUnmappedSourceCodeTypeList: "GetReportsUnmappedSourceCodeTypeList",
    GetDistributionChannelList: "GetDistributionChannelList",
    GetSortTableLicenceContractSortTypeList: "GetSortTableLicenceContractSortTypeList",
    GetHVMarketTypeList: "GetHVMarketTypeList",
    GetMappingTablesTerritoryTypeList: "GetMappingTablesTerritoryTypeList",
    MappingTablesTerritory: "GetMappingTablesRecordDetail",
    GetMultipleAutocompletes: "GetMultipleAutocompletes",
    GetCommentsReasonList: "GetCommentsReasonList",
    GetContractExhibList: "GetContractExhibList",
    GetStmtTriggerList: "GetStmtTriggerList",
    GetFeeTemplateList: "GetFeeTemplateList",
    GetLikeStmtList: "GetLikeStmtList",
    GetWorkStateList: "GetWorkStateList",
    GetPaymentDelivery: "GetPaymentDeliveryList",
    GetParticipaintPayeeEmailList: "GetParticipaintPayeeEmailList",
    GetProductHeadingList: "GetProductHeadingList",
    GetContractLikeContractList: "GetContractLikeContractList",
    GetContractTerritoryList: "GetContractTerritoryList",
    GetSapGlAccountList: "GetSapGlAccountList",
    GetWgaFlagsList: "GetWgaFlagsList",
    GetContractstakeholderList: "GetContractstakeholderList",
    GetMarketSystemCodeDescriptionList: "GetMarketSystemCodeDescriptionList",
    GetPlusTimesList: "GetPlusTimesList",
    GetBreakStmtList: "GetBreakStmtList",
    GetParticipaintContractGroupProductList: "GetParticipaintContractGroupProductList",
    GetDisplayTitlesLevelList: "GetDisplayTitlesLevelList",
    GetProMgrQueuePeriod: "GetProMgrQueuePeriod",
    GetProMgrQueueStatus: "GetProMgrQueueStatus",
    GetDateOperatorList: "GetDateOperatorList",
    GetSelectionList: "GetSelectionList",
    GetScheduleAList: "GetScheduleAList",
    GetGuildList: "GetGuildList",
    GetObligationIdList: "GetObligationIdList",
    GetStmtColumnList: "GetStmtColumnList",
    GetEndingAsOfList: "GetEndingAsOfList",
    GetStmtItemUpdateContractList: "GetStmtItemUpdateContractList",
    GetProductGroupList: "GetProductGroupList",
    GetFinancialSourcesList: "GetFinancialSourcesList",
    GetLabelList: "GetLabelList",
    GetProMgrQueueHistStatus: "GetProMgrQueueHistStatus",
    GetInterestRateFreqList: "GetInterestRateFreqList",
    GetMaxOperatorList: "GetMaxOperatorList",
    GetSystemCodeListDescription: "GetSystemCodeListDescription",
    GetStmtAdjustmentProductList: "GetStmtAdjustmentProductList",
    GetStmtAdjustmentR2MList: "GetStmtAdjustmentR2MList",
    GetStmtAdjustmentDataOriginList: "GetStmtAdjustmentDataOriginList",
    GetStmtThirdPartDetail: "GetStmtThirdPartDetail",
    GetPriorityStatustList: "GetPriorityStatustList",
    GetRegionList: "GetRegionList",
    GetSalesCategoryList: "GetSalesCategoryList",
    GetStatementList: "GetStatementList",
    GetPrintStmtContractGroupList: "GetPrintStmtContractGroupList",
    GetRouteQueueSortOrder: "GetRouteQueueSortOrder",
    GetEmailStatusList: "GetEmailStatusList",
    GetWeekdaysList: "GetWeekdaysList",
    GetOrdinalNumberList: "GetOrdinalNumberList",
    GetRecurringTypeList: "GetRecurringTypeList",
    GetParticipationRouteList: "GetParticipationRouteList",
    GetParticipationUserList: "GetParticipationUserList",
    GetJobCategoryList: "GetJobCategoryList",
    GetRouteList: "GetRouteList",
    GetOTSUserList: "GetOTSUserList",
    GetFilterList: "GetFilterList",
    GetRouteQueueStmtPeriodList: "GetRouteQueueStmtPeriodList",
    GetAnalystList: "GetAnalystList",
    GetCalcTypeList: "GetCalcTypeList",
    GetPaymentStatusList: "GetPaymentStatusList",
    GetTVGuildList: "GetTVGuildList",
    GetTVReportGroupList: "GetTVReportGroupList",
    GetTVR2MGroupList: "GetTVR2MGroupList",
    GetTalentDetailContractList: "GetTalentDetailContractList",
    GetTalentMenuList: "GetTalentMenuList",
    GetGuildUser: "GetGuildUser",
    GetTVR2MList: "GetTVR2MList",
    GetTVR2MGroupListWithIndicator: "GetTVR2MGroupListWithIndicator",
    GetTalentList: "GetTalentList",
    GetTalentPayeeAdjustmentsList: "GetTalentPayeeAdjustmentsList",
    GetInitiatedByList: "GetInitiatedByList",
    GetTalentContractVersionList: "GetTalentContractVersionList",
    GetTalentPayeeList: "GetTalentPayeeList",
    GetTVProductList: "GetTVProductList",
    GetTalentApplicationRoleList: "GetTalentApplicationRoleList",
    GetTalentRoleList: "GetTalentRoleList",
    GetTalentJobCategoryList: "GetTalentJobCategoryList",
    GetWGAFlagsCommonCodeList: "GetWGAFlagsCommonCodeList",
    GetTalentR2MList: "GetTalentR2MList",
    GetPayeeList: "GetPayeeList",
    GetBatchRequestAnalystList: "GetBatchRequestAnalystList",
    GetR2MGroupList: "GetR2MGroupList",
    GetMFMList: "GetMFMList",
    GetRunTypeList: "GetRunTypeList",
    GetFreeWindowOverrideList: "GetFreeWindowOverrideList",
    GetAllocationExcludesList: "GetAllocationExcludesList",
    GetTVStatusList: "GetTVStatusList",
    GetMarketListRes: "GetMarketListRes",
    GetGuildObligationMFMList: "GetGuildObligationMFMList",
    GetRuleTypeList: "GetRuleTypeList",
    GetPymtOverrideR2MList: "GetPymtOverrideR2MList",
    GetLevelList: "GetLevelList",
    GetProductPayeeList: "GetProductPayeeList",
    GetTaxLocationList: "GetTaxLocationList",
    GetTalentContractListWithCompleteDate: "GetTalentContractListWithCompleteDate",
    GetMktCodeList: "GetMktCodeList",
    GetAnimationTerritoryList: "GetAnimationTerritoryList",
    GetObligationRevenueItemList: "GetObligationRevenueItemList",
    GetObligationJobCategoryList: "GetObligationJobCategoryList",
    GetRulesMinimumsMenuList: "GetRulesMinimumsMenuList",
    GetRulesMinimumsJobCategoryList: "GetRulesMinimumsJobCategoryList",
    GetPriorContractVersionList: "GetPriorContractVersionList",
    GetContractVersionNameList: "GetContractVersionNameList",
    GetContractParentVersionList: "GetContractParentVersionList",
    GetObligationReleaseMarketList: "GetObligationReleaseMarketList",
    GetObligationCalculationList: "GetObligationCalculationList",
    GetPensionCodeList: "GetPensionCodeList",
    GetMarketGroupCodeListRes: "GetMarketGroupCodeListRes",
    GetRecipientList: "GetRecipientList",
    GetPayeeLookupList: "GetPayeeLookupList",
    GetContractGuildContractList: "GetContractGuildContractList",
    GetERAProductTypeList: "GetERAProductTypeList",
    GetMPMNumberList: "GetMPMNumberList",
    GetFamilyTitleList: "GetFamilyTitleList",
    GetIssueTitleList: "GetIssueTitleList",
    GetPPCNumberList: "GetPPCNumberList",
    GetResidualUsersList: "GetResidualUsersList",
    GetProductNumberList: "GetProductNumberList",
    GetUPDNumberList: "GetUPDNumberList",
    GetReportTextList: "GetReportTextList",
    GetRunR2MList: "GetRunR2MList",
    GetAvailabilityPlatformList: "GetAvailabilityPlatformList",
    GetAvailabilityR2MList: "GetAvailabilityR2MList",
    GetObligationTemplateZoneList: "GetObligationTemplateZoneList",
    GetActionList: "GetActionList",
    GetPaymentTypeList: "GetPaymentTypeList",
    GetPaymentJobsStatusList: "GetPaymentJobsStatusList",
    GetASRRulesList: "GetASRRulesList",
    GetASRContractGroupList: "GetASRContractGroupList",
    GetASRContractGroupParticipantList: "GetASRContractGroupParticipantList",
    GetASRJobStatusList: "GetASRJobStatusList",
    GetOPSCProductList: "GetOPSCProductList",
    GetOPSCOwnerList: "GetOPSCOwnerList"

}

export const UserMessages = {
    PageModeAdd: "Add",
    PageModeEdit: "Edit",
    PageModeView: "View",
    PageModeDelete: "Delete",
    PageModeReActivate: "Re-Activate",
    ProductSelectionError: "Please select a product",
    ProductPhotoEndDateValidation: 'Photo End Date cannot be less than the Photo Start Date',
    ProductUpdatePhotoDataConfirmation: "If the Photo Start Date/End Date, Made for Market or Product Length has been changed,</br> talent units will be auto calced. Do you want to continue?",
    StakeholderDetailSaveErrorWithBuisness: "Buisness Name should not be left blank.",
    StakeholderDetailSaveErrorWithIndividual: "Last Name should not be left blank.",
    SetDefaultSucessMsg: 'Default Screen details updated successfully',
    StakeHolderSelectionError: "Please select StakeHolder",
    StakeholderEmailSelectionError: "Please select Stakeholder to view Email",
    StakeholderPhoneSelectionError: "Please select Stakeholder to view phone details",
    ProductLocSaveDaysWorkError: "Days worked must be greater than zero",
    ProductLocSelectionError: "Please select product to view location details",
    ProductSearchError: 'You must enter a MPM Number / Family Title / Product Title / Issue Title or PPC Number',
    ProductRelatedSelectionError: "Please select product to view Related Stakeholder details",
    StakeholderRoleSelectionError: "Please select Stakeholder to view Roles",
    StakeholderAddressSelectionError: "Please select Stakeholder to view Address",
    StakeholderOnHoldSelectionError: "Please select Stakeholder to view On Hold",
    SearchMinLengthError: 'Please enter minimum ' + SearchSetting.MinimumLettersForSearch + ' letters for search',
    StakeholderSearchError: 'You must enter a First Name / Middle Name / Last Name/ </br>Corporate Name / SSN / TIN / Employee Id / SAP Id / Stakeholder Role',
    MarketGroupCodeDeleteError: 'Please select market group code to be deleted',
    SystemCodeAlreadyActiveError: 'Selected system code is already active.',
    SystemCodeRowSelectActiveError: 'Please select record to be activated',
    ExpirationDateError: "Expiration Date should be greater than or equal to Effective Date",
    ExpirationMessageError: "Expiration description should not be blank",
    MarketGroupMatrixDeleteError: "Please select a row From Grid",
    MarketGroupMatrixApplyError: "Please select Made for Market and Release to Market Group.",
    CodesGLItemActivityDateComparisonError: 'Expiration Date should be greater than or equal to Effective Date',
    contractGroupSelectionError: "Please enter Contract Group",
    CodesGLItemAssignError: 'Cannot Assign GLs at this level',
    CodesGLItemMoveError: 'Gl Codes cannot be moved from one item to another. Please use Assign/Remove',
    CodesGLItemActivityDateError: 'Cannot set Activity Date at this level',
    OnEditNoRecordSelectedError: 'Please select a record to be updated',
    OnDeleteNoRecordSelectedError: 'Please select a record to be deleted',
    OtherItemSelectionError: "Please select an Other item",
    GLcodeSearchError: 'Insufficient search criteria',
    StakeHolderUpHoldStatusError: "Cannot Extend/Release hold which is not active. Please select a hold which is active and try again",
    StakeHolderonHoldExtendPeriodDate: "No more periods to extend",
    StakeHolderonHoldReleaseReinstateError: "Cannot Release/Reinstate multiple holds. Please check only one.",
    StakeHolderonHoldReleaseSaveError: "Cannot release hold when related contract is with FCA",
    StakeHolderonHoldReinstateError: "Cannot Reinstate hold which is already active. Please select a hold which is not active and try again",
    StakeHolderOnHoldSearchError: "Please enter criteria into any one of the other fields.",
    ContractSearchError: "Please select a Contract Group or a StakeHolder",
    ProductDetailEditError: "Cannot edit product details. Please un-complete the contracts for guilds in the Residuals module.",
    SecurityUserHourlyRate: "Hourly rate should range only $0.01 and $999.99",
    OtherItemVerifyButtonBlankValue: "Blank",
    FinancialGLSourceCodeError: "G/L Source Code should not be blank",
    FinancialExpiredGLSourceCodeError: "Cannot View Expired G/L Source Code in EDIT Mode",
    FinancialGLSourceCodeReActivateError: "Only Expired G/L Source Code can be Re-Activated",
    FinancialGLSourceCodeExpiredDateError: "Expiration Date should be greater than or equal to Effective Date",
    ExpressionFunctionError: " Should be only once in the expression",
    ExpressionVariableError: "  has to be followed by a variable",
    ExpressionOnlyOneFunction: "not allowed. Only one function can exist in an expression",
    ExpressionItemCannotRefer: "An item cannot refer to itself in the expression",
    FinancialGLCodesSearchCriteriaError: "Insufficient or Invalid combination of search criteria.",
    MoveRootNodeError: "Cannot copy or Move the root",
    SelectSourceTerritoryError: "Please select a source Territory",
    SelectDestinationTerritoryError: "Please select destination Territory",
    TerritorySameSourceAndDestinationError: "Source and the Destination Territory codes cannot be same",
    TerritorySameRootCopyError: "Cannot copy within the same root",
    TerritoryMoveSameTerritoryError: "Can move only within the same territory",
    TerritorySelectHigherDestinationError: "Please select a higher destination Territory Type",
    MandatoryFieldsError: "Please select all the fields",
    MoveFromWorldWideError: "Please Copy or Move only from World Wide",
    CodesMarketGroupResidualParticipationSelectError: "Please select either Residual or Participations.",
    CodesSystemCodeTypeError: "Please select Code Type",
    SecurityUserAddMandatorySelect: 'Please perform Search before Add',
    ExpirationDateRequiredError: "Effective Date should not be blank",
    SecurityUserAddMandatorySearch: "Please select both Application and Role.",
    GenericSeachCriteria: "Please Enter Criteria",
    TerritoryListSearchMandat: "Please select a territory root and then wait for the tree view of territory groupings to load",
    TerritoryListSearchNoMoreOccurrences: "No More Occurrences",
    TerritoryListSearchNoOccurrences: "No Occurrences",
    FinancialUpdateGLCodeMarketCodeError: "Please select a R2M Code and R2M Override",
    FinancialUpdateGLCodeTerritoryCodeError: "Please select a Terr Code and Terr Override",
    FinancialTblsCurrencyFrequencySourceSelectedError: "Please select Exchange Rate Frequency and Exchange Rate Source.",
    ActivitiesSelectionError: "Please select an Activity",
    StakeHolderPrimaryPayeeSelectionError: "This Primary Payee record is not selectable as it is a 99 Record.",
    ContractSearchStakeHolderError: "Please select a Stakeholder before selecting a role",
    RouteSelectionError: "Please select a Route",
    ActivitiesSequenceExistError: " No Sequence exists",
    AssignRespUserError: "Cannot assign department user when there is an assigned user.</br> Please clear the assigned user and try again",
    SearchBeforeAddError: 'Please perform Search before Add',
    EndDateError: "End Date should be greater than or equal to Begin Date",
    okselectRecord: "Please select a record",
    DeleteRestriction: "The operation you requested is not valid in this context",
    NotApplicable: "N/A",
    StakeholderDetailEmplClassSapVendorError: "Stakeholder has an Empl ID, Sap Vendor ID should be left blank",
    ValidPeriodEndingDateError: "Please enter a valid period ending date",
    NoRecordForExtensionError: "Nothing to Extend",
    NoRecordForReleaseError: "Nothing to Release",
    NoRecordForReinstateError: "Nothing to reinstate",
    NoSelectedRecordForExtensionError: "Please check at least one hold to extend",
    NoSelectedRecordForReleaseError: "Please check at least one hold to release",
    NoSelectedRecordForReinstateError: "Please check at least one hold to reinstate",
    OnEditExpirationDateCheck: 'Cannot view expired system code in the "Edit" mode',
    SelectValue: 'Select Value:',
    CodesGLItemActivityDateSearchError: 'One more criteria has to be entered',
    SelectRowFromGrid: 'Please select at least one row from the grid',
    ItemCodeAlphaNumeric: 'Item Code accepts only AlphaNumeric',
    showMessageTitle: 'Information / Warning',
    DataStagingProductSearch: 'Data Staging Product Search',
    DataStagingLicenseSearch: 'Search Licensee/Licensor',
    SearchDataOriginCodes: 'Search Data Origin Codes',
    SourceStatusDetail: 'Source Status Detail',
    RevenueExpenseSearchTerritory: "Revenue Expense Search Territory",
    RevenueExpenseCurrentStatus: "Source Status Detail",
    GLSearch: "Search GL Account",
    FromToDateValidation: "To Date should be greater or equal to From Date",
    OneYearDateRange: "Date range cannot exceed one year",
    StatusNotScheduled: "Not yet scheduled, cannot see the detail",
    DSViewErrorValidationMsg: "To View Errors: Please Select a Source with Request Status in Validation/Complete With Error.",
    DSAdjusmentsFileLengthError: 'Upload filename exceeds 100 characters maximum limit. Please make it <= 100 characters long and try again!',
    DSAdjusmentsFileNameError: 'Please select a file without a comma in the name.',
    TDSUploadSuccessPrompt: 'Your upload file has been batched.</br>When the upload is complete, you will receive an email.',
    TDSUploadControlFileLengthError: "Control filename (including it's path) exceeds 255 characters maximum limit. Please make it <= 255 characters long and try again!",
    TDSUploadDataFileLengthError: "Data filename (including it's path) exceeds 255 characters maximum limit. Please make it <= 255 characters long and try again!",
    TDSUploadControlFilenameError: 'Please select a File with a "CTL" title to Upload in the Control File Edit Browse box.',
    TDSUploadDataFilenameError: 'Please select a File with a "DATA" title to Upload in the Data File Edit Browse box.',
    TempDataStagingselectSourceError: 'Please select checkbox to process one or more source(s).',
    ReportsUnmappedPrompt: 'Please select Period End date.',
    LastDateOfMonthError: "Please enter a valid period: Last date of month",
    GLSourceSelectionError: "Please Select G/L Source",
    SourceTablesCalendarPrompt: 'Please select a source code first',
    SourceTablesLicenseSelectExpiredLicenseError: "Please select a expired licensee(sor)",
    SourceTablesLicenseSelectOnlyExpiredLicenseError: "Only expired licensees(ors) can be Re-Activated",
    SourceTablesLicenseSelectMostRecentExpiredLicenseError: "Only the most recent licensee(or) can be Re-Activated ",
    SourceTablesLicenseUpdateError: "An Expired licensee(or) cannot be modified",
    NoMoreRecordError: "No More Record",
    SourceTablesCallLetterExpiredItemError: 'Cannot view expired item in "Edit" mode',
    SecheduleSelectSourceCodeError: "Please select a source code.",
    ValidDateRange: "Year should range between 1900 and 2078",
    FeederSystemSearchError: 'Only one of the sources should be selected',
    PaggingRevertingMsg: "No more records..reverting to previous view",
    DSChangeStatusConfirm: "This will just change the batch status to 'Complete'. Please make sure to contact PARIS IT support to clean left over data (if any) before you attempt to re-submit the batch again. Want to proceed ?",
    DSRevenueMatrixChangeStatusConfirm: "This will create a new revenue matrix refresh request. Want to proceed ?",
    SaveConfirmMsg: "Are you sure you want to save changes",
    TerritorySearchError: "Please enter a Territory Name to be searched for",
    payeeSelectionError: "Payee field cannot be left blank",
    payeeFetchError: "An error occurred while Populating the Payee List",
    SelectionNumberError: "Please select a Product before Selections",
    LoadScreenErrMsg: 'Unable to load screen ,Report this error to the PARIS Support team',
    QueueUploadUsageFileLengthError: 'Upload Batched: The file has to be less than 4 MB!',
    NoRecordFound: 'No record found',
}

export const ActivityAssignRespUser = {
    AssignRespUserFullNameCheck: '**Department User**'
}

export const ControllerName = {
    StakeHolderRole: 'StakeHolderRole'
}

export const StakeHolderCoporatorIndicator = {
    TaxIdBusinessData: 'TIN',
    TaxIdBusinessValue: 1778,
    TaxIdIndividualData: 'SSN',
    TaxIdIndividualValue: 227
}

export const defaultDeliveryMethod =
{
    POSTAL: "2994"
}

export const CodesGLItemConstants = {
    TypeIndicator: 'G',
    GLIndicator: 1
}

export const ProductDetailConstant = {
    genericAltStudio: "GENERIC ALT STUDIO",
    All: "ALL"
}

export const GridSelectionMode = {
    Single: { checkboxOnly: 'false', mode: 'single' },
    Multiple: { checkboxOnly: 'true', mode: 'multiple' }
}

export const ApplicationId = {
    DataStaging: 1001,
    RESIDUALS: 1002,
    Participation: 1003,
    Administration: 1004,
    MgmtReports: 1005,
    Other: 1007,
    ProcessingManager: 1008
}

export const AssignedUnassigned = {
    Assigned: "ASSIGNED",
    Unassigned: "UNASSIGNED"
}

export enum WindowType {
    PrimaryTab = 228,
    SecondaryTab = 229,
    Window = 230,
    Homepage = 231
}

export enum MarketFlag {
    MadeForMarket = 1,
    ParticipationsMarketGroup = 2,
}
export const SearchOtherItem = {
    ItemCode: "I",
    StatementItemCode: "S",
    CodesGLItemCode: "G",
    GLSearchModuleTypeAdmin: "A",
    GLSearchModuleTypeDatastaging: "D",
    GLSearchModuleTypeParticipation: "P"
}
export const ApplicationCodesChar =
{
    Participation: "P",
    Residual: "R"
}

export const FinancialGLCodesConst = {
    DefaultReleaseMarketValue: '',
    DefaultReleaseMarketData: 'None',
    DefaultGLSource: 'OP-P-SUM',
    DefaultSearchType: 'G/L Codes'
}

export const SpliterConfig = {
    HeaderHeightForNS: 50,
    GridHeightForNS: 100,
    HeaderHeight: 60,
    GridHeight: 150,
    DyanmicGridHeight: 10,
    PanSizeHalfHeight: 50,
    PanSizeMaxHeight: 95,
    PanSizeMinHeight: 30
}

export class TreeNode {
    parentNode: string;
    currentNode: string;
    territoryCode: string;
    territoryName: string;
    levelNumber: number;
    territoryTypeCode: string;
    shortName: string;
}

export const TerritoryTypeCodeChar =
{
    Market: "M",
    Region: "R",
    Country: "C"
}

export const CopyMoveCodeChar =
{
    Copy: "C",
    Move: "M"
}

export const StakeHolderConstants = {
    PhoneType: 'RESIDENTIAL',
    DefaultStatementDeliveryMethod: "ELECTRONIC/EMAIL",
    AddressDefaultCountry: 'USA',
    AddressDomesticStateData: 'CA',
    AddressDefaultAddressType: 'RESIDENTIAL',
    NonSelectableEmplRecord: 99,
    NonSelectableRole: 'PRIMARY PAYEE'
}

export const FinancialtblsCurrencyRateConstants = {
    DefaultExchangeRateFrequency: "MONTHLY",
    DefaultExchangeRateSource: "Wall Street Journal (East Coast)",

}

export const SecurityUserAssignConstants = {
    From: "F",
    To: "T"
}

export const CodesOtherItemCategoryConstants = {
    CONTRACT: "CONTRACT",
    DCONSTANT: "DCONSTANT",
    NCONSTANT: "NCONSTANT",
    SCONSTANT: "SCONSTANT",
    ALL: "ALL",
    SelectOne: "Select One"
}
export const ArithmeticOperation = {
    Sum: "/SUM/i",
    Max: "/MAX/i",
    Min: "/MIN/i"
};

export const CorporateIndicatorConstants = {
    Corp: "Corp",
    Ind: "Ind"

};
export const StakeHolderOnHoldConstants = {
    Other: "OTHER",
    ItemIndicator: "1"
}
export const StakeHolderHoldType = {
    StakeHolder: "S",
    Contract: "C",
    Payee: "P"
}
export const ActiveIndicator =
{
    YES: "yes",
    No: "no"
}

export const StakeHolderIndicator =
{
    YES: "Y",
    NO: "N"
}

export const RegexConstants =
{
    Email: '^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$',
    Phone: '^\d{3}-\d{3}-\d{4}$'
}

export const StakeHolderRole = {
    Master: "1",
    Role: "2"
}

export const StakeholderOnHoldConstant = {
    None: "None",
    All: "All"
}

export const SchedulingSuspendedConstant =
{
    Date: 2,
    DateTime: 1,
    DisplayAllColumn: "Y",
    DisplayCurrentPage: "X"
}

export const SchFeederSysStatus =
{
    CalenderSource: "5",
    FeederSystem: "4",
    Frequency: "3",
    FinancialData: "0",
    NonFinancialData: "1"
}
export const SchedulingSourceConstants =
{
    SourceFileName: "ME-UPLOAD",
    GLSourceCode: "OP-P-SUM",
    ME: "ME",
    SaveAs: "Save As",
    Save: "sa",
    Add: "a",
    Edit: "e",
    EN_US: "en-US"
}

export const ModuleId = {
    Admin: 1
}

export const GridRecordNavDirection = {
    Current: "X",
    First: "T",
    Next: "N",
    Previous: "P",
    Last: "L"
}

export const FinancialNonFinancialRadio = {
    FinancialData: 1,
    NonFinancialData: 0,
    Both: 2
}
export const SystemCalendarSourceCodes = {
    FrequencyCode: 3
}

export const SystemSourceCodes = {
    SourceCode: 1
}

export const SystemFrequencySourceCodes = {
    SourceType: 2,
    SourceFrequency: 3,
    CalendarSource: 5,
    QuantityType: 6
}

export const SystemSourceCodesFeeder = {
    FeederSystem: 4,
    NonFinancialData: "1"
}

export const DefaultSelections = {
    DataStagingSelectedSource: 'FHVAR',
    Currency: 2772,
    EffectiveDate: '01/01/1970'
}

export const SchedulingCalcMasterConst = {
    ProductWindowName: "PROD",
    SourceWindowName: "SOUR",
    Deliminator: '|'
}

export const CriteriaTypeConstants = {
    ERA_PDT: "ERA_PDT",
    PI_SYSN: "PI_SYSN",
    PAR_PDT: "PAR_PDT",
    ERA_LVL: "ERA_LVL"
}

export const RevenueExpenseConstants = {
    LimitIndicator: 1,
    MeasureConstant: 1,
    MadeForMarketConstant: 1,
    ReleaseToMarketConstant: 2,
    FiscalDay: "12/31/2030"
}

export const RevenueExpenseTableIndicator =
{
    Revenue: "R",
    ProdCast: "P",
    HomeVideo: "H",
}

export const RevenueExpenseTitleSeries =
{
    Title: "T",
    Series: "s",
    Selection: "H",
}

export const UploadAdjustmentConstant =
{
    ControlKeyword: 'ctl',
    DataKeyword: 'data',
    UploadMaxFileLength: 255,
    RevExp: 'R',
    HomeVideo: 'H',
    AdjustmentMaxFileLength: 100
}

export const ReportMode =
{
    Summary: "S",
    Detail: "D"
}

export const TerritoryCodesConstant =
{
    RCTerritory: "RC",
    VPTerritory: "VP",
    TVTerritory: "TV",
    SAPCTerritory: "SAPC",
    SAPFTerritory: "SAPF",
    SAPUTerritory: "SAPU"
}

export const SetupTalentConstant =
{
    PymtMethod: "PAYROLL",
    PymtMethodCode: "163",
    PymtDelivery: "CASHIER",
    PymtDeliveryCode: "1493",
    WGAFlag: "WGA_TEAM_FLAG",
    GuildStakeholderRoleId: 1028,
    SAGGuildStakeholderRoleId: 1038
}

export const RulesMinimumsConstant =
{
    MediaCode: "1686",
    ProductLengthCode: "151",
    R2MGroupCode: "ALL",
    MFMCode: "ALL"
}

export const RulesTablesPlatformSubscriberConstant =
{
    R2MGroupCode: "ALL",
}

export const RulesContractConstant =
{
    InitialCompMinimums: 2324,
    Minimums: 2323,
    BasicGuildAgreement: "Basic Guild Agreement"
}

export class ErrorEntity {
    errorHeader: string;
    errorDesclst: Array<ErrorDesc>;
}

export class ErrorDesc {
    errorCode: string;
    errorDescription: string;
}

export class AppsettingsModel {
    database: any;
    ssrsReportSetting: any;
    viewDocument: any
}

export class GridColumn {
    field: string;
    title: string;
    width: string;
    filterable: boolean = false;
    hidden: boolean = false;
    filter: string;
    sortable: boolean = false;
    align: string;
}

export const ContractGroup =
{
    TURNAROUND: "2423"
}

export const ContractConstant =
{
    SAPGL: "233111003 - ACCRD PART-PYMNTS",
    ValidatedBrief: "Unapproved",
    StatementHeadingsCompany: "Paramount Pictures",
    CompanyStakeholderRoleId: 1003
}

export const environmentSettings =
{
    toggleMainMenu: false,
    toggleShortCutKeyPanel: false,
    toggleHelp: false
}

export const PaymentType =
{
    Paid: "1659"
}

export enum KeyCodes {
    Alt = 18,
    H = 72,
    W = 87,
    C = 67,
    V = 86,
    S = 83,
    B = 66,
    F = 70,
    M = 77,
    A = 65,
    D = 68,
    R = 82,
    N = 78,
    Z = 90,
    T = 84,
    I = 73,
    G = 71,
    J = 74,
    E = 69,
    K = 75,
    L = 76,
    P = 80,
    Q = 81,
    U = 85,
    Y = 89,
    X = 88,
    O = 79
}

export const DeliveryManagerConst = {
    EmailStatusCode: 2981,
    ContactTypeCode: 2986
}

export const nodeList: Array<{ nodeDesc: string, nodeColor: string }> =
    [{ nodeDesc: "CONTRACT GROUP", nodeColor: "#f0958a" }, { nodeDesc: "CONTRACTS", nodeColor: "#ddc5e7" },
    { nodeDesc: "PARTICIPANTS", nodeColor: "#f7cccc" }, { nodeDesc: "PRODUCTS", nodeColor: "#44aecc" },
    { nodeDesc: "STATEMENTS", nodeColor: "#b8d3fe" }, { nodeDesc: "INCOMING", nodeColor: "#8a88c9" },
    { nodeDesc: "BCC", nodeColor: "#9dc6a6" }, { nodeDesc: "FSO", nodeColor: "#ade9dd" },
    { nodeDesc: "Payee", nodeColor: "#98a462" }, { nodeDesc: "CCs", nodeColor: "#f6d2ae" },
    { nodeDesc: "REVISIONS", nodeColor: "#ee8c5d" }, { nodeDesc: "Include/Exclude", nodeColor: "#eeb3c3" },
    { nodeDesc: "Document Selection", nodeColor: "#bda186" }, { nodeDesc: "Selection Ranges", nodeColor: "#e7c8b4" },
    { nodeDesc: "MinMax", nodeColor: "#b4b57d" }, { nodeDesc: "Payment Summary", nodeColor: "#b8a096" },
    { nodeDesc: "Report Type", nodeColor: "#b3dec3" }, { nodeDesc: "Adjustments", nodeColor: "#839ead" },
    { nodeDesc: "Event", nodeColor: "#f79292ad" }, { nodeDesc: "Include-Exclude", nodeColor: "#fbcc82" },
    { nodeDesc: "Allocations", nodeColor: "#ab9752" }, { nodeDesc: "Definition", nodeColor: "#eeb3c3" },
    { nodeDesc: "Includes / Excludes", nodeColor: "#f0958a" },
    { nodeDesc: "Product", nodeColor: "#b4b57d" }, { nodeDesc: "GL Items", nodeColor: "#ddc5e7" },
    { nodeDesc: "Items", nodeColor: "#f7cccc" }];


export const RouteQueue =
{
    RouteToSetupReason: "2087",
    RouteToSetupReasonOTS: "2086",
    DeptCode: "1230",
    JobTitleCode: "1652"
}

export const RouteContractReassign =
{
    SequenceNumberString: "1~2~3~4~5~6~7",
    ProcessManager: "PROCESSMGR"
}

export const ResidualProcessPymt =
{
    GridRowLimit: 3000
}

export const ResidaulsSetupStatus =
{
    Season: "SEA",
    Series: "SER",
    SeasonSeries: "sea_ser",
    Episode: "EPI"
}

export const ResidualProcessInitiate =
{
    ReportGroupCode: 2314
}

export const ResidualsRulesObligation =
{
    DefaultMediaForSearch: 1686,
    RES19GuildStkRoleId: 1040,
    DefaultMFMTheatrical: 'TH',
    RES29ApplyToGross: 2517
}

export const ResidualsSetupTalentlookup =
{
    pymtMethodCode: 163,
    pymtDeliveryCode: 1493,
    allocationPercent: 100
}

export const ResidualsProcessReports =
{
    StatusReadyForExecCertification: '2208'
}

export const ResidualsQueueUsage = {
    ReportingGroup: '002',
}

export const UploadUsageConstant =
{
    UsageMaxFileLength: 4190000
}

export const ResidualsProductItemHierAdjustment = {
    FinancialSourceSAPGL: 'SAP-GL',
}