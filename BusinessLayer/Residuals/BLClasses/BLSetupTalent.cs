using Aspose.Cells;
using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Participations.Interfaces;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using Infrastructure.Security;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Web;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLSetupTalent : IBLSetupTalent
    {
        private readonly ISetupTalentListRepository _SetupTalentListRepo;
        private readonly ISetupTalentDetailRepository _SetupTalentDetailRepo;
        private readonly IStatementProcessStmtProdTypeRepository _StatementProcessStmtProdTypeRepo;
        private readonly ISetupTalentDetailFieldDisplayRepository _SetupTalentDetailFieldDisplayRepo;
        private readonly ISetupTalentCompleteDateRepository _SetupTalentCompleteDateRepo;
        private readonly ISetupTalentR2MListRepository _SetupTalentR2MListRepo;
        private readonly ISetupTalentPymtOverrideListRepository _SetupTalentPymtOverrideListRepo;
        private readonly ISetupTalentDetailAutoCalcRepository _SetupTalentDetailAutoCalcRepo;
        private readonly ISetupTalentDetailGuildRepository _SetupTalentDetailGuildRepo;
        private readonly ISetupTalentDetailPayeeListRepository _SetupTalentDetailPayeeListRepo;
        private readonly ISetupTalentDetailOverrideStatusRepository _SetupTalentDetailOverrideStatusRepo;
        private readonly ISetupTalentPayeeListRepository _SetupTalentPayeeListRepo;
        private readonly ISetupTalentPayeeListUpdateRepository _SetupTalentPayeeListUpdateRepo;
        private readonly ISetupTalentDetailAUDRepository _SetupTalentDetailAUDRepo;
        private readonly ISetupTalentDetailGetWGARepository _SetupTalentDetailGetWGARepo;
        private readonly ISetupTalentDetailUpdateWGARepository _SetupTalentDetailUpdateWGARepo;
        private readonly ISetupTalentDetailSSNDetailRepository _SetupTalentDetailSSNDetailRepo;
        private readonly ISetupTalentR2MDetailListRepository _SetupTalentR2MDetailListRepo;
        private readonly ISetupTalentR2MAUDRepository _SetupTalentR2MAUDRepo;
        private readonly ISetupTalentPymtOverrideDetailListRepository _SetupTalentPymtOverrideDetailListRepo;
        private readonly ISetupTalentPymtOverrideAUDRepository _SetupTalentPymtOverrideAUDRepo;
        private readonly ISetupTalentPymtOverrideLevelDetailListRepository _SetupTalentPymtOverrideLevelDetailListRepo;
        private readonly ISetupTalentPymtOverrideLevelAUDRepository _SetupTalentPymtOverrideLevelAUDRepo;
        private readonly ISetupTalentPymtOverrideZoneDetailListRepository _SetupTalentPymtOverrideZoneDetailListRepo;
        private readonly ISetupTalentPymtOverrideZoneAUDRepository _SetupTalentPymtOverrideZoneAUDRepo;
        private readonly ISetupTalentAdvanceListRepository _SetupTalentAdvanceListRepo;
        private readonly ISetupTalentAdvanceEarnedDetailsListRepository _SetupTalentAdvanceEarnedDetailsListRepo;
        private readonly ISetupTalentAdvanceDetailsListRepository _SetupTalentAdvanceDetailsListRepo;
        private readonly ISetupTalentAdvanceExcelExportListRepository _SetupTalentAdvanceExcelExportListRepo;
        private readonly ISetupTalentAdvanceEarnedExcelExportListRepository _SetupTalentAdvanceEarnedExcelExportListRepo;
        private readonly ISetupTalentAdvanceUserRoleListRepository _SetupTalentAdvanceUserRoleListRepo;
        private readonly ISetupTalentAdvanceAUDRepository _SetupTalentAdvanceAUDRepo;

        public BLSetupTalent
            (ISetupTalentListRepository SetupTalentListRepo, ISetupTalentDetailRepository SetupTalentDetailRepo, IStatementProcessStmtProdTypeRepository StatementProcessStmtProdTypeRepo,
            ISetupTalentDetailFieldDisplayRepository SetupTalentDetailFieldDisplayRepo, ISetupTalentCompleteDateRepository SetupTalentCompleteDateRepo,
            ISetupTalentR2MListRepository SetupTalentR2MListRepo, ISetupTalentPymtOverrideListRepository SetupTalentPymtOverrideListRepo, ISetupTalentDetailAutoCalcRepository SetupTalentDetailAutoCalcRepo, ISetupTalentDetailGuildRepository SetupTalentDetailGuildRepo,
            ISetupTalentDetailPayeeListRepository SetupTalentDetailPayeeListRepo, ISetupTalentDetailOverrideStatusRepository SetupTalentDetailOverrideStatusRepo,
            ISetupTalentPayeeListRepository SetupTalentPayeeListRepo, ISetupTalentPayeeListUpdateRepository SetupTalentPayeeListUpdateRepo, ISetupTalentDetailAUDRepository SetupTalentDetailAUDRepo,
            ISetupTalentDetailGetWGARepository SetupTalentDetailGetWGARepo, ISetupTalentDetailUpdateWGARepository SetupTalentDetailUpdateWGARepo, ISetupTalentDetailSSNDetailRepository SetupTalentDetailSSNDetailRepo,
            ISetupTalentR2MDetailListRepository SetupTalentR2MDetailListRepo, ISetupTalentR2MAUDRepository SetupTalentR2MAUDRepo, ISetupTalentPymtOverrideDetailListRepository SetupTalentPymtOverrideDetailListRepo, ISetupTalentPymtOverrideAUDRepository SetupTalentPymtOverrideAUDRepo,
            ISetupTalentPymtOverrideLevelDetailListRepository SetupTalentPymtOverrideLevelDetailListRepo, ISetupTalentPymtOverrideLevelAUDRepository SetupTalentPymtOverrideLevelAUDRepo,
            ISetupTalentPymtOverrideZoneDetailListRepository SetupTalentPymtOverrideZoneDetailListRepo, ISetupTalentPymtOverrideZoneAUDRepository SetupTalentPymtOverrideZoneAUDRepo,
            ISetupTalentAdvanceListRepository SetupTalentAdvanceListRepo, ISetupTalentAdvanceEarnedDetailsListRepository SetupTalentAdvanceEarnedDetailsListRepo, ISetupTalentAdvanceDetailsListRepository SetupTalentAdvanceDetailsListRepo,
            ISetupTalentAdvanceExcelExportListRepository SetupTalentAdvanceExcelExportListRepo, ISetupTalentAdvanceEarnedExcelExportListRepository SetupTalentAdvanceEarnedExcelExportListRepo,
            ISetupTalentAdvanceUserRoleListRepository SetupTalentAdvanceUserRoleListRepo, ISetupTalentAdvanceAUDRepository SetupTalentAdvanceAUDRepo)
        {
            _SetupTalentListRepo = SetupTalentListRepo;
            _SetupTalentDetailRepo = SetupTalentDetailRepo;
            _StatementProcessStmtProdTypeRepo = StatementProcessStmtProdTypeRepo;
            _SetupTalentDetailFieldDisplayRepo = SetupTalentDetailFieldDisplayRepo;
            _SetupTalentCompleteDateRepo = SetupTalentCompleteDateRepo;
            _SetupTalentR2MListRepo = SetupTalentR2MListRepo;
            _SetupTalentPymtOverrideListRepo = SetupTalentPymtOverrideListRepo;
            _SetupTalentDetailAutoCalcRepo = SetupTalentDetailAutoCalcRepo;
            _SetupTalentDetailGuildRepo = SetupTalentDetailGuildRepo;
            _SetupTalentDetailPayeeListRepo = SetupTalentDetailPayeeListRepo;
            _SetupTalentDetailOverrideStatusRepo = SetupTalentDetailOverrideStatusRepo;
            _SetupTalentPayeeListRepo = SetupTalentPayeeListRepo;
            _SetupTalentPayeeListUpdateRepo = SetupTalentPayeeListUpdateRepo;
            _SetupTalentDetailAUDRepo = SetupTalentDetailAUDRepo;
            _SetupTalentDetailGetWGARepo = SetupTalentDetailGetWGARepo;
            _SetupTalentDetailUpdateWGARepo = SetupTalentDetailUpdateWGARepo;
            _SetupTalentDetailSSNDetailRepo = SetupTalentDetailSSNDetailRepo;
            _SetupTalentR2MDetailListRepo = SetupTalentR2MDetailListRepo;
            _SetupTalentR2MAUDRepo = SetupTalentR2MAUDRepo;
            _SetupTalentPymtOverrideDetailListRepo = SetupTalentPymtOverrideDetailListRepo;
            _SetupTalentPymtOverrideAUDRepo = SetupTalentPymtOverrideAUDRepo;
            _SetupTalentPymtOverrideLevelDetailListRepo = SetupTalentPymtOverrideLevelDetailListRepo;
            _SetupTalentPymtOverrideLevelAUDRepo = SetupTalentPymtOverrideLevelAUDRepo;
            _SetupTalentPymtOverrideZoneDetailListRepo = SetupTalentPymtOverrideZoneDetailListRepo;
            _SetupTalentPymtOverrideZoneAUDRepo = SetupTalentPymtOverrideZoneAUDRepo;
            _SetupTalentAdvanceListRepo = SetupTalentAdvanceListRepo;
            _SetupTalentAdvanceEarnedDetailsListRepo = SetupTalentAdvanceEarnedDetailsListRepo;
            _SetupTalentAdvanceDetailsListRepo = SetupTalentAdvanceDetailsListRepo;
            _SetupTalentAdvanceExcelExportListRepo = SetupTalentAdvanceExcelExportListRepo;
            _SetupTalentAdvanceEarnedExcelExportListRepo = SetupTalentAdvanceEarnedExcelExportListRepo;
            _SetupTalentAdvanceUserRoleListRepo = SetupTalentAdvanceUserRoleListRepo;
            _SetupTalentAdvanceAUDRepo = SetupTalentAdvanceAUDRepo;
        }

        public List<SetupTalentGridModel> GetRecordList(SetupTalentEntity searchContext, ExceptionMessage message)
        {
            return _SetupTalentListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pcontract_version_id = searchContext.ContractVersionId, }, message).EntityList;
        }

        public SetupTalentEntity GetRecordDetail(SetupTalentEntity searchContext, ExceptionMessage message)
        {
            SetupTalentEntity ModelData = new SetupTalentEntity();
            switch (searchContext.ActionType)
            {
                case "TalentDetail":
                    MainViewModel<SetupTalentDetailEntity> SetupTalentDetailEntity = _SetupTalentDetailRepo.GetSPData(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, message);
                    ModelData.SetupTalentDetailEntity = SetupTalentDetailEntity.EntityList != null ? SetupTalentDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ProductType":
                    MainViewModel<StatementProcessStmtEntity> SetupTalentProductTypeEntity = _StatementProcessStmtProdTypeRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.SetupTalentProductTypeEntity = SetupTalentProductTypeEntity.EntityList != null ? SetupTalentProductTypeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CompleteDate":
                    MainViewModel<SetupTalentEntity> SetupTalentCompleteDateEntity = _SetupTalentCompleteDateRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pcontract_version_id = searchContext.ContractVersionId }, message);
                    ModelData = SetupTalentCompleteDateEntity.EntityList != null ? SetupTalentCompleteDateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FieldDisplay":
                    MainViewModel<SetupTalentDetailFieldDisplayEntity> SetupTalentDetailFieldDisplayEntity = _SetupTalentDetailFieldDisplayRepo.GetSPData(new { @Pproduct_type = searchContext.ProductType, @Pcontract_version_id = searchContext.ContractVersionId, @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.SetupTalentDetailFieldDisplayEntity = SetupTalentDetailFieldDisplayEntity.EntityList != null ? SetupTalentDetailFieldDisplayEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "R2MList":
                    MainViewModel<SetupTalentR2MEntity> SetupTalentR2MEntity = _SetupTalentR2MListRepo.GetSPData(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, message);
                    ModelData.SetupTalentR2MGridModel = SetupTalentR2MEntity.EntityList;
                    break;
                case "PymtOverrideList":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideGridModel = _SetupTalentPymtOverrideListRepo.GetSPData(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, message);
                    ModelData.SetupTalentPymtOverrideGridModel = SetupTalentPymtOverrideGridModel.EntityList;
                    break;
                case "TalentDetailAutoCalc":
                    MainViewModel<SetupTalentDetailEntity> SetupTalentDetailAutoCalcEntity = _SetupTalentDetailAutoCalcRepo.GetSPData(new
                    {
                        @Pproduct_id = searchContext.ProductId,
                        @Pguild_stk_role_id = searchContext.GuildStakeholderRoleId,
                        @Pcontract_version_id = searchContext.ContractVersionId,
                        @Ptalent_mfm_id = searchContext.TalentMadeForMarketId,
                        @Ptalent_stk_role_id = searchContext.TalentStakeholderRoleId,
                        @Pcontract_dt = searchContext.ContractDate,
                        @Poverride_contract_version_id = searchContext.OverrideContractVersionId,
                        @Pinit_comp_amt = searchContext.InitCompAmount,
                        @Ptalent_role_id = searchContext.JobCategoryCode,
                        @Pdays_worked = searchContext.DaysWorked,
                        @pcall_mode = BusinessUtilities.TalentDetailCallMode,
                        @Pwga_team_flag = searchContext.WgaTeamFlag,
                        @Psuppl_pension_ceiling_override = searchContext.SuppPenCeilingAmount,
                        @Pother_pension_ceiling_override = searchContext.OtherPenCeilingAmount,
                        @Phbsvod_min_amt = searchContext.HBSVODMinAmount
                    }, message);
                    ModelData.SetupTalentDetailAutoCalcEntity = SetupTalentDetailAutoCalcEntity.EntityList != null ? SetupTalentDetailAutoCalcEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentDetailGuild":
                    MainViewModel<SetupTalentGridModel> SetupTalentDetailGuildEntity = _SetupTalentDetailGuildRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId }, message);
                    ModelData.SetupTalentDetailGuildEntity = SetupTalentDetailGuildEntity.EntityList != null ? SetupTalentDetailGuildEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentDetailPayeeList":
                    MainViewModel<SetupTalentAdditionalDetailEntity> SetupTalentDetailPayeeListEntity = _SetupTalentDetailPayeeListRepo.GetSPData(new { @pstk_role_id = searchContext.TalentStakeholderRoleId, @Pproduct_id = searchContext.ProductId, @Paction_cd = searchContext.Mode == "View" ? 'v' : (searchContext.Mode == "Add" ? BusinessUtilities.Add : (searchContext.Mode == "Edit" ? BusinessUtilities.Edit : BusinessUtilities.Delete)) }, message);
                    ModelData.SetupTalentDetailPayeeListEntity = SetupTalentDetailPayeeListEntity.EntityList;
                    break;
                case "TalentDetailOverrideStatus":
                    MainViewModel<SetupTalentAdditionalDetailEntity> SetupTalentDetailOverrideStatusEntity = _SetupTalentDetailOverrideStatusRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId }, message);
                    ModelData.SetupTalentDetailOverrideStatusEntity = SetupTalentDetailOverrideStatusEntity.EntityList != null ? SetupTalentDetailOverrideStatusEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GetTalentPayeeList":
                    MainViewModel<SetupTalentPayeeListEntity> SetupTalentPayeeListEntity = _SetupTalentPayeeListRepo.GetSPData(new { @talent_mfm_id = searchContext.TalentMadeForMarketId, @page_num = searchContext.PageNumber, }, message);
                    ModelData.SetupTalentPayeeListEntity = SetupTalentPayeeListEntity.EntityList;
                    break;
                case "SSNDetail":
                    MainViewModel<SetupTalentDetailSSNDetailEntity> SetupTalentDetailSSNDetailEntity = _SetupTalentDetailSSNDetailRepo.GetSPData(new { @Ptaxid = searchContext.TaxId }, message);
                    ModelData.SetupTalentDetailSSNDetailEntity = SetupTalentDetailSSNDetailEntity.EntityList != null ? SetupTalentDetailSSNDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "WGACount":
                    var GetWGA = _SetupTalentDetailGetWGARepo.GetSPDataSet(new { @Pproduct_id = searchContext.ProductId }, false, message);
                    var UpdateWGA = _SetupTalentDetailUpdateWGARepo.GetSPData(new { @PProduct_id = searchContext.ProductId }, true, message);
                    break;
                case "TalentR2MDetailList":
                    MainViewModel<SetupTalentR2MEntity> SetupTalentR2MDetailListEntity = _SetupTalentR2MDetailListRepo.GetSPData(new { @talent_mfm_id = searchContext.TalentMadeForMarketId, @page_num = searchContext.PageNumber, }, message);
                    ModelData.SetupTalentR2MDetailListEntity = SetupTalentR2MDetailListEntity.EntityList;
                    break;
                case "TalentPymtOverrideDetailList":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideDetailListEntity = _SetupTalentPymtOverrideDetailListRepo.GetSPData(new
                    {
                        @talent_mfm_id = searchContext.TalentMadeForMarketId,
                        @r2m_group_cd = searchContext.R2MGroupCode,
                        @prule_type_cd = searchContext.RuleTypeCode,
                        @page_num = searchContext.PageNumber,
                    }, message);
                    ModelData.SetupTalentPymtOverrideDetailListEntity = SetupTalentPymtOverrideDetailListEntity.EntityList;
                    break;
                case "TalentPymtOverrideLevelDetailList":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideLevelDetailListEntity = _SetupTalentPymtOverrideLevelDetailListRepo.GetSPData(new
                    {
                        @talent_mfm_id = searchContext.TalentMadeForMarketId,
                        @r2m_group_cd = searchContext.R2MGroupCode,
                        @prule_type_cd = searchContext.RuleTypeCode,
                        @page_num = searchContext.PageNumber,
                    }, message);
                    ModelData.SetupTalentPymtOverrideDetailListEntity = SetupTalentPymtOverrideLevelDetailListEntity.EntityList;
                    break;
                case "TalentPymtOverrideZoneDetailList":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideZoneDetailListEntity = _SetupTalentPymtOverrideZoneDetailListRepo.GetSPData(new
                    {
                        @talent_mfm_id = searchContext.TalentMadeForMarketId,
                        @r2m_group_cd = searchContext.R2MGroupCode,
                        @prule_type_cd = searchContext.RuleTypeCode,
                        @page_num = searchContext.PageNumber,
                    }, message);
                    ModelData.SetupTalentPymtOverrideDetailListEntity = SetupTalentPymtOverrideZoneDetailListEntity.EntityList;
                    break;
                case "GetAdvanceList":
                    List<SetupTalentAdvanceEntity> SetupTalentAdvanceListEntity = _SetupTalentAdvanceListRepo.GetSPData(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, message).EntityList;
                    foreach (SetupTalentAdvanceEntity item in SetupTalentAdvanceListEntity)
                    {
                        if (searchContext.Mode == "GetAdvanceDetailsList")
                            item.SubGridData = _SetupTalentAdvanceDetailsListRepo.GetSPData(new { @Padvance_id = item.AdvanceId }, message).EntityList;
                        if (searchContext.Mode == "GetAdvanceEarnedDetailsList")
                            item.SubGridData = _SetupTalentAdvanceEarnedDetailsListRepo.GetSPData(new { @Padvance_id = item.AdvanceId }, message).EntityList;
                    }
                    ModelData.SetupTalentAdvanceListEntity = SetupTalentAdvanceListEntity;
                    break;
                case "GetAdvanceExcelExportList":
                    Aspose.Cells.License license = new Aspose.Cells.License();
                    license.SetLicense(ConfigurationManager.AppSettings["LicenseCells"]);

                    var dsData = _SetupTalentAdvanceExcelExportListRepo.GetSPDataSet(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, false, message);
                    DataTable dt = dsData.Entity.Tables[0];

                    Workbook workbook = new Workbook();
                    Worksheet worksheet = workbook.Worksheets[0];
                    worksheet.Cells.ImportDataTable(dt, true, 0, 0, dt.Rows.Count, dt.Columns.Count, true, "mm/dd/yyyy");
                    worksheet.AutoFitColumns();
                    worksheet.AutoFitRows();
                    var filterRows = (from r in dt.AsEnumerable()
                                      select r.Field<int>("advance_id")).Distinct();
                    DataTable dtAdvance = new DataTable();
                    dtAdvance.Columns.Add("advance_id", typeof(int));
                    if (filterRows.Any())
                    {
                        foreach (var r in filterRows)
                            dtAdvance.Rows.Add(r);
                    }
                    List<string> worksheetCellRanges = new List<string>();
                    for (int i = 0; i < dtAdvance.Rows.Count; i++)
                    {
                        int advance_id = Convert.ToInt32(dtAdvance.Rows[i]["advance_id"]);
                        int firstCellIndex = 0;
                        int lastCellIndex = 0;
                        for (int row = 0; row < dt.Rows.Count; row++)
                        {
                            if (Convert.ToInt32(dt.Rows[row]["advance_id"]) == advance_id)
                            {
                                if (firstCellIndex == 0)
                                {
                                    firstCellIndex = row + 1;
                                    lastCellIndex = row + 1;
                                }
                                else
                                    lastCellIndex = row + 1;
                            }
                        }
                        firstCellIndex = firstCellIndex + 1;
                        lastCellIndex = lastCellIndex + 1;
                        string rangeValue0 = @"A" + firstCellIndex.ToString() + ":" + "A" + lastCellIndex.ToString();
                        string rangeValue1 = @"B" + firstCellIndex.ToString() + ":" + "B" + lastCellIndex.ToString();
                        string rangeValue2 = @"C" + firstCellIndex.ToString() + ":" + "C" + lastCellIndex.ToString();
                        string rangeValue3 = @"D" + firstCellIndex.ToString() + ":" + "D" + lastCellIndex.ToString();
                        string rangeValue4 = @"E" + firstCellIndex.ToString() + ":" + "E" + lastCellIndex.ToString();
                        string rangeValue5 = @"F" + firstCellIndex.ToString() + ":" + "F" + lastCellIndex.ToString();
                        string rangeValue6 = @"G" + firstCellIndex.ToString() + ":" + "G" + lastCellIndex.ToString();
                        string rangeValue7 = @"H" + firstCellIndex.ToString() + ":" + "H" + lastCellIndex.ToString();
                        string rangeValue8 = @"I" + firstCellIndex.ToString() + ":" + "I" + lastCellIndex.ToString();
                        string rangeValue9 = @"J" + firstCellIndex.ToString() + ":" + "J" + lastCellIndex.ToString();
                        worksheetCellRanges.Add(rangeValue0);
                        worksheetCellRanges.Add(rangeValue1);
                        worksheetCellRanges.Add(rangeValue2);
                        worksheetCellRanges.Add(rangeValue3);
                        worksheetCellRanges.Add(rangeValue4);
                        worksheetCellRanges.Add(rangeValue5);
                        worksheetCellRanges.Add(rangeValue6);
                        worksheetCellRanges.Add(rangeValue7);
                        worksheetCellRanges.Add(rangeValue8);
                        worksheetCellRanges.Add(rangeValue9);
                    }
                    foreach (string cellRangeAdvanceAmount in worksheetCellRanges)
                    {
                        Aspose.Cells.Range range = worksheet.Cells.CreateRange(cellRangeAdvanceAmount);
                        range.Merge();
                        Aspose.Cells.Cells cells = worksheet.Cells;
                        Aspose.Cells.Cell cell = cells[cellRangeAdvanceAmount.Substring(0, cellRangeAdvanceAmount.IndexOf(":"))];
                        Aspose.Cells.Style style = cell.GetStyle();
                        style.VerticalAlignment = TextAlignmentType.Top;
                        style.HorizontalAlignment = TextAlignmentType.Center;
                        cell.SetStyle(style);
                    }
                    Aspose.Cells.Style numberStyle = workbook.CreateStyle();
                    Aspose.Cells.StyleFlag flag = new StyleFlag { NumberFormat = true };
                    numberStyle.Custom = "#,##0.00_);(#,##0.00)";
                    worksheet.Cells.Columns[7].ApplyStyle(numberStyle, flag);
                    worksheet.Cells.Columns[8].ApplyStyle(numberStyle, flag);
                    worksheet.Cells.DeleteColumn(0);
                    worksheet.AutoFitColumns();
                    worksheet.AutoFitRows();
                    string talentAdvanceFileName = "TalentAdvance_" + Guid.NewGuid().ToString() + ".xlsx";
                    workbook.Save(ConfigurationManager.AppSettings["TalentAdvanceExtractFolderPath"] + talentAdvanceFileName);
                    message.PrimaryKey = talentAdvanceFileName;
                    break;
                case "GetAdvanceEarnedExcelExportList":
                    Aspose.Cells.License licenses = new Aspose.Cells.License();
                    licenses.SetLicense(ConfigurationManager.AppSettings["LicenseCells"]);

                    var dtData = _SetupTalentAdvanceEarnedExcelExportListRepo.GetSPDataSet(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, false, message);
                    DataTable ExcelExportTable = dtData.Entity.Tables[0];

                    Workbook Workbook = new Workbook();
                    Worksheet Worksheet = Workbook.Worksheets[0];

                    Worksheet.Cells.ImportDataTable(ExcelExportTable, true, 0, 0, ExcelExportTable.Rows.Count, ExcelExportTable.Columns.Count, true, "mm/dd/yyyy");
                    Worksheet.AutoFitColumns();
                    Worksheet.AutoFitRows();
                    var FilterRows = (from r in ExcelExportTable.AsEnumerable()
                                      select r.Field<int>("advance_id")).Distinct();

                    DataTable dtAdvanceEarned = new DataTable();
                    dtAdvanceEarned.Columns.Add("advance_id", typeof(int));
                    if (FilterRows.Any())
                    {
                        foreach (var r in FilterRows)
                        {
                            dtAdvanceEarned.Rows.Add(r);
                        }
                    }
                    List<string> WorksheetCellRanges = new List<string>();
                    for (int i = 0; i < dtAdvanceEarned.Rows.Count; i++)
                    {
                        int advance_id = Convert.ToInt32(dtAdvanceEarned.Rows[i]["advance_id"]);
                        int firstCellIndex = 0;
                        int lastCellIndex = 0;

                        for (int row = 0; row < ExcelExportTable.Rows.Count; row++)
                        {
                            if (Convert.ToInt32(ExcelExportTable.Rows[row]["advance_id"]) == advance_id)
                            {
                                if (firstCellIndex == 0)
                                {
                                    firstCellIndex = row + 1;
                                    lastCellIndex = row + 1;
                                }
                                else
                                    lastCellIndex = row + 1;
                            }
                        }
                        firstCellIndex = firstCellIndex + 1;
                        lastCellIndex = lastCellIndex + 1;
                        string rangeValue0 = @"A" + firstCellIndex.ToString() + ":" + "A" + lastCellIndex.ToString();
                        string rangeValue1 = @"B" + firstCellIndex.ToString() + ":" + "B" + lastCellIndex.ToString();
                        string rangeValue2 = @"C" + firstCellIndex.ToString() + ":" + "C" + lastCellIndex.ToString();
                        string rangeValue3 = @"D" + firstCellIndex.ToString() + ":" + "D" + lastCellIndex.ToString();
                        string rangeValue4 = @"E" + firstCellIndex.ToString() + ":" + "E" + lastCellIndex.ToString();
                        string rangeValue5 = @"F" + firstCellIndex.ToString() + ":" + "F" + lastCellIndex.ToString();
                        string rangeValue6 = @"G" + firstCellIndex.ToString() + ":" + "G" + lastCellIndex.ToString();
                        string rangeValue7 = @"H" + firstCellIndex.ToString() + ":" + "H" + lastCellIndex.ToString();
                        string rangeValue8 = @"I" + firstCellIndex.ToString() + ":" + "I" + lastCellIndex.ToString();
                        string rangeValue9 = @"J" + firstCellIndex.ToString() + ":" + "J" + lastCellIndex.ToString();
                        WorksheetCellRanges.Add(rangeValue0);
                        WorksheetCellRanges.Add(rangeValue1);
                        WorksheetCellRanges.Add(rangeValue2);
                        WorksheetCellRanges.Add(rangeValue3);
                        WorksheetCellRanges.Add(rangeValue4);
                        WorksheetCellRanges.Add(rangeValue5);
                        WorksheetCellRanges.Add(rangeValue6);
                        WorksheetCellRanges.Add(rangeValue7);
                        WorksheetCellRanges.Add(rangeValue8);
                        WorksheetCellRanges.Add(rangeValue9);
                    }
                    foreach (string cellRangeAdvanceAmount in WorksheetCellRanges)
                    {
                        Aspose.Cells.Range range = Worksheet.Cells.CreateRange(cellRangeAdvanceAmount);
                        range.Merge();
                        Aspose.Cells.Cells cells = Worksheet.Cells;
                        Aspose.Cells.Cell cell = cells[cellRangeAdvanceAmount.Substring(0, cellRangeAdvanceAmount.IndexOf(":"))];
                        Aspose.Cells.Style style = cell.GetStyle();
                        style.VerticalAlignment = TextAlignmentType.Top;
                        style.HorizontalAlignment = TextAlignmentType.Center;
                        cell.SetStyle(style);
                    }
                    Aspose.Cells.Style NumberStyle = Workbook.CreateStyle();
                    Aspose.Cells.StyleFlag Flag = new StyleFlag { NumberFormat = true };
                    NumberStyle.Custom = "#,##0.00_);(#,##0.00)";
                    Worksheet.Cells.Columns[7].ApplyStyle(NumberStyle, Flag);
                    Worksheet.Cells.Columns[8].ApplyStyle(NumberStyle, Flag);
                    Worksheet.Cells.Columns[19].ApplyStyle(NumberStyle, Flag);
                    Worksheet.Cells.DeleteColumn(0);
                    Worksheet.AutoFitColumns();
                    Worksheet.AutoFitRows();
                    string TalentAdvanceEarnedFileName = "TalentAdvanceEarned_" + Guid.NewGuid().ToString() + ".xlsx";
                    Workbook.Save(ConfigurationManager.AppSettings["TalentAdvanceExtractFolderPath"] + TalentAdvanceEarnedFileName);
                    message.PrimaryKey = TalentAdvanceEarnedFileName;
                    break;
                case "TalentAdvanceUserRoleList":
                    MainViewModel<SetupTalentAdvanceUserRoleEntity> SetupTalentAdvanceUserRoleEntity = _SetupTalentAdvanceUserRoleListRepo.GetSPData(new { @Papplication_id = 1002, @Psystem_userid = message.UserIdentity.UserId }, message);
                    ModelData.SetupTalentAdvanceUserRoleListEntity = SetupTalentAdvanceUserRoleEntity.EntityList;
                    break;
                case "TalentAdvanceDetailList":
                    MainViewModel<SetupTalentAdvanceDetailsEntity> SetupTalentAdvanceDetailsEntity = _SetupTalentAdvanceDetailsListRepo.GetSPData(new { @Padvance_id = searchContext.AdvanceId }, message);
                    ModelData.SetupTalentAdvanceDetailsEntity = SetupTalentAdvanceDetailsEntity.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(SetupTalentEntity addEntity, ExceptionMessage message)
        {
            switch (addEntity.ActionType)
            {
                case "TalentDetail":
                    MainViewModel<SetupTalentDetailEntity> SetupTalentDetailEntity = _SetupTalentDetailAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @PNewTalId = addEntity.NewTalentId }, message);
                    break;
                case "TalentR2M":
                    MainViewModel<SetupTalentR2MEntity> SetupTalentR2MUpdateEntity = _SetupTalentR2MAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = addEntity.TalentMadeForMarketId,
                        @pmin_rows_str = addEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    break;
                case "TalentAdvanceAUD":
                    MainViewModel<SetupTalentAdvanceEntity> SetupTalentAdvanceEntity = _SetupTalentAdvanceAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @Pnewadvance_id = addEntity.SetupTalentAdvanceEntity.NewAdvanceId }, message);
                    break;
                default:
                    break;
            }
        }

        public SetupTalentEntity Update(SetupTalentEntity updateEntity, ExceptionMessage message)
        {
            SetupTalentEntity ModelData = new SetupTalentEntity();
            switch (updateEntity.ActionType)
            {
                case "UpdatePayeeList":
                    MainViewModel<SetupTalentPayeeListEntity> SetupTalentPayeeListUpdateEntity = _SetupTalentPayeeListUpdateRepo.SaveUpdateDeleteSPData(new
                    {
                        @pcontract_version_id = updateEntity.SetupTalentPayeeListUpdateEntity.ContractVersionId,
                        @ptalent_mfm_id = updateEntity.SetupTalentPayeeListUpdateEntity.TalentMadeForMarketId,
                        @pmin_rows_str = updateEntity.SetupTalentPayeeListUpdateEntity.MinRowsString.ToDatabaseValue(),
                    }, false, message);
                    ModelData.SetupTalentPayeeListUpdateEntity = SetupTalentPayeeListUpdateEntity.EntityList != null ? SetupTalentPayeeListUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentDetail":
                    MainViewModel<SetupTalentDetailEntity> SetupTalentDetailEntity = _SetupTalentDetailAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @PNewTalId = updateEntity.NewTalentId }, message);
                    ModelData.SetupTalentDetailEntity = SetupTalentDetailEntity.EntityList != null ? SetupTalentDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentR2M":
                    MainViewModel<SetupTalentR2MEntity> SetupTalentR2MUpdateEntity = _SetupTalentR2MAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = updateEntity.TalentMadeForMarketId,
                        @pmin_rows_str = updateEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    ModelData.SetupTalentR2MUpdateEntity = SetupTalentR2MUpdateEntity.EntityList != null ? SetupTalentR2MUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentPymtOverride":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideUpdateEntity = _SetupTalentPymtOverrideAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = updateEntity.TalentMadeForMarketId,
                        @pr2m_group_cd = updateEntity.R2MGroupCode.ToDatabaseValue(),
                        @prule_type_cd = updateEntity.RuleTypeCode.ToDatabaseValue(),
                        @pmin_rows_str = updateEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    ModelData.SetupTalentPymtOverrideUpdateEntity = SetupTalentPymtOverrideUpdateEntity.EntityList != null ? SetupTalentPymtOverrideUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentPymtOverrideLevel":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideLevelUpdateEntity = _SetupTalentPymtOverrideLevelAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = updateEntity.TalentMadeForMarketId,
                        @pr2m_group_cd = updateEntity.R2MGroupCode.ToDatabaseValue(),
                        @prule_type_cd = updateEntity.RuleTypeCode.ToDatabaseValue(),
                        @pmin_rows_str = updateEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    ModelData.SetupTalentPymtOverrideUpdateEntity = SetupTalentPymtOverrideLevelUpdateEntity.EntityList != null ? SetupTalentPymtOverrideLevelUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentPymtOverrideZone":
                    MainViewModel<SetupTalentPymtOverrideEntity> SetupTalentPymtOverrideZoneUpdateEntity = _SetupTalentPymtOverrideZoneAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = updateEntity.TalentMadeForMarketId,
                        @pr2m_group_cd = updateEntity.R2MGroupCode.ToDatabaseValue(),
                        @prule_type_cd = updateEntity.RuleTypeCode.ToDatabaseValue(),
                        @pmin_rows_str = updateEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    ModelData.SetupTalentPymtOverrideUpdateEntity = SetupTalentPymtOverrideZoneUpdateEntity.EntityList != null ? SetupTalentPymtOverrideZoneUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentAdvanceAUD":
                    MainViewModel<SetupTalentAdvanceEntity> SetupTalentAdvanceEntity = _SetupTalentAdvanceAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @Pnewadvance_id = updateEntity.SetupTalentAdvanceEntity.NewAdvanceId }, message);
                    ModelData.SetupTalentAdvanceEntity = SetupTalentAdvanceEntity.EntityList != null ? SetupTalentAdvanceEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public SetupTalentEntity Delete(SetupTalentEntity deleteEntity, ExceptionMessage message)
        {
            SetupTalentEntity ModelData = new SetupTalentEntity();
            switch (deleteEntity.ActionType)
            {
                case "TalentDetail":
                    MainViewModel<SetupTalentDetailEntity> SetupTalentDetailEntity = _SetupTalentDetailAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @PNewTalId = deleteEntity.NewTalentId }, message);
                    ModelData.SetupTalentDetailEntity = SetupTalentDetailEntity.EntityList != null ? SetupTalentDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentR2M":
                    MainViewModel<SetupTalentR2MEntity> SetupTalentR2MUpdateEntity = _SetupTalentR2MAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @ptalent_mfm_id = deleteEntity.TalentMadeForMarketId,
                        @pmin_rows_str = deleteEntity.MinRowsString.ToDatabaseValue(),
                    }, message);
                    ModelData.SetupTalentR2MUpdateEntity = SetupTalentR2MUpdateEntity.EntityList != null ? SetupTalentR2MUpdateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "TalentAdvanceAUD":
                    MainViewModel<SetupTalentAdvanceEntity> SetupTalentAdvanceEntity = _SetupTalentAdvanceAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @Pnewadvance_id = deleteEntity.SetupTalentAdvanceEntity.NewAdvanceId }, message);
                    ModelData.SetupTalentAdvanceEntity = SetupTalentAdvanceEntity.EntityList != null ? SetupTalentAdvanceEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(SetupTalentEntity entity, char action)
        {
            object objparams = new object();

            switch (entity.ActionType)
            {
                case "TalentDetail":
                    objparams = new
                    {
                        @Pproduct_id = entity.ProductId,
                        @Pcontract_version_id = entity.ContractVersionId,
                        @Ptalent_mfm_id = entity.TalentMadeForMarketId,
                        @Ptalent_stk_role_id = entity.SetupTalentDetailEntity.TalentStakeholderRoleId,
                        @Pcontract_dt = entity.SetupTalentDetailEntity.ContractDate.ToDatabaseValue(),
                        @Poverride_contract_version_id = entity.SetupTalentDetailEntity.OverrideContractVersionId,
                        @Ppayee_stk_role_id = entity.SetupTalentDetailEntity.PayeeStakeholderRoleId,
                        @Ppayee_type_cd = entity.SetupTalentDetailEntity.PayeeType.ToDatabaseValue(),
                        @Plegacy_id = entity.SetupTalentDetailEntity.PayeeLegacyId.ToDatabaseValue(),
                        @Pauto_calc_ind = entity.SetupTalentDetailEntity.AutoCalculateIndicator,
                        @Ptalent_role_id = entity.SetupTalentDetailEntity.TalentRoleId,
                        @Pdays_worked = entity.SetupTalentDetailEntity.DaysWorked,
                        @Pinit_comp_amt = entity.SetupTalentDetailEntity.InitCompAmount,
                        @Ppt_base_amt = entity.SetupTalentDetailEntity.PtBaseAmount,
                        @Pappl_min_amt = entity.SetupTalentDetailEntity.ApplicationMinAmount,
                        @Padditional_fees_amt = entity.SetupTalentDetailEntity.AdditionalFeesAmount,
                        @Ptheatrical_min_amt = DBNull.Value,
                        @Ppro_rata_pct = entity.SetupTalentDetailEntity.ProRataPercentage.ToDatabaseValue(),
                        @Ppay_tax_cd = entity.SetupTalentDetailEntity.PayTaxCode.ToDatabaseValue(),
                        @Pcity_cd = entity.SetupTalentDetailEntity.CityCode.ToDatabaseValue(),
                        @Ppay_pension_ind = entity.SetupTalentDetailEntity.PayPensionIndicator ? 0 : 1,
                        @Punits_123 = entity.SetupTalentDetailEntity.Units,
                        @Ppickup_ts_units = entity.SetupTalentDetailEntity.PickupTimeSalaryUnits,
                        @Pbase_units = entity.SetupTalentDetailEntity.BaseUnits,
                        @Psupp_pen_ceiling_amt = entity.SetupTalentDetailEntity.SuppPenCeilingAmount,
                        @Pother_pen_ceiling_amt = entity.SetupTalentDetailEntity.OtherPenCeilingAmount,
                        @Pparticipant_ind = entity.SetupTalentDetailEntity.ParticipantIndicator != null ? (int?)(entity.SetupTalentDetailEntity.ParticipantIndicator == true ? 1 : 0) : null,
                        @Precoup_amt = entity.SetupTalentDetailEntity.RecoupAmount,
                        @Precouped_amt = entity.SetupTalentDetailEntity.RecoupedAmount,
                        @Psystem_appl_min_amt = entity.SetupTalentDetailEntity.SystemApplicationMinAmount,
                        @Psystem_theatrical_min_amt = DBNull.Value,
                        @Psystem_units_123 = entity.SetupTalentDetailEntity.SystemUnits,
                        @Psystem_pickup_ts_units = entity.SetupTalentDetailEntity.SystemPickupTimeSalaryUnits,
                        @Psystem_base_units = entity.SetupTalentDetailEntity.SystemBaseUnits,
                        @Pjob_category_cd = entity.SetupTalentDetailEntity.JobCategoryCode,
                        @Pnbr_of_like_talent_roles = entity.SetupTalentDetailEntity.NumberOfLikeTalentRoles,
                        @Ppickup_base_amt = entity.SetupTalentDetailEntity.BaseAmount,
                        @Pbase_amt = entity.SetupTalentDetailEntity.BaseAmount,
                        @Psystem_supp_pen_ceiling_amt = entity.SetupTalentDetailEntity.SystemSuppPenCeilingAmount,
                        @Psystem_other_pen_ceiling_amt = entity.SetupTalentDetailEntity.SystemOtherPenCeilingAmount,
                        @Psystem_pt_base_amt = entity.SetupTalentDetailEntity.SystemPtBaseAmount,
                        @Pstar_ind = entity.SetupTalentDetailEntity.StarIndicator != null ? (int?)(entity.SetupTalentDetailEntity.StarIndicator == true ? 1 : 0) : null,
                        @Ppension_bf_amt = entity.SetupTalentDetailEntity.PensionBfAmount,
                        @Pminor_withhold = entity.SetupTalentDetailEntity.MinorWithHolding,
                        @Pstreaming_min = entity.SetupTalentDetailEntity.StreamingMin,
                        @PWGATeamFlag = entity.SetupTalentDetailEntity.WgaTeamFlag.ToDatabaseValue(),
                        @Phbsvod_min_amt = entity.SetupTalentDetailEntity.HBSVODMinAmount,
                        @Psystem_hbsvod_min_amt = entity.SetupTalentDetailEntity.SystemHBSVODMinAmount,
                        @Pffre_min_amt = entity.SetupTalentDetailEntity.FFREMinAmount,
                        @Psystem_ffre_min_amt = entity.SetupTalentDetailEntity.SystemFFREMinAmount,
                        @PAction = action
                    };
                    break;
                case "TalentAdvanceAUD":
                    objparams = new
                    {
                        @Ptalent_mfm_id = entity.SetupTalentAdvanceEntity.TalentMadeForMarketId,
                        @Padvance_id = entity.SetupTalentAdvanceEntity.AdvanceId,
                        @Padvance_amt = entity.SetupTalentAdvanceEntity.AdvanceAmount,
                        @Padvance_description = entity.SetupTalentAdvanceEntity.AdvanceDescription.ToDatabaseValue(),
                        @Pmin_rows_str = entity.MinRowsString.ToDatabaseValue(),
                        @Pcallmode = action
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }
    }

    #region payee/Benefic
    public class BLSetupTalentPayeeBenefic : IBLSetupTalentPayeeBenefic
    {
        private readonly ISetupTalentPayeeBeneficListRepository _SetupTalentPayeeBeneficListRepo;
        private readonly ISetupTalentPayeeBeneficDetailRepository _SetupTalentPayeeBeneficDetailRepo;
        private readonly ISetupTalentPayeeBeneficTotalPercentageRepository _SetupTalentPayeeBeneficTotalPercentageRepo;
        private readonly ISetupTalentPayeeBeneficAUDRepository _SetupTalentPayeeBeneficAUDRepo;

        public BLSetupTalentPayeeBenefic
            (ISetupTalentPayeeBeneficListRepository SetupTalentPayeeBeneficListRepo, ISetupTalentPayeeBeneficDetailRepository SetupTalentPayeeBeneficDetailRepo,
            ISetupTalentPayeeBeneficTotalPercentageRepository SetupTalentPayeeBeneficTotalPercentageRepo, ISetupTalentPayeeBeneficAUDRepository SetupTalentPayeeBeneficAUDRepo)
        {
            _SetupTalentPayeeBeneficListRepo = SetupTalentPayeeBeneficListRepo;
            _SetupTalentPayeeBeneficDetailRepo = SetupTalentPayeeBeneficDetailRepo;
            _SetupTalentPayeeBeneficTotalPercentageRepo = SetupTalentPayeeBeneficTotalPercentageRepo;
            _SetupTalentPayeeBeneficAUDRepo = SetupTalentPayeeBeneficAUDRepo;
        }

        public List<SetupTalentPayeeBeneficGridModel> GetRecordList(SetupTalentPayeeBeneficEntity searchContext, ExceptionMessage message)
        {
            return _SetupTalentPayeeBeneficListRepo.GetSPData(new { @Ptalent_mfm_id = searchContext.TalentMadeForMarketId }, true, message).EntityList;
        }

        public SetupTalentPayeeBeneficEntity GetRecordDetail(SetupTalentPayeeBeneficEntity searchContext, ExceptionMessage message)
        {
            SetupTalentPayeeBeneficEntity ModelData = new SetupTalentPayeeBeneficEntity();
            switch (searchContext.ActionType)
            {
                case "PayeeBeneficDetail":
                    MainViewModel<SetupTalentPayeeBeneficEntity> SetupTalentPayeeBeneficDetailEntity = _SetupTalentPayeeBeneficDetailRepo.GetSPData(new { @Ppayee_id = searchContext.PayeeId }, true, message);
                    ModelData = SetupTalentPayeeBeneficDetailEntity.EntityList != null ? SetupTalentPayeeBeneficDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PayeeBeneficTotalPercentage":
                    MainViewModel<SetupTalentPayeeBeneficEntity> SetupTalentPayeeBeneficTotalPercentage = _SetupTalentPayeeBeneficTotalPercentageRepo.GetSPData(new { @PtalentMfmId = searchContext.TalentMadeForMarketId, @PGuildId = searchContext.GuildStakeholderRoleId }, true, message);
                    ModelData = SetupTalentPayeeBeneficTotalPercentage.EntityList != null ? SetupTalentPayeeBeneficTotalPercentage.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(SetupTalentPayeeBeneficEntity addEntity, ExceptionMessage message)
        {
            _SetupTalentPayeeBeneficAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public SetupTalentPayeeBeneficEntity Update(SetupTalentPayeeBeneficEntity updateEntity, ExceptionMessage message)
        {
            return _SetupTalentPayeeBeneficAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public SetupTalentPayeeBeneficEntity Delete(SetupTalentPayeeBeneficEntity deleteEntity, ExceptionMessage message)
        {
            return _SetupTalentPayeeBeneficAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetSaveUpdateParams(SetupTalentPayeeBeneficEntity entity, char action)
        {
            return new
            {
                @PpayeeId = entity.PayeeId,
                @PGuildStkRoleId = entity.GuildStakeholderRoleId,
                @PPayeeStkRoleId = entity.PayeeStakeholderRoleId,
                @PTalentMfmId = entity.TalentMadeForMarketId,
                @PEffDt = entity.PayeeEffectiveDateFormatted.ToDatabaseValue(),
                @PExpDt = entity.PayeeExpirationDateFormatted.ToDatabaseValue(),
                @PPaymentDelivery = entity.PymtDeliveryCode,
                @PPaymentMethod = entity.PymtMethodCode,
                @PPaymentPct = entity.AllocationPercentage,
                @PDescription = entity.Description.ToDatabaseValue(),
                @PLegacyId = entity.LegacyId.ToDatabaseValue(),
                @PProductId = entity.ProductId,
                @PAction = action
            };
        }
    }
    #endregion

    #region Setup Talent Report
    public class BLSetupTalentReport : IBLSetupTalentReport
    {
        private readonly ISetupTalentReportProductListRepository _SetupTalentReportProductListRepo;
        private readonly ISetupTalentReportGuildListRepository _SetupTalentReportGuildListRepo;

        public BLSetupTalentReport(ISetupTalentReportProductListRepository SetupTalentReportProductListRepo, ISetupTalentReportGuildListRepository SetupTalentReportGuildListRepo)
        {
            _SetupTalentReportProductListRepo = SetupTalentReportProductListRepo;
            _SetupTalentReportGuildListRepo = SetupTalentReportGuildListRepo;
        }

        public List<SetupTalentReportProductGridModel> GetRecordList(SetupTalentReportEntity searchContext, ExceptionMessage message)
        {
            return _SetupTalentReportProductListRepo.GetSPData(new { @product_id = searchContext.ProductId }, message).EntityList;
        }

        public SetupTalentReportEntity GetRecordDetail(SetupTalentReportEntity searchContext, ExceptionMessage message)
        {
            SetupTalentReportEntity ModelData = new SetupTalentReportEntity();
            MainViewModel<SetupTalentReportGuildGridModel> SetupTalentReportGuildGridModel = _SetupTalentReportGuildListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pmode = searchContext.Mode }, message);
            ModelData.SetupTalentReportGuildGridModel = SetupTalentReportGuildGridModel.EntityList;
            return ModelData;
        }
    }
    #endregion
}
