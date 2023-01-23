using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLQueueUsage : IBLQueueUsage
    {
        private readonly IQueueUsageListRepository _QueueUsageListRepository;
        private readonly IQueueUsageAUDRepository _QueueUsageAUDRepository;
        private readonly IQueueUsageTriggeringRunListRepository _QueueUsageTriggeringRunListRepository;
        private readonly IQueueUsageTriggeringRunAUDRepository _QueueUsageTriggeringRunAUDRepository;
        private readonly IQueueUsageMassDetailAUDRepository _QueueUsageMassDetailAUDRepository;
        private readonly IQueueUsageTriggeringRunDetailRepository _QueueUsageTriggeringRunDetailRepository;
        private readonly IQueueUsageUploadUsageAUDRepository _QueueUsageUploadUsageAUDRepository;
        private readonly IMarketSelectionSearchRepository _MarketSelectionSearchRepo;
        private readonly IQueueUsageMassDetailRepository _QueueUsageMassDetailRepo;

        public BLQueueUsage(IQueueUsageListRepository QueueUsageListRepo, IQueueUsageAUDRepository QueueUsageAUDRepo, IQueueUsageTriggeringRunListRepository QueueUsageTriggeringRunListRepo, IQueueUsageTriggeringRunAUDRepository QueueUsageTriggeringRunAUDRepo, IQueueUsageMassDetailAUDRepository QueueUsageMassDetailAUDRepo, IQueueUsageTriggeringRunDetailRepository QueueUsageTriggeringRunDetailRepo, IQueueUsageUploadUsageAUDRepository QueueUsageUploadUsageAUDRepo, IMarketSelectionSearchRepository MarketSelectionSearchRepo, IQueueUsageMassDetailRepository QueueUsageMassDetailRepo)
        {
            _QueueUsageListRepository = QueueUsageListRepo;
            _QueueUsageAUDRepository = QueueUsageAUDRepo;
            _QueueUsageTriggeringRunListRepository = QueueUsageTriggeringRunListRepo;
            _QueueUsageTriggeringRunDetailRepository = QueueUsageTriggeringRunDetailRepo;
            _QueueUsageTriggeringRunAUDRepository = QueueUsageTriggeringRunAUDRepo;
            _QueueUsageMassDetailAUDRepository = QueueUsageMassDetailAUDRepo;
            _QueueUsageUploadUsageAUDRepository = QueueUsageUploadUsageAUDRepo;
            _MarketSelectionSearchRepo = MarketSelectionSearchRepo;
            _QueueUsageMassDetailRepo = QueueUsageMassDetailRepo;
        }

        public List<QueueUsageGridModel> GetRecordList(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            List<QueueUsageGridModel> ModelData = new List<QueueUsageGridModel>();
            ModelData = _QueueUsageListRepository.GetSPData(new
            {
                @Pguild_str = searchContext.GuildStr,
                @Prpt_group_cd = searchContext.ReportGroup,
                @Pproduct_id = searchContext.ProductId,
                @Pres_preparer_userid = searchContext.Analyst,
                @Pcontract_version_id = searchContext.ContractVersionId,
                @Pmfm_str = searchContext.MFMStr,
                @Pr2m_group_str = searchContext.R2MGroupStr,
                @Pdate_from = searchContext.DateFrom,
                @Pdate_to = searchContext.DateTo,
                @Pshow_type_cd = searchContext.ShowTypeCode,
                @Preporting_date = searchContext.ReportingDateFormatted,
                @Pcancelled = 'B',
                @PInterfaced = 'I',
                @Pcaller = 'W',
                @Phistorical_ind = searchContext.HistoricalIndicator == true ? 1 : 0,
                @Pversion_ind = searchContext.VersionIndicator == true ? 1 : 0
            }, false, message).EntityList;
            return ModelData;
        }
        public QueueUsageEntity GetRecordDetail(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            QueueUsageEntity ModelData = new QueueUsageEntity();
            switch (searchContext.CalledFrom)
            {
                case "TriggerList":
                    ModelData.QueueUsageTriggeringRunListGridModel = _QueueUsageTriggeringRunListRepository.GetSPData(new
                    {
                        @Prun_id = searchContext.RunId
                    }, false, message).EntityList;
                    break;
                case "TriggerDetail":
                    MainViewModel<QueueUsageEntity> QueueUsageEntity = _QueueUsageTriggeringRunDetailRepository.GetSPData(new { @pproduct_id = searchContext.ProductId, @pepisode_nbr = searchContext.EpisodeNumber, @pr2m_cd = searchContext.R2MCode }, false, message, true);
                    ModelData = QueueUsageEntity.EntityList != null ? QueueUsageEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "MassDetail":
                    ModelData.QueueUsageMassUpdateEntityList = new List<QueueUsageMassUpdateEntity>();
                    List<QueueUsageMassUpdateEntity> QueueUsageMassUpdateEntityList = _QueueUsageMassDetailRepo.GetSPData(new
                    {
                        @Pproduct_id = searchContext.ProductId,
                        @Pepisode_nbr = searchContext.EpisodeNumber,
                        @Prun_group_cd = searchContext.RunGroupCode,
                        @page_num = searchContext.CurrentPage
                    }, false, message).EntityList;
                    const int maxRowPerPage = 10;
                    if (QueueUsageMassUpdateEntityList.Count > 0)
                    {
                        ModelData.PageCount = QueueUsageMassUpdateEntityList[0].TotalPages;
                        ModelData.CurrentPage = searchContext.CurrentPage;
                        for (int i = 0; i < QueueUsageMassUpdateEntityList.Count; i++)
                        {
                            ModelData.QueueUsageMassUpdateEntityList.Add(QueueUsageMassUpdateEntityList[i]);
                        }
                        if (ModelData.QueueUsageMassUpdateEntityList.Count < maxRowPerPage)
                        {
                            for (int i = ModelData.QueueUsageMassUpdateEntityList.Count; i < maxRowPerPage; i++)
                            {
                                ModelData.QueueUsageMassUpdateEntityList.Add(new QueueUsageMassUpdateEntity());
                                ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].HistoricalIndicator = true;
                                ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].DisableHistoricalIndicator = "N";
                                ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].NonUtrackIndicator = true;
                                ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].DisableCancellationIndicator = "Y";
                                ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].OneThirdHouseholdIndicator = false;
                            }
                        }
                    }
                    else
                    {
                        ModelData.CurrentPage = searchContext.CurrentPage;
                        ModelData.PageCount = searchContext.CurrentPage;
                        for (int i = 0; i < maxRowPerPage; i++)
                        {
                            ModelData.QueueUsageMassUpdateEntityList.Add(new QueueUsageMassUpdateEntity());
                            ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].HistoricalIndicator = true;
                            ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].DisableHistoricalIndicator = "N";
                            ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].NonUtrackIndicator = true;
                            ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].DisableCancellationIndicator = "Y";
                            ModelData.QueueUsageMassUpdateEntityList[ModelData.QueueUsageMassUpdateEntityList.Count - 1].OneThirdHouseholdIndicator = false;
                        }
                    }
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public List<MarketSelectionEntity> MarketSelectionSearch(MarketSelectionEntity searchContext, ExceptionMessage message)
        {
            return _MarketSelectionSearchRepo.GetSPData(new { @Pcall_letter = searchContext.CallLetter, @Pcity = searchContext.City }, message).EntityList;
        }

        public void Add(QueueUsageEntity entity, ExceptionMessage message)
        {
            switch (entity.CalledFrom)
            {
                case "SingleUpdate":
                    _QueueUsageTriggeringRunAUDRepository.GetSPData(new
                    {
                        @Prun_id = entity.QueueUsageSingleUpdateEntity.RunId,
                        @Pproduct_id = entity.QueueUsageSingleUpdateEntity.ProductId,
                        @Pepisode_nbr = entity.QueueUsageSingleUpdateEntity.EpisodeNumber.ToDatabaseValue(),
                        @Pr2m_cd = entity.QueueUsageSingleUpdateEntity.R2MCode.ToDatabaseValue(),
                        @Phistorical_ind = entity.QueueUsageSingleUpdateEntity.HistoricalIndicator,
                        @Phistorical_run_nbr = entity.QueueUsageSingleUpdateEntity.RunNumber,
                        @Ptelecast_dt = entity.QueueUsageSingleUpdateEntity.TelecastDateFormatted.ToDatabaseValue(),
                        @Pnon_utrack_ind = entity.QueueUsageSingleUpdateEntity.NonUtrackIndicator,
                        @Pone_third_household_ind = entity.QueueUsageSingleUpdateEntity.OneThirdHouseholdIndicator,
                        @Pmarket_id = entity.QueueUsageSingleUpdateEntity.MarketId,
                        @Putrack_id = entity.QueueUsageSingleUpdateEntity.UtrackId,
                        @Pcancellation_cd = entity.QueueUsageSingleUpdateEntity.CancellationCode.ToDatabaseValue(),
                        @Pcomment = entity.QueueUsageSingleUpdateEntity.Comment.ToDatabaseValue(),
                        @PAction = BusinessUtilities.Add
                    }, new { @PErrorNumOpt ="" }, message);
                    break;
                case "MassUpdate":
                    _QueueUsageMassDetailAUDRepository.SaveUpdateDeleteSPData(new
                    {
                        @Pproduct_id = entity.ProductId,
                        @Pepisode_nbr = entity.EpisodeNumber.ToDatabaseValue(),
                        @Prun_group_cd = entity.RunGroupCode.ToDatabaseValue(),
                        @pmin_rows_str = entity.UpdateString.ToDatabaseValue()
                    }, false, message);
                    break;
                case "UploadUsage":
                    MainViewModel<QueueUsageUploadUsageEntity> QueueUsageUploadUsageEntity = _QueueUsageUploadUsageAUDRepository.GetSPData(new
                    {
                        @pfilename = entity.FileName.ToDatabaseValue(),
                        @PUpload_report_url = entity.UploadReportUrl.ToDatabaseValue(),
                        @PError_report_url = entity.ErrorReportUrl.ToDatabaseValue()
                    }, false, message);
                    message.OutParam = QueueUsageUploadUsageEntity.EntityList;
                    break;
                default: break;
            }
        }

        public QueueUsageEntity Update(QueueUsageEntity updateEntity, ExceptionMessage message)
        {
            string[] productLst = new string[25];
            productLst = BusinessUtilities.SplitString(updateEntity.ProductStr, 8000, 25, "|");
            productLst = productLst.Select(Item => Item == "" ? null : Item).ToArray();
            return _QueueUsageAUDRepository.SaveUpdateDeleteSPData(new
            {
                @prun_ids1 = productLst[0].ToDatabaseValue(),
                @prun_ids2 = productLst[1].ToDatabaseValue(),
                @prun_ids3 = productLst[2].ToDatabaseValue(),
                @prun_ids4 = productLst[3].ToDatabaseValue(),
                @prun_ids5 = productLst[4].ToDatabaseValue(),
                @prun_ids6 = productLst[5].ToDatabaseValue(),
                @prun_ids7 = productLst[6].ToDatabaseValue(),
                @prun_ids8 = productLst[7].ToDatabaseValue(),
                @prun_ids9 = productLst[8].ToDatabaseValue(),
                @prun_ids10 = productLst[9].ToDatabaseValue(),
                @prun_ids11 = productLst[10].ToDatabaseValue(),
                @prun_ids12 = productLst[11].ToDatabaseValue(),
                @prun_ids13 = productLst[12].ToDatabaseValue(),
                @prun_ids14 = productLst[13].ToDatabaseValue(),
                @prun_ids15 = productLst[14].ToDatabaseValue(),
                @prun_ids16 = productLst[15].ToDatabaseValue(),
                @prun_ids17 = productLst[16].ToDatabaseValue(),
                @prun_ids18 = productLst[17].ToDatabaseValue(),
                @prun_ids19 = productLst[18].ToDatabaseValue(),
                @prun_ids20 = productLst[19].ToDatabaseValue(),
                @prun_ids21 = productLst[20].ToDatabaseValue(),
                @prun_ids22 = productLst[21].ToDatabaseValue(),
                @prun_ids23 = productLst[22].ToDatabaseValue(),
                @prun_ids24 = productLst[23].ToDatabaseValue(),
                @prun_ids25 = productLst[24].ToDatabaseValue(),
                @pguild_str = updateEntity.GuildStr.ToDatabaseValue(),
                @pprocess_mode = updateEntity.ProcessingMode.ToDatabaseValue(),
                @preporting_date = updateEntity.ReportingDateFormatted.ToDatabaseValue() + " 12:00:00 AM",
                @Phistorical_ind = updateEntity.HistoricalIndicator == true ? 1 : 0
            }, false, message).Entity;
        }
    }
}