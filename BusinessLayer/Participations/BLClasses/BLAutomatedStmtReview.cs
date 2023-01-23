using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Text;
using System.IO;
using Aspose.Cells;
using System;
using System.Data;
using System.Reflection;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLAutomatedStmtReview : IBLAutomatedStmtReview
    {
        private readonly IAutomatedStmtReviewListRepository _automatedStmtReviewListRepository;
        private readonly IAutomatedStmtReviewDetailRepository _automatedStmtReviewDetailRepository;
        private readonly IAutomatedStmtReviewAUDRepository _automatedStmtReviewAUDRepository;


        public BLAutomatedStmtReview(IAutomatedStmtReviewListRepository automatedStmtReviewListRepository,
            IAutomatedStmtReviewDetailRepository automatedStmtReviewDetailRepository,
            IAutomatedStmtReviewAUDRepository automatedStmtReviewAUDRepository
            )
        {
            _automatedStmtReviewListRepository = automatedStmtReviewListRepository;
            _automatedStmtReviewDetailRepository = automatedStmtReviewDetailRepository;
            _automatedStmtReviewAUDRepository = automatedStmtReviewAUDRepository;
        }


        public List<AutomatedStmtReviewRulesGridModel> GetRecordList(AutomatedStmtReviewRulesEntity searchContext, ExceptionMessage message)
        {
            object objparams = new object();
            MainViewModel<AutomatedStmtReviewRulesGridModel> ModelData = _automatedStmtReviewListRepository.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public AutomatedStmtReviewRulesEntity GetRecordDetail(AutomatedStmtReviewRulesEntity searchContext, ExceptionMessage message)
        {
            AutomatedStmtReviewRulesEntity mainEntity = new AutomatedStmtReviewRulesEntity();
            List<AutomatedStmtReviewRulesEntity> rulesEntity = new List<AutomatedStmtReviewRulesEntity>();

            rulesEntity = _automatedStmtReviewDetailRepository.GetSPData(new { @Prule_id = searchContext.RuleId }, message).EntityList;

            mainEntity = rulesEntity.Where(i => i.ParentRuleId == null).FirstOrDefault();

            mainEntity.childRulesList = rulesEntity.Where(i => i.ParentRuleId != null)
                .Select(c =>
                       new AutomatedStmtReviewRulesChildEntity
                       {
                           RuleId = c.RuleId,
                           ParentRuleId = c.ParentRuleId,
                           RuleNumber = c.RuleNumber,
                           RuleDescription = c.RuleDescription,
                           RuleIncludedInd = c.RuleIncludedInd,
                           RuleValue = c.RuleValue,
                           RuleValueRequiredInd = c.RuleValueRequiredInd,
                           RuleValueTypeCd = c.RuleValueTypeCd,
                           RuleValueTypeDesc = c.RuleValueTypeDesc
                       }
                ).ToList();


            return mainEntity;
        }

        public AutomatedStmtReviewRulesEntity Update(AutomatedStmtReviewRulesEntity entity, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewRulesEntity> asrrule = _automatedStmtReviewAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Prule_id = entity.RuleId,
                @Pparent_rule_id = entity.ParentRuleId,
                @Prule_number = entity.RuleNumber,
                @Prule_desc = entity.RuleDescription,
                @Prule_included_ind = entity.RuleIncludedInd,
                @Prule_value = entity.RuleValue,
                @Prule_value_required_ind = entity.RuleValueRequiredInd,
                @Prule_value_type_cd = entity.RuleValueTypeCd,
                @PAction = "e"
            }
            , true, message);


            foreach (AutomatedStmtReviewRulesChildEntity childEntity in entity.childRulesList)
            {
                MainViewModel<AutomatedStmtReviewRulesEntity> childRule = _automatedStmtReviewAUDRepository.SaveUpdateDeleteSPData(
                new
                {
                    @Prule_id = childEntity.RuleId,
                    @Pparent_rule_id = childEntity.ParentRuleId,
                    @Prule_number = childEntity.RuleNumber,
                    @Prule_desc = childEntity.RuleDescription,
                    @Prule_included_ind = childEntity.RuleIncludedInd,
                    @Prule_value = childEntity.RuleValue,
                    @Prule_value_required_ind = childEntity.RuleValueRequiredInd,
                    @Prule_value_type_cd = childEntity.RuleValueTypeCd,
                    @PAction = "e"
                }
                , true, message);
            }

            return entity;
        }
    }

    public class BLAutomatedStmtReviewException : IBLAutomatedStmtReviewException
    {
        private readonly IAutomatedStmtReviewExceptionListRepository _automatedStmtReviewExceptionListRepository;
        private readonly IAutomatedStmtReviewExceptionDetailRepository _automatedStmtReviewExceptionDetailRepository;
        private readonly IAutomatedStmtReviewExceptionAUDRepository _automatedStmtReviewExceptionAUDRepository;
        private readonly IAutomatedStmtReviewHistoricalExceptionRepository _automatedStmtReviewHistoricalExceptionRepository;
        public BLAutomatedStmtReviewException(IAutomatedStmtReviewExceptionListRepository automatedStmtReviewExceptionListRepository
            , IAutomatedStmtReviewExceptionDetailRepository automatedStmtReviewExceptionDetailRepository
            , IAutomatedStmtReviewExceptionAUDRepository automatedStmtReviewExceptionAUDRepository
            , IAutomatedStmtReviewHistoricalExceptionRepository automatedStmtReviewHistoricalExceptionRepository)
        {
            _automatedStmtReviewExceptionListRepository = automatedStmtReviewExceptionListRepository;
            _automatedStmtReviewExceptionDetailRepository = automatedStmtReviewExceptionDetailRepository;
            _automatedStmtReviewExceptionAUDRepository = automatedStmtReviewExceptionAUDRepository;
            _automatedStmtReviewHistoricalExceptionRepository = automatedStmtReviewHistoricalExceptionRepository;
        }

        public List<AutomatedStmtReviewExceptionGridModel> GetRecordList(AutomatedStmtReviewExceptionEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewExceptionGridModel> ModelData = _automatedStmtReviewExceptionListRepository.GetSPData(
                new
                {
                    @Pgroup_id = searchContext.GroupId,
                    @Pparticipant_id = searchContext.ParticipantId,
                    @Pparticipant_stk_role_id = searchContext.StakeHolderRoleId,
                    @Prule_id = searchContext.RuleId
                }
                , true, message);

            return ModelData.EntityList;
        }

        public AutomatedStmtReviewExceptionEntity GetRecordDetail(AutomatedStmtReviewExceptionEntity searchContext, ExceptionMessage message)
        {
            List<AutomatedStmtReviewExceptionEntity> entity = _automatedStmtReviewExceptionDetailRepository.GetSPData(
                new
                {
                    @Prule_exception_id = searchContext.RuleExceptionId
                }
                , true, message).EntityList;

            return entity.FirstOrDefault();
        }

        public void Add(AutomatedStmtReviewExceptionEntity newEntity, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewExceptionEntity> asrException = _automatedStmtReviewExceptionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Pgroup_id = newEntity.GroupId,
                @Pparticipant_id = newEntity.ParticipantId,
                @Prule_id = newEntity.RuleId,
                @PAction = "a"
            }
            , true, message);

        }

        public AutomatedStmtReviewExceptionEntity Update(AutomatedStmtReviewExceptionEntity updatedEntity, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewExceptionEntity> asrException = _automatedStmtReviewExceptionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Prule_exception_id = updatedEntity.RuleExceptionId,
                @Pgroup_id = updatedEntity.GroupId,
                @Pparticipant_id = updatedEntity.ParticipantId,
                @Prule_id = updatedEntity.RuleId,
                @PAction = "e"
            }
            , true, message);

            return updatedEntity;
        }

        public void Delete(AutomatedStmtReviewExceptionEntity deleteEntity, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewExceptionEntity> asrException = _automatedStmtReviewExceptionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Prule_exception_id = deleteEntity.RuleExceptionId,
                @Pgroup_id = deleteEntity.GroupId,
                @Pparticipant_id = deleteEntity.ParticipantId,
                @Prule_id = deleteEntity.RuleId,
                @PAction = "d"
            }
            , true, message);
        }

        public List<AutomatedStmtReviewHistoricalExceptionEntity> GetHistoricalException(AutomatedStmtReviewHistoricalExceptionEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewHistoricalExceptionEntity> ModelData = _automatedStmtReviewHistoricalExceptionRepository.GetSPData(
               new
               {
                   @Pgroup_id = searchContext.GroupId,
                   @Pparticipant_id = searchContext.ParticipantId,
                   @Pparticipant_stk_role_id = searchContext.StakeHolderRoleId,
                   @Prule_id = searchContext.RuleId
               }
               , true, message);

            Workbook workbook = new Workbook();
            workbook.Settings.MemorySetting = MemorySetting.MemoryPreference;
            workbook.RemoveDefaultWorksheet();

            Aspose.Cells.License license = new Aspose.Cells.License();
            ExcelGenerator.SetAsposeLicense(license, ConfigurationManager.AppSettings["LicenseCells"]);

            DataTable dtHistoricalASRException = ConvertListToDataTable<AutomatedStmtReviewHistoricalExceptionEntity>(ModelData.EntityList);

            Workbook wb = new Workbook();
            CreateExcel(dtHistoricalASRException, wb, 0, ConfigurationManager.AppSettings["PARISDownloads"], "asr_exception_historical_data.xlsx", "Historical_ASR_Exceptions");

            wb = null;
            return ModelData.EntityList;
        }

        private DataTable ConvertListToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);

            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);

            foreach (PropertyInfo prop in Props)
            {
                dataTable.Columns.Add(prop.Name);
            }

            foreach (T item in items)
            {
                var values = new object[Props.Length];

                for (int i = 0; i < Props.Length; i++)
                {
                    values[i] = Props[i].GetValue(item, null);
                }

                dataTable.Rows.Add(values);
            }

            dataTable.Columns.Remove("RuleExceptionId");
            dataTable.Columns.Remove("GroupId");
            dataTable.Columns.Remove("ParticipantId");
            dataTable.Columns.Remove("RuleId");
            dataTable.Columns.Remove("StakeHolderId");
            dataTable.Columns.Remove("StakeHolderRoleId");

            dataTable.Columns.Remove("Flag");
            dataTable.Columns.Remove("PreserveSearchContext");
            dataTable.Columns.Remove("MyIndex");
            dataTable.Columns.Remove("MainGridIndex");
            dataTable.Columns.Remove("PrimaryKey");

            dataTable.Columns["ContractGroup"].ColumnName = "Contract Group";
            dataTable.Columns["ContractGroupDesc"].ColumnName = "Contract Group Description";
            dataTable.Columns["ParticipantName"].ColumnName = "Participant";
            dataTable.Columns["RuleNumber"].ColumnName = "Rule";
            dataTable.Columns["RuleDescription"].ColumnName = "Rule Description";

            dataTable.Columns["Createdby"].ColumnName = "Added By";
            dataTable.Columns["CreatedDate"].ColumnName = "Date Exception Added";
            dataTable.Columns["RevisedBy"].ColumnName = "Removed By";
            dataTable.Columns["RevisedDate"].ColumnName = "Date Exception Removed";


            return dataTable;
        }

        private void CreateExcel(DataTable dt, Workbook wb, int worksheetNumber, string fileLocation, string fileName, string sheetName)
        {
            Workbook workbook = new Workbook();
            workbook.Settings.MemorySetting = MemorySetting.MemoryPreference;
            workbook.RemoveDefaultWorksheet();

            Aspose.Cells.License license = new Aspose.Cells.License();
            ExcelGenerator.SetAsposeLicense(license, ConfigurationManager.AppSettings["LicenseCells"]);

            Aspose.Cells.SaveOptions SaveOptions = new Aspose.Cells.XlsSaveOptions(Aspose.Cells.SaveFormat.Xlsx);
            SaveOptions.CachedFileFolder = fileLocation;

            int ExcelRowLimit = 1048570;

            string destLocation = Path.Combine(fileLocation, fileName);

            if (dt.Rows.Count > 0)
            {
                int dtRowCount = dt.Rows.Count;

                if (dtRowCount > ExcelRowLimit)
                {
                    int startIndex = 0;
                    int endIndex = ExcelRowLimit;

                    DataTable dtClone = dt.Clone();

                    for (int j = startIndex; j <= endIndex; j++)
                    {
                        dtClone.ImportRow(dt.Rows[0]);
                        dt.Rows.Remove(dt.Rows[0]);
                    }

                    dt.AcceptChanges();

                    if (dtClone.Rows.Count > 0)
                    {
                        Worksheet worksheet = null;

                        try
                        {
                            worksheet = wb.Worksheets[worksheetNumber];
                            worksheet.Name = sheetName + "_" + worksheetNumber.ToString();
                        }
                        catch (Exception ex)
                        {
                            worksheetNumber = wb.Worksheets.Add();
                            worksheet = wb.Worksheets[worksheetNumber];
                            worksheet.Name = sheetName + "_" + worksheetNumber.ToString();
                        }

                        worksheet.Cells.ImportDataTable(dtClone, true, 0, 0, dtClone.Rows.Count, dtClone.Columns.Count, true, "mm/dd/yyyy");

                        worksheet.AutoFilter.Range = "A1:I1";                       

                        worksheet.AutoFitColumns();
                        worksheet.AutoFitRows();
                        worksheet.Cells.SetColumnWidthPixel(4, 200);

                        wb.Save(destLocation, SaveOptions);
                    }

                    dtClone.Clear();
                    dtClone.Dispose();

                    worksheetNumber += 1;

                    if (dt.Rows.Count > 0)
                    {
                        CreateExcel(dt, wb, worksheetNumber, fileLocation, fileName, sheetName);
                    }
                }
                else
                {
                    Worksheet worksheet = null;

                    try
                    {
                        worksheet = wb.Worksheets[worksheetNumber];
                        worksheet.Name = sheetName;
                    }
                    catch (Exception ex)
                    {
                        worksheetNumber = wb.Worksheets.Add();
                        worksheet = wb.Worksheets[worksheetNumber];

                        try
                        {
                            worksheet.Name = sheetName;
                        }
                        catch (Exception ex1)
                        {
                            worksheet.Name = sheetName + "_" + worksheetNumber.ToString();
                        }
                    }

                    worksheet.Cells.ImportDataTable(dt, true, 0, 0, dt.Rows.Count, dt.Columns.Count, true, "mm/dd/yyyy");

                    worksheet.AutoFilter.Range = "A1:I1";

                    worksheet.AutoFitColumns();
                    worksheet.AutoFitRows();
                    worksheet.Cells.SetColumnWidthPixel(4, 200);
                    
                    wb.Save(destLocation, SaveOptions);
                }
            }
        }

    }


    public class BLAutomatedStmtReviewContractGroupExclusion : IBLAutomatedStmtReviewContractGroupExclusion
    {
        private readonly IAutomatedStmtReviewContractGroupExclusionListRepository _automatedStmtReviewContractGroupExclusionListRepository;
        private readonly IAutomatedStmtReviewContractGroupExclusionDetailRepository _automatedStmtReviewContractGroupExclusionDetailRepository;
        private readonly IAutomatedStmtReviewContractGroupExclusionAUDRepository _automatedStmtReviewContractGroupExclusionAUDRepository;

        public BLAutomatedStmtReviewContractGroupExclusion(IAutomatedStmtReviewContractGroupExclusionListRepository automatedStmtReviewContractGroupExclusionListRepository
            , IAutomatedStmtReviewContractGroupExclusionDetailRepository automatedStmtReviewContractGroupExclusionDetailRepository
            , IAutomatedStmtReviewContractGroupExclusionAUDRepository automatedStmtReviewContractGroupExclusionAUDRepository)
        {
            _automatedStmtReviewContractGroupExclusionListRepository = automatedStmtReviewContractGroupExclusionListRepository;
            _automatedStmtReviewContractGroupExclusionDetailRepository = automatedStmtReviewContractGroupExclusionDetailRepository;
            _automatedStmtReviewContractGroupExclusionAUDRepository = automatedStmtReviewContractGroupExclusionAUDRepository;
        }

        public List<AutomatedStmtReviewContractGroupExclusionGridModel> GetRecordList(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AutomatedStmtReviewContractGroupExclusionGridModel> ModelData = _automatedStmtReviewContractGroupExclusionListRepository.GetSPData(
                new
                {
                    @Pgroup_id = searchContext.GroupId,
                    @Pdate_from = searchContext.PeriodStartDateFormatted.ToDatabaseValue(),
                    @Pdate_to = searchContext.PeriodEndDateFormatted.ToDatabaseValue(),
                    @Pflagged_for_asr = searchContext.FlaggedForASR
                }
                , true, message);

            return ModelData.EntityList;
        }

        public AutomatedStmtReviewContractGroupExclusionEntity GetRecordDetail(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message)
        {
            AutomatedStmtReviewContractGroupExclusionEntity mainEntity = new AutomatedStmtReviewContractGroupExclusionEntity();
            List<AutomatedStmtReviewContractGroupExclusionEntity> mainEntityWithParticipant = new List<AutomatedStmtReviewContractGroupExclusionEntity>();

            mainEntityWithParticipant = _automatedStmtReviewContractGroupExclusionDetailRepository.GetSPData(
                new
                {
                    @Pexclusion_id = searchContext.ExclusionId,
                    @Pgroup_id = searchContext.GroupId
                }
                , message).EntityList;

            mainEntity = mainEntityWithParticipant.Select(a =>
            new AutomatedStmtReviewContractGroupExclusionEntity
            {
                ExclusionId = a.ExclusionId,
                GroupId = a.GroupId,
                ContractGroup = a.ContractGroup,
                ContractGroupDesc = a.ContractGroupDesc,
                PeriodStartDate = a.PeriodStartDate,
                PeriodStartDateFormatted = a.PeriodStartDateFormatted,
                PeriodEndDate = a.PeriodEndDate,
                PeriodEndDateFormatted = a.PeriodEndDateFormatted,
                Comments = a.Comments,
                Createdby = a.Createdby,
                CreatedDate = a.CreatedDate,
                RevisedBy = a.RevisedBy,
                RevisedDate = a.RevisedDate
            }).FirstOrDefault();

            mainEntity.ParticipantEntity = mainEntityWithParticipant.Select(c =>
                new AutomatedStmtReviewContractGroupExclusionParticipantEntity
                {
                    ExclusionId = c.ExclusionId,
                    ParticipantExclusionId = c.ParticipantExclusionId,
                    ParticipantId = c.ParticipantId,
                    ParticipantName = c.ParticipantName
                }
            ).ToList();

            return mainEntity;
        }

        public void Add(AutomatedStmtReviewContractGroupExclusionEntity newEntity, ExceptionMessage message)
        {
            StringBuilder participantIds = new StringBuilder();

            if (newEntity != null && newEntity.ParticipantEntity != null)
            {
                foreach (AutomatedStmtReviewContractGroupExclusionParticipantEntity participant in newEntity.ParticipantEntity)
                {
                    participantIds.Append(participant.ParticipantId);
                    participantIds.Append('|');
                }
            }

            MainViewModel<AutomatedStmtReviewContractGroupExclusionEntity> asrExclusion = _automatedStmtReviewContractGroupExclusionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Pexclusion_id = newEntity.ExclusionId,
                @Pgroup_id = newEntity.GroupId,
                @Pdate_from = newEntity.PeriodStartDateFormatted.ToDatabaseValue(),
                @Pdate_to = newEntity.PeriodEndDateFormatted.ToDatabaseValue(),
                @Pcomments = newEntity.Comments,
                @Pparticipant_ids = !string.IsNullOrWhiteSpace(participantIds.ToString()) ? participantIds.ToString().Substring(0, participantIds.ToString().Length - 1) : string.Empty,
                @PAction = "a"
            }
            , true, message);

        }

        public AutomatedStmtReviewContractGroupExclusionEntity Update(AutomatedStmtReviewContractGroupExclusionEntity updatedEntity, ExceptionMessage message)
        {
            StringBuilder participantIds = new StringBuilder();

            if (updatedEntity != null && updatedEntity.ParticipantEntity != null)
            {
                foreach (AutomatedStmtReviewContractGroupExclusionParticipantEntity participant in updatedEntity.ParticipantEntity)
                {
                    participantIds.Append(participant.ParticipantId);
                    participantIds.Append('|');
                }
            }

            MainViewModel<AutomatedStmtReviewContractGroupExclusionEntity> asrExclusion = _automatedStmtReviewContractGroupExclusionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Pexclusion_id = updatedEntity.ExclusionId,
                @Pgroup_id = updatedEntity.GroupId,
                @Pdate_from = updatedEntity.PeriodStartDateFormatted.ToDatabaseValue(),
                @Pdate_to = updatedEntity.PeriodEndDateFormatted.ToDatabaseValue(),
                @Pcomments = updatedEntity.Comments,
                @Pparticipant_ids = !string.IsNullOrWhiteSpace(participantIds.ToString()) ? participantIds.ToString().Substring(0, participantIds.ToString().Length - 1) : string.Empty,
                @PAction = "e"
            }
            , true, message);

            return updatedEntity;
        }


        public void Delete(AutomatedStmtReviewContractGroupExclusionEntity deleteEntity, ExceptionMessage message)
        {
            StringBuilder participantIds = new StringBuilder();

            if (deleteEntity != null && deleteEntity.ParticipantEntity != null)
            {
                foreach (AutomatedStmtReviewContractGroupExclusionParticipantEntity participant in deleteEntity.ParticipantEntity)
                {
                    participantIds.Append(participant.ParticipantId);
                    participantIds.Append('|');
                }
            }

            MainViewModel<AutomatedStmtReviewContractGroupExclusionEntity> asrExclusion = _automatedStmtReviewContractGroupExclusionAUDRepository.SaveUpdateDeleteSPData(
            new
            {
                @Pexclusion_id = deleteEntity.ExclusionId,
                @Pgroup_id = deleteEntity.GroupId,
                @Pdate_from = deleteEntity.PeriodStartDateFormatted.ToDatabaseValue(),
                @Pdate_to = deleteEntity.PeriodEndDateFormatted.ToDatabaseValue(),
                @Pcomments = deleteEntity.Comments,
                @Pparticipant_ids = !string.IsNullOrWhiteSpace(participantIds.ToString()) ? participantIds.ToString().Substring(0, participantIds.ToString().Length - 1) : string.Empty,
                @PAction = "d"
            }
            , true, message);

        }

    }

    public class BLAutomatedStmtReviewListQueue : IBLAutomatedStmtReviewListQueue
    {
        private readonly IAutomatedStmtReviewListQueueListRepository _automatedStmtReviewListQueueListRepository;
        public BLAutomatedStmtReviewListQueue(IAutomatedStmtReviewListQueueListRepository automatedStmtReviewListQueueListRepository)
        {
            _automatedStmtReviewListQueueListRepository = automatedStmtReviewListQueueListRepository;
        }

        public List<AutomatedStmtReviewListQueueGridModel> GetRecordList(AutomatedStmtReviewListQueueEntity searchContext, ExceptionMessage message)
        {
            string asr_mail_save_location = string.Empty;

            if (!string.IsNullOrWhiteSpace(ConfigurationManager.AppSettings["ASRMailSaveLocation"]))
            {
                asr_mail_save_location = ConfigurationManager.AppSettings["ASRMailSaveLocation"];
            }

            MainViewModel<AutomatedStmtReviewListQueueGridModel> ModelData = _automatedStmtReviewListQueueListRepository.GetSPData(
                 new
                 {
                     @Pgroup_id = searchContext.GroupId,
                     @Pstart_period_date = searchContext.PeriodStartDateFormatted.ToDatabaseValue(),
                     @Pend_period_date = searchContext.PeriodEndDateFormatted.ToDatabaseValue(),
                     @Pjob_status_cd = searchContext.ProcessStatus,
                     @Pdue_date = searchContext.DueDateFormatted.ToDatabaseValue(),
                     @Pasr_ind = searchContext.SelectedFlaggedForASRValue
                 }
                 , true, message);

            foreach (AutomatedStmtReviewListQueueGridModel data in ModelData.EntityList)
            {
                if (!string.IsNullOrWhiteSpace(data.EmailFileName))
                {
                    data.EmailFilePath = Path.Combine(asr_mail_save_location, data.EmailFileName);
                    data.EmailFileLocation = asr_mail_save_location;
                }
            }

            return ModelData.EntityList;
        }

    }
}
