using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLProcessInitiate : IBLProcessInitiate
    {
        private readonly IProcessInitiateRepository _ProcessInitiateRepo;
        private readonly IProcessInitiatePriorityRepository _ProcessInitiatePriorityRepo;
        private readonly IProcessInitiateAddRepository _ProcessInitiateAddRepo;
        private readonly IProcessInitiateDeleteRepository _ProcessInitiateDeleteRepo;
        private readonly IProcessInitiateProductListRepository _ProcessInitiateProductListRepo;
        private readonly IProcessInitiateProductDetailRepository _ProcessInitiateProductDetailRepo;
        public BLProcessInitiate(IProcessInitiateRepository ProcessInitiateRepo, IProcessInitiatePriorityRepository ProcessInitiatePriorityRepo, IProcessInitiateAddRepository ProcessInitiateAddRepo, IProcessInitiateDeleteRepository ProcessInitiateDeleteRepo, IProcessInitiateProductListRepository ProcessInitiateProductListRepo, IProcessInitiateProductDetailRepository ProcessInitiateProductDetailRepo)
        {
            _ProcessInitiateRepo = ProcessInitiateRepo;
            _ProcessInitiatePriorityRepo = ProcessInitiatePriorityRepo;
            _ProcessInitiateAddRepo = ProcessInitiateAddRepo;
            _ProcessInitiateDeleteRepo = ProcessInitiateDeleteRepo;
            _ProcessInitiateProductListRepo = ProcessInitiateProductListRepo;
            _ProcessInitiateProductDetailRepo = ProcessInitiateProductDetailRepo;
        }

        public List<ProcessInitiateGridModel> GetRecordList(ProcessInitiateEntity searchContext, ExceptionMessage message)
        {
            List<ProcessInitiateGridModel> ModelData = new List<ProcessInitiateGridModel>();
            switch (searchContext.GridIndicator)
            {
                case "ProcessInitiate":
                    ModelData = _ProcessInitiateRepo.GetSPData(new
                    {
                        @Prpt_group_cd = searchContext.ReportGroupCode,
                        @Prequest_trigger_cd = searchContext.RequestTriggerCode,
                        @Pday_id = searchContext.DayIdFormatted,
                        @Pprocess_cd = searchContext.ProcessCode == 'X' ? null : searchContext.ProcessCode,
                        @Pcreated_by = searchContext.Createdby,
                        @Pbase_type = searchContext.RevenueUsageCode.ToString() == "X" ? null : searchContext.RevenueUsageCode.ToString(),
                        @Pdate_from = searchContext.FromDateFormatted,
                        @Pdate_to = searchContext.ToDateFormatted,
                        @preporting_date = searchContext.ReportingDateFormatted,
                        @Pproduct_id = searchContext.ProductId,
                        @Pall_dates_ind = searchContext.AllDatesIndicator == true ? 1 : 0,
                        @Pshow_error_batch_ind = searchContext.ShowErrorBatchIndicator == true ? 1 : 0
                    }, false, message).EntityList;
                    break;
                case "ProductList":
                    ModelData.Add(new ProcessInitiateGridModel());
                    ModelData[0].ProcessInitiateProductList = _ProcessInitiateProductListRepo.GetSPData(new
                    {
                        @Pguild_str = searchContext.GuildStr == "" ? "1" : searchContext.GuildStr,
                        @Prpt_group_cd = searchContext.ReportGroupCode,
                        @Pproduct_id = searchContext.ProductId,
                        @Pres_preparer_userid = searchContext.AnalystCode,
                        @Pcontract_version_id = searchContext.ContractVersionId,
                        @Pmfm_str = searchContext.MFMStr,
                        @Pdate_from = searchContext.PhotoDateFromFormatted,
                        @Pdate_to = searchContext.PhotoDateToFormatted,
                        @Pshow_type_cd = searchContext.ShowTypeCode,
                        @pproduct_type_cd = DBNull.Value,
                    }, false, message).EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public ProcessInitiateEntity GetRecordDetail(ProcessInitiateEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProcessInitiateEntity> ModelData = _ProcessInitiateProductDetailRepo.GetSPData(
            new
            {
                @Pproduct_id = searchContext.ProductId,
                @series_ind = searchContext.SeriesIndicator
            }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(ProcessInitiateEntity addEntity, ExceptionMessage message)
        {
            string[] productLst = new string[25];
            productLst = BusinessUtilities.SplitString(addEntity.ProductStr, 8000, 25, "~");
            productLst = productLst.Select(Item => Item = Item.ToDatabaseValue()).ToArray();
            _ProcessInitiateAddRepo.SaveUpdateDeleteSPData(new
            {
                @Pusage_ind = addEntity.UsageIndicator == 2 ? 0 : addEntity.UsageIndicator,
                @Pcalc_type_cd = addEntity.CalculationTypeCode,
                @Pday_id = addEntity.DayIdFormatted,
                @Pprocess_cd = addEntity.ProcessCode,
                @Phistorical_ind = addEntity.UsageIndicator == 0 ? addEntity.HistoricalIndicator == true ? 1 : 0 : 0,
                @Poverride_threshold_ind = addEntity.UsageIndicator == 0 ? addEntity.OverrideThresholdIndicator == true ? 1 : 0 : 0,
                @Prun_id = addEntity.RunId,
                @Pguild_str = addEntity.GuildStr.ToDatabaseValue(),
                @Pr2m_group_str = addEntity.R2MGroupStr.ToDatabaseValue(),
                @pestimate_calc_ind = addEntity.EstimateCalcIndicator,
                @pavg_contract_rev = addEntity.AvgContractRev,
                @pbreak_by_guild = addEntity.BreakByGuild,
                @pemail_user = addEntity.EmailUser.ToDatabaseValue(),
                @pseries_alpha_code = addEntity.SeriesAlphaCode.ToDatabaseValue(),
                @prun_R2M = addEntity.RunR2M.ToDatabaseValue(),
                @prun_from = addEntity.RunFrom,
                @prun_to = addEntity.RunTo,
                @Preport_mode_ind = addEntity.UsageIndicator == 2 ? 1 : addEntity.AuditPanelIndicator == true ? 2 : 0,
                @Preport_str = addEntity.UsageIndicator == 2 ? addEntity.ReportsStr : addEntity.AuditPanelIndicator == true ? "REV~CIV" : null,
                @Pfrom_day_id = addEntity.UsageIndicator == 2 ? addEntity.FromDayIdFormatted : addEntity.AuditPanelIndicator == true ? addEntity.DayIdFormatted : null,
                @Preporting_level = addEntity.AuditPanelIndicator == true ? "EPI" : null,
                @pprint_process_mode = addEntity.AutoPrintCode,
                @product_str1 = productLst[0],
                @product_str2 = productLst[1],
                @product_str3 = productLst[2],
                @product_str4 = productLst[3],
                @product_str5 = productLst[4],
                @product_str6 = productLst[5],
                @product_str7 = productLst[6],
                @product_str8 = productLst[7],
                @product_str9 = productLst[8],
                @product_str10 = productLst[9],
                @product_str11 = productLst[10],
                @product_str12 = productLst[11],
                @product_str13 = productLst[12],
                @product_str14 = productLst[13],
                @product_str15 = productLst[14],
                @product_str16 = productLst[15],
                @product_str17 = productLst[16],
                @product_str18 = productLst[17],
                @product_str19 = productLst[18],
                @product_str20 = productLst[19],
                @product_str21 = productLst[20],
                @product_str22 = productLst[21],
                @product_str23 = productLst[22],
                @product_str24 = productLst[23],
                @product_str25 = productLst[24],
                @PErrorNum = addEntity.ErrorNumber.ToDatabaseValue(),
            }, false, message);
        }

        public ProcessInitiateEntity Update(ProcessInitiateEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessInitiatePriorityRepo.SaveUpdateDeleteSPData(new { @Pbatch_id = updateEntity.BatchId }, false, message).Entity;
        }

        public ProcessInitiateEntity Delete(ProcessInitiateEntity entity, ExceptionMessage message)
        {
            return _ProcessInitiateDeleteRepo.SaveUpdateDeleteSPData(new { @Pbatch_id = entity.BatchId }, false, message).Entity;
        }
    }

    public class BLProcessInitiateBatchDetail : IBLProcessInitiateBatchDetail
    {
        private readonly IProcessInitiateBatchDetailRepository _ProcessInitiateBatchDetailRepo;
        private readonly IProcessInitiateBatchErrorDetailRepository _ProcessInitiateBatchErrorDetailRepo;

        public BLProcessInitiateBatchDetail(IProcessInitiateBatchDetailRepository ProcessInitiateBatchDetailRepo, IProcessInitiateBatchErrorDetailRepository ProcessInitiateBatchErrorDetailRepo)
        {
            _ProcessInitiateBatchDetailRepo = ProcessInitiateBatchDetailRepo;
            _ProcessInitiateBatchErrorDetailRepo = ProcessInitiateBatchErrorDetailRepo;
        }

        public List<ProcessInitiateBatchDetailEntity> GetRecordList(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message)
        {
            return _ProcessInitiateBatchDetailRepo.GetSPData(new { @Pbatch_id = searchContext.BatchId , @Pversion_id =searchContext.VersionId}, false, message).EntityList;
        }

        public ProcessInitiateBatchDetailEntity GetRecordDetail(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message)
        {
            ProcessInitiateBatchDetailEntity ModelData = new ProcessInitiateBatchDetailEntity();
            ModelData.ProcessInitiateBatchErrorDetailModel = _ProcessInitiateBatchErrorDetailRepo.GetSPData(new { @Prequest_mkt_id = searchContext.RequestMarketId }, false, message, true).EntityList;
            return ModelData;
        }
    }
}