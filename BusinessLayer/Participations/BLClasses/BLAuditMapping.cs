using Aspose.Cells;
using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Reflection;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLAuditMapping : IBLAuditMapping
    {
        private const string SPApproldUserIDAppSettingName = "setAppRoleUserId";
        private const string SPApproldUserPWDAppSettingName = "setAppRoleUserPwd";

        private readonly IAuditMappingAccessRightsRepository _AuditMappingAccessRightsRepo;
        private readonly IAuditMappingDownloadFileRepository _AuditMappingDownloadFileRepo;
        private readonly IAuditMappingFiscalCalendarRepository _AuditMappingFiscalCalendarRepo;
        private readonly IAuditMappingSAPParisFilterRepository _AuditMappingSapParisFilterRepo;
        private readonly IAuditMappingExcludedCompanyRepository _AuditMappingExcludedCompanyRepo;
        private readonly IAuditMappingExcludedChargeEntityRepository _AuditMappingExcludedChargeEntityRepo;
        private readonly IAuditMappingSectionR2mRepository _AuditMappingSectionR2mRepo;
        private readonly IAuditMappingSectionItemsRepository _AuditMappingSectionItemsRepo;
        private readonly IAuditMappingFiscalToParisR2mRepository _AuditMappingFiscalToParisR2mRepo;
        private readonly IAuditMappingGlHistoryRepository _AuditMappingGlHistoryRepo;
        private readonly IAuditMappingParisDayIdToFiscalRepository _AuditMappingParisDayIdToFiscalRepo;
        private readonly IAuditMappingUpdateMappingRepository _AuditMappingUpdateMappingRepo;
        private readonly IAuditMappingSectionStmtItemsRepository _AuditMappingSectionStmtItemsRepo;
        private readonly IAuditMappingR2mCodesRepository _AuditMappingR2mCodesRepo;
        private readonly IAuditMappingR2mGroupsRepository _AuditMappingR2mGroupsRepo;
        private readonly IAuditMappingSectionR2mCharmRepository _AuditMappingSectionR2mCharmRepo;
        private readonly IAuditMappingGLItemHierarchyRepository _AuditMappingGLItemHierarchyRepo;

        public BLAuditMapping(IAuditMappingAccessRightsRepository AuditMappingAccessRightsRepo, IAuditMappingDownloadFileRepository AuditMappingDownloadFileRepo, IAuditMappingFiscalCalendarRepository AuditMappingFiscalCalendarRepo, IAuditMappingSAPParisFilterRepository AuditMappingSapParisFilterRepo,
        IAuditMappingExcludedCompanyRepository AuditMappingExcludedCompanyRepo, IAuditMappingExcludedChargeEntityRepository AuditMappingExcludedChargeEntityRepo, IAuditMappingSectionR2mRepository AuditMappingSectionR2mRepo,
        IAuditMappingSectionItemsRepository AuditMappingSectionItemsRepo, IAuditMappingFiscalToParisR2mRepository AuditMappingFiscalToParisR2mRepo, IAuditMappingGlHistoryRepository AuditMappingGlHistoryRepo,
        IAuditMappingParisDayIdToFiscalRepository AuditMappingParisDayIdToFiscalRepo, IAuditMappingUpdateMappingRepository AuditMappingUpdateMappingRepo, IAuditMappingSectionStmtItemsRepository AuditMappingSectionStmtItemsRepo,
        IAuditMappingR2mCodesRepository AuditMappingR2mCodesRepo, IAuditMappingR2mGroupsRepository AuditMappingR2mGroupsRepo, IAuditMappingSectionR2mCharmRepository AuditMappingSectionR2mCharmRepo, IAuditMappingGLItemHierarchyRepository AuditMappingGLItemHierarchyRepo)
        {
            _AuditMappingDownloadFileRepo = AuditMappingDownloadFileRepo;
            _AuditMappingFiscalCalendarRepo = AuditMappingFiscalCalendarRepo;
            _AuditMappingSapParisFilterRepo = AuditMappingSapParisFilterRepo;
            _AuditMappingExcludedCompanyRepo = AuditMappingExcludedCompanyRepo;
            _AuditMappingExcludedChargeEntityRepo = AuditMappingExcludedChargeEntityRepo;
            _AuditMappingSectionR2mRepo = AuditMappingSectionR2mRepo;
            _AuditMappingSectionItemsRepo = AuditMappingSectionItemsRepo;
            _AuditMappingFiscalToParisR2mRepo = AuditMappingFiscalToParisR2mRepo;
            _AuditMappingGlHistoryRepo = AuditMappingGlHistoryRepo;
            _AuditMappingParisDayIdToFiscalRepo = AuditMappingParisDayIdToFiscalRepo;
            _AuditMappingAccessRightsRepo = AuditMappingAccessRightsRepo;
            _AuditMappingUpdateMappingRepo = AuditMappingUpdateMappingRepo;
            _AuditMappingSectionStmtItemsRepo = AuditMappingSectionStmtItemsRepo;
            _AuditMappingR2mCodesRepo = AuditMappingR2mCodesRepo;
            _AuditMappingR2mGroupsRepo = AuditMappingR2mGroupsRepo;
            _AuditMappingSectionR2mCharmRepo = AuditMappingSectionR2mCharmRepo;
            _AuditMappingGLItemHierarchyRepo = AuditMappingGLItemHierarchyRepo;
        }

        public List<AuditMappingEntity> GetRecordList(AuditMappingEntity searchContext, ExceptionMessage message)
        {
            Workbook workbook = new Workbook();
            workbook.Settings.MemorySetting = MemorySetting.MemoryPreference;
            workbook.RemoveDefaultWorksheet();

            Aspose.Cells.License license = new Aspose.Cells.License();
            ExcelGenerator.SetAsposeLicense(license, ConfigurationManager.AppSettings["LicenseCells"]);

            List<AuditMappingEntity> ModelData = new List<AuditMappingEntity>();
            ModelData = _AuditMappingDownloadFileRepo.GetSPData(new { }, message).EntityList;
            ModelData[0].AuditMappingFiscalCalendarEntity = _AuditMappingFiscalCalendarRepo.GetSPData(new { }, ModelData[0].Query, message).EntityList;
            ModelData[0].AuditMappingSapParisFilterEntity = _AuditMappingSapParisFilterRepo.GetSPData(new { }, ModelData[1].Query, message).EntityList;
            ModelData[0].AuditMappingExcludedCompanyEntity = _AuditMappingExcludedCompanyRepo.GetSPData(new { }, ModelData[2].Query, message).EntityList;
            ModelData[0].AuditMappingExcludedChargeEntity = _AuditMappingExcludedChargeEntityRepo.GetSPData(new { }, ModelData[3].Query, message).EntityList;
            ModelData[0].AuditMappingSectionR2mEntity = _AuditMappingSectionR2mRepo.GetSPData(new { }, ModelData[4].Query, message).EntityList;
            ModelData[0].AuditMappingSectionR2mCharmEntity = _AuditMappingSectionR2mCharmRepo.GetSPData(new { }, ModelData[5].Query, message).EntityList;
            ModelData[0].AuditMappingSectionItemsEntity = _AuditMappingSectionItemsRepo.GetSPData(new { }, ModelData[6].Query, message).EntityList;
            ModelData[0].AuditMappingSectionStmtItemsEntity = _AuditMappingSectionStmtItemsRepo.GetSPData(new { }, ModelData[7].Query, message).EntityList;
            ModelData[0].AuditMappingFiscalToParisR2mEntity = _AuditMappingFiscalToParisR2mRepo.GetSPData(new { }, ModelData[8].Query, message).EntityList;
            ModelData[0].AuditMappingGlHistoryEntity = _AuditMappingGlHistoryRepo.GetSPData(new { }, ModelData[9].Query, message).EntityList;
            ModelData[0].AuditMappingParisDayIdToFiscalEntity = _AuditMappingParisDayIdToFiscalRepo.GetSPData(new { }, ModelData[10].Query, message).EntityList;
            ModelData[0].AuditMappingR2mCodesEntity = _AuditMappingR2mCodesRepo.GetSPData(new { }, ModelData[11].Query, message).EntityList;
            ModelData[0].AuditMappingR2mGroupsEntity = _AuditMappingR2mGroupsRepo.GetSPData(new { }, ModelData[12].Query, message).EntityList;
            ModelData[0].AuditMappingGLItemHierarchyEntity = _AuditMappingGLItemHierarchyRepo.GetSPData(new { }, ModelData[13].Query, message).EntityList;

            WriteWorksheetFromQueryData(ModelData[0].Query, ModelData[0].TabName, ModelData[0].AuditMappingFiscalCalendarEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[1].Query, ModelData[1].TabName, ModelData[0].AuditMappingSapParisFilterEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[2].Query, ModelData[2].TabName, ModelData[0].AuditMappingExcludedCompanyEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[3].Query, ModelData[3].TabName, ModelData[0].AuditMappingExcludedChargeEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[4].Query, ModelData[4].TabName, ModelData[0].AuditMappingSectionR2mEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[5].Query, ModelData[5].TabName, ModelData[0].AuditMappingSectionR2mCharmEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[6].Query, ModelData[6].TabName, ModelData[0].AuditMappingSectionItemsEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[7].Query, ModelData[7].TabName, ModelData[0].AuditMappingSectionStmtItemsEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[8].Query, ModelData[8].TabName, ModelData[0].AuditMappingFiscalToParisR2mEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[9].Query, ModelData[9].TabName, ModelData[0].AuditMappingGlHistoryEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[10].Query, ModelData[10].TabName, ModelData[0].AuditMappingParisDayIdToFiscalEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[11].Query, ModelData[11].TabName, ModelData[0].AuditMappingR2mCodesEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[12].Query, ModelData[12].TabName, ModelData[0].AuditMappingR2mGroupsEntity, workbook, false);
            WriteWorksheetFromQueryData(ModelData[13].Query, ModelData[13].TabName, ModelData[0].AuditMappingGLItemHierarchyEntity, workbook, false);
            workbook.Save(ConfigurationManager.AppSettings["STGAdjustmentFolderPath"] + "mapping_files.xlsx");
            workbook = null;
            return ModelData;
        }

        private void WriteWorksheetFromQueryData<T>(string sqlQuery, string sheetName, List<T> entityList, Workbook workbook, bool putTotalsOnTop)
        {
            Worksheet currentWorksheet = workbook.Worksheets[workbook.Worksheets.Add()];
            currentWorksheet.Name = sheetName;
            Cells cells = currentWorksheet.Cells;
            PageSetup pageSetup = currentWorksheet.PageSetup;
            Range range;
            int rowLimit = 1048570, count = 0, i = 0, sheetCount = 0;
            int iLastRow = putTotalsOnTop ? 2 : 0;
            List<int> dollarColumns = new List<int>();
            string type = "";
            Style dollarstyle = cells[iLastRow, 1].GetStyle();
            dollarstyle.Custom = ExcelGenerator.DollarFormat;
            PropertyInfo[] entityPropertiesInfoList = typeof(T).GetProperties();
            string entityName = typeof(T).Name;
            List<string> entityPropertiesList = new List<string>();
            foreach (var property in entityPropertiesInfoList)
                entityPropertiesList.Add(property.Name);
            Dictionary<string, spPropertyDataTypePair> headerList = getHeaderList(entityPropertiesList, entityName);
            int[] columnMaxLength = new int[headerList.Count];
            string[] columnFormatDirective = new string[headerList.Count];
            foreach (var item in headerList)
            {
                string RawHeader = item.Value.spProperty;
                string[] headerArray = RawHeader.Split('~');
                if (headerArray.Length > 1)
                {
                    string formatDirective = headerArray[1];
                    columnFormatDirective[i] = formatDirective;
                    if (formatDirective.ToLower().Trim() == "dollars")
                        dollarColumns.Add(i);
                }
                else
                    columnFormatDirective[i] = "";
                cells[iLastRow, count].PutValue(item.Key);
                columnMaxLength[i] = item.Value.spProperty.Split('~')[0].Length;
                count++;
                i++;
            }
            iLastRow++;
            double doubleValue = 0;
            foreach (T value in entityList)
            {
                foreach (var property in entityPropertiesInfoList)
                {
                    if (headerList.ContainsKey(property.Name))
                        headerList[property.Name].spValue = Convert.ToString(property.GetValue(value));
                }
                i = 0;
                foreach (var item in headerList)
                {
                    if (item.Value.spValue != null && columnMaxLength[i] < item.Value.spValue.Length)
                        columnMaxLength[i] = item.Value.spValue.Length;
                    type = item.Value.dataType;
                    if (!String.IsNullOrEmpty(item.Value.spValue))
                    {
                        if (type.ToLower() == "system.string" || type.ToLower() == "system.datetime")
                        {
                            if (columnFormatDirective[i].ToLower() == "dollars" && double.TryParse(item.Value.spValue, out doubleValue))
                            {
                                cells[iLastRow, i].PutValue(doubleValue);
                                cells[iLastRow, i].SetStyle(dollarstyle);
                            }
                            else
                                cells[iLastRow, i].PutValue(item.Value.spValue);
                        }
                        else
                        {
                            if (columnFormatDirective[i].ToLower() == "dollars" && double.TryParse(item.Value.spValue, out doubleValue))
                            {
                                cells[iLastRow, i].PutValue(doubleValue);
                                cells[iLastRow, i].SetStyle(dollarstyle);
                            }
                            else
                            {
                                if (type.ToLower().IndexOf("system.int32") > -1)
                                    cells[iLastRow, i].PutValue(Convert.ToInt32(item.Value.spValue));
                                else
                                    cells[iLastRow, i].PutValue(item.Value.spValue);
                            }
                        }
                    }
                    i++;
                }
                iLastRow++;
                if (iLastRow % 100000 == 0)
                    GC.Collect();
                if (iLastRow.Equals(rowLimit - 2))
                {
                    sheetCount++;
                    currentWorksheet.SetColumnWidth(columnMaxLength);
                    range = currentWorksheet.AddFilter(cells, putTotalsOnTop, iLastRow, count);
                    currentWorksheet.AddTotalOnDollarColumn(cells, dollarColumns, iLastRow, putTotalsOnTop, ExcelGenerator.DollarFormat);
                    currentWorksheet = workbook.Worksheets[workbook.Worksheets.Add()];
                    currentWorksheet.Name = sheetName + '_' + sheetCount.ToString();
                    cells = currentWorksheet.Cells;
                    iLastRow = putTotalsOnTop ? 2 : 0;
                    count = 0;
                    foreach (var item in headerList)
                    {
                        cells[iLastRow, count].PutValue(item.Key.ToString().Trim());
                        count++;
                    }
                    iLastRow++;
                }
            }
            currentWorksheet.SetColumnWidth(columnMaxLength);
            range = currentWorksheet.AddFilter(cells, putTotalsOnTop, iLastRow, count);
            iLastRow++;
            currentWorksheet.AddTotalOnDollarColumn(cells, dollarColumns, iLastRow, putTotalsOnTop, ExcelGenerator.DollarFormat);
        }

        private Dictionary<string, spPropertyDataTypePair> getHeaderList(List<string> entityPropertiesList, string entityName)
        {
            Dictionary<string, spPropertyDataTypePair> dictionary = new Dictionary<string, spPropertyDataTypePair>();
            List<spPropertyDataTypePair> spResultPropertiesList = new List<spPropertyDataTypePair>();
            PropertyInfo[] spResultPropertiesInfoList = null;
            switch (entityName)
            {
                case "AuditMappingFiscalCalendarEntity":
                    ams_fiscalcalendar_Result spResultFiscalCalendar = new ams_fiscalcalendar_Result();
                    spResultPropertiesInfoList = spResultFiscalCalendar.GetType().GetProperties();
                    break;
                case "AuditMappingSAPParisFilterEntity":
                    SAP_ZTPARIS_ACC_FILT_Result spResult = new SAP_ZTPARIS_ACC_FILT_Result();
                    spResultPropertiesInfoList = spResult.GetType().GetProperties();
                    break;
                case "AuditMappingExcludedCompanyEntity":
                    SAP_EXCLUDED_COMPANY_CODES_Result spResultSapParisFilter = new SAP_EXCLUDED_COMPANY_CODES_Result();
                    spResultPropertiesInfoList = spResultSapParisFilter.GetType().GetProperties();
                    break;
                case "AuditMappingExcludedChargeEntity":
                    FIS_EXCLUDED_CHARGE_ENTITY_Result spResultExcludedCharge = new FIS_EXCLUDED_CHARGE_ENTITY_Result();
                    spResultPropertiesInfoList = spResultExcludedCharge.GetType().GetProperties();
                    break;
                case "AuditMappingSectionR2mEntity":
                    DS_SECTION_R2M_CD_Result spResultSectionR2m = new DS_SECTION_R2M_CD_Result();
                    spResultPropertiesInfoList = spResultSectionR2m.GetType().GetProperties();
                    break;
                case "AuditMappingSectionItemsEntity":
                    DS_SECTION_ITEMS_Result spResultSectionItems = new DS_SECTION_ITEMS_Result();
                    spResultPropertiesInfoList = spResultSectionItems.GetType().GetProperties();
                    break;
                case "AuditMappingFiscalToParisR2mEntity":
                    FIS_TO_PARIS_R2M_MAPPING_Result spResultFiscalToParisR2m = new FIS_TO_PARIS_R2M_MAPPING_Result();
                    spResultPropertiesInfoList = spResultFiscalToParisR2m.GetType().GetProperties();
                    break;
                case "AuditMappingGlHistoryEntity":
                    tc_gl_hist_Result spResultGlHistory = new tc_gl_hist_Result();
                    spResultPropertiesInfoList = spResultGlHistory.GetType().GetProperties();
                    break;
                case "AuditMappingParisDayIdToFiscalEntity":
                    PARIS_DAY_ID_TO_FIS_YEARMONTH_Result spResultParisDayIdToFiscal = new PARIS_DAY_ID_TO_FIS_YEARMONTH_Result();
                    spResultPropertiesInfoList = spResultParisDayIdToFiscal.GetType().GetProperties();
                    break;
                case "AuditMappingSectionStmtItemsEntity":
                    DS_SECTION_STMT_ITEMS_Result spResultSectionStmtItems = new DS_SECTION_STMT_ITEMS_Result();
                    spResultPropertiesInfoList = spResultSectionStmtItems.GetType().GetProperties();
                    break;
                case "AuditMappingR2mCodesEntity":
                    tc_r2m_Result spResultR2mCodes = new tc_r2m_Result();
                    spResultPropertiesInfoList = spResultR2mCodes.GetType().GetProperties();
                    break;
                case "AuditMappingR2mGroupsEntity":
                    tp_r2m_group_item_Result spResultR2mGroups = new tp_r2m_group_item_Result();
                    spResultPropertiesInfoList = spResultR2mGroups.GetType().GetProperties();
                    break;
                case "AuditMappingSectionR2mCharmEntity":
                    DS_SECTION_R2M_CD_CHARM_Result spResultSectionR2mCharm = new DS_SECTION_R2M_CD_CHARM_Result();
                    spResultPropertiesInfoList = spResultSectionR2mCharm.GetType().GetProperties();
                    break;
                case "AuditMappingGLItemHierarchyEntity":
                    tmp_tc_gl_item_hierarchy_Result spResultGLItemHierarchy = new tmp_tc_gl_item_hierarchy_Result();
                    spResultPropertiesInfoList = spResultGLItemHierarchy.GetType().GetProperties();
                    break;
                default:
                    break;
            }
            foreach (var property in spResultPropertiesInfoList)
                spResultPropertiesList.Add(new spPropertyDataTypePair { spProperty = property.Name, dataType = property.PropertyType.ToString() });
            dictionary = entityPropertiesList.Zip(spResultPropertiesList, (k, v) => new { Key = k, Value = v })
                                     .ToDictionary(x => x.Key, x => x.Value);
            return dictionary;
        }

        public AuditMappingEntity GetRecordDetail(AuditMappingEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AuditMappingEntity> ModelData = _AuditMappingAccessRightsRepo.GetSPData(new { @userid = searchContext.UserId, @app_role_id = BusinessUtilities.AuditApplicationRoleId }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public AuditMappingEntity Update(AuditMappingEntity updateEntity, ExceptionMessage message)
        {
            string pathName = ConfigurationManager.AppSettings["STGAdjustmentFolderPath"];
            List<TS_UNI_LANDER> fiscalPeriodMappingList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER>(updateEntity.MappingFileName, pathName, "FISCAL_PERIOD_MAPPING");
            List<TS_UNI_LANDER_1> sapFilterList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_1>(updateEntity.MappingFileName, pathName, "SAP_FILTER");
            List<TS_UNI_LANDER_2> excludeCompanyCodeList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_2>(updateEntity.MappingFileName, pathName, "EXCL_COMPANY_CODES");
            List<TS_UNI_LANDER_3> excludeChargeEntityList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_3>(updateEntity.MappingFileName, pathName, "EXCL_CHARGE_ENTITY");
            List<TS_UNI_LANDER_4> dsSectionItemsList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_4>(updateEntity.MappingFileName, pathName, "DS_SECTION_ITEMS");
            List<TS_UNI_LANDER_5> dsSectionR2mCodeList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_5>(updateEntity.MappingFileName, pathName, "DS_SECTION_R2M_CD");
            List<TS_UNI_LANDER_6> fiscalToParisR2mList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_6>(updateEntity.MappingFileName, pathName, "FIS_TO_PARIS_R2M");
            List<TS_UNI_LANDER_7> dsSectionStmtItemsList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_7>(updateEntity.MappingFileName, pathName, "DS_SECTION_STMT_ITEMS");
            List<TS_UNI_LANDER_8> dsSectionR2mCodeCharmList = ExcelGenerator.ReadExcelToList<TS_UNI_LANDER_8>(updateEntity.MappingFileName, pathName, "DS_SECTION_R2M_CD_CHARM");
            using (var db = new DataContext())
            {
                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER");
                db.TS_UNI_LANDER.AddRange(fiscalPeriodMappingList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_1");
                db.TS_UNI_LANDER_1.AddRange(sapFilterList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_2");
                db.TS_UNI_LANDER_2.AddRange(excludeCompanyCodeList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_3");
                db.TS_UNI_LANDER_3.AddRange(excludeChargeEntityList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_4");
                db.TS_UNI_LANDER_4.AddRange(dsSectionItemsList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_5");
                db.TS_UNI_LANDER_5.AddRange(dsSectionR2mCodeList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_6");
                db.TS_UNI_LANDER_6.AddRange(fiscalToParisR2mList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_7");
                db.TS_UNI_LANDER_7.AddRange(dsSectionStmtItemsList);

                db.Database.ExecuteSqlCommand("TRUNCATE TABLE DBO.TS_UNI_LANDER_8");
                db.TS_UNI_LANDER_8.AddRange(dsSectionR2mCodeCharmList);
                db.SaveChanges();
            }
            AuditMappingEntity ModelData = _AuditMappingUpdateMappingRepo.SaveUpdateDeleteSPData(new { }, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Successfully Updated: Mapping Tables";
            System.IO.File.Delete(pathName + updateEntity.MappingFileName);
            return ModelData;
        }

        private static string GetAppSettingValue(string strAppSettingName)
        {
            return ConfigurationManager.AppSettings[strAppSettingName];
        }
    }
}