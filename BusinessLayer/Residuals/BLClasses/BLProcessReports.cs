using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Reports Pension Extract
    public class BLProcessReportsPensionExtract : IBLProcessReportsPensionExtract
    {
        IProcessReportsPensionExtractAUDRepository _ProcessReportsPensionExtractAUDRepo;
        public BLProcessReportsPensionExtract(IProcessReportsPensionExtractAUDRepository ProcessReportsPensionExtractAUDRepo)
        {
            _ProcessReportsPensionExtractAUDRepo = ProcessReportsPensionExtractAUDRepo;
        }

        public ProcessReportsPensionExtractEntity Update(ProcessReportsPensionExtractEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessReportsPensionExtractAUDRepo.SaveUpdateDeleteSPData(new { @procmode = 1, @pdate_to = updateEntity.PeriodEndDateFormatted.ToDatabaseValue(), @rpt_param = updateEntity.PensionExtractStr.ToDatabaseValue() }, false, message).Entity;
        }
    }
    #endregion

    #region Reports Forecasting Extract
    public class BLProcessReportsForecastingExtract : IBLProcessReportsForecastingExtract
    {
        IProcessReportsForecastingExtractAUDRepository _ProcessReportsForecastingExtractAUDRepo;
        public BLProcessReportsForecastingExtract(IProcessReportsForecastingExtractAUDRepository ProcessReportsForecastingExtractAUDRepo)
        {
            _ProcessReportsForecastingExtractAUDRepo = ProcessReportsForecastingExtractAUDRepo;
        }

        public ProcessReportsForecastingExtractEntity Update(ProcessReportsForecastingExtractEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessReportsForecastingExtractAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Prpt_group_str = updateEntity.ReportGroupString.ToDatabaseValue(),
                @Pstatus_str = updateEntity.StatusString.ToDatabaseValue(),
                @Pguild_str = updateEntity.GuildString.ToDatabaseValue(),
                @Pr2m_group_cd_str = updateEntity.R2MGroupString.ToDatabaseValue(),
                @Pdate_type = updateEntity.DateTypeCode.ToDatabaseValue(),
                @Pdate_from = updateEntity.DateFromFormatted.ToDatabaseValue(),
                @Pdate_to = updateEntity.DateToFormatted.ToDatabaseValue(),
                @Pview_type = updateEntity.LevelCode.ToDatabaseValue(),
                @Pbreakout_by_r2m_group_ind = updateEntity.BreakoutByR2MGroupIndicator == true ? 1 : 0,
                @Ptax_rate = updateEntity.TaxRate,
                @Pmail_recipient = updateEntity.RecipientCode.ToDatabaseValue(),
                @Pdatabase = updateEntity.Database.ToDatabaseValue(),
                @Preport_type = updateEntity.ReportType.ToDatabaseValue(),
                @pprd_type_cd = updateEntity.ProductTypeCode.ToDatabaseValue()
            }, false, message).Entity;
        }
    }
    #endregion

    #region Process Reports Payments Extract 
    public class BLProcessReportsPymtsExtract : IBLProcessReportsPymtsExtract
    {
        private readonly IProcessReportsPymtsExtractListRepository _ProcessReportsPymtsExtractListRepository;
        private readonly IProcessReportsPymtsExtractAUDRepository _ProcessReportsPymtsExtractAUDRepository;

        public BLProcessReportsPymtsExtract(IProcessReportsPymtsExtractAUDRepository ProcessReportsPymtsExtractAUDRepo, IProcessReportsPymtsExtractListRepository ProcessReportsPymtsExtractListRepo)
        {
            _ProcessReportsPymtsExtractListRepository = ProcessReportsPymtsExtractListRepo;
            _ProcessReportsPymtsExtractAUDRepository = ProcessReportsPymtsExtractAUDRepo;
        }

        public List<ProcessReportsPymtsExtractEntity> GetRecordList(ProcessReportsPymtsExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsPymtsExtractListRepository.GetSPData(new { }, true, message).EntityList;
        }


        public ProcessReportsPymtsExtractEntity Update(ProcessReportsPymtsExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsPymtsExtractEntity ModelData = _ProcessReportsPymtsExtractAUDRepository.SaveUpdateDeleteSPData(new { @procmode = updateEntity.ProcessMode, @pdate_to = updateEntity.DateTo.ToDatabaseValue(), @rpt_param = updateEntity.ReportParam.ToDatabaseValue() }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your Request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public class BLProcessReportsPymtsExtractForSAG : IBLProcessReportsPymtsExtractForSAG
    {
        private readonly IProcessReportsPymtsExtractForSAGListRepository _ProcessReportsPymtsExtractForSAGListRepository;

        public BLProcessReportsPymtsExtractForSAG(IProcessReportsPymtsExtractForSAGListRepository ProcessReportsPymtsExtractForSAGListRepo)
        {
            _ProcessReportsPymtsExtractForSAGListRepository = ProcessReportsPymtsExtractForSAGListRepo;
        }

        public List<ProcessReportsPymtsExtractForSAGEntity> GetRecordList(ProcessReportsPymtsExtractForSAGEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsPymtsExtractForSAGListRepository.GetSPData(new { }, true, message).EntityList;
        }
    }
    #endregion

    #region Reports EP/Paris Payment Comparison
    public class BLProcessReportsEPParisPaymentComparison : IBLProcessReportsEPParisPaymentComparison
    {
        IProcessReportsEPParisPaymentComparisonAUDRepository _ProcessReportsEPParisPaymentComparisonAUDRepo;
        public BLProcessReportsEPParisPaymentComparison(IProcessReportsEPParisPaymentComparisonAUDRepository ProcessReportsEPParisPaymentComparisonAUDRepo)
        {
            _ProcessReportsEPParisPaymentComparisonAUDRepo = ProcessReportsEPParisPaymentComparisonAUDRepo;
        }

        public ProcessReportsEPParisPaymentComparisonEntity Update(ProcessReportsEPParisPaymentComparisonEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessReportsEPParisPaymentComparisonAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Pproduct_id = updateEntity.ProductId,
                @pemail_user = updateEntity.RecipientCode.ToDatabaseValue(),
                @pdb_name = DBNull.Value
            }, false, message).Entity;
        }
    }
    #endregion

    #region Reports Residuals Status
    public class BLProcessReportsResidualsStatus : IBLProcessReportsResidualsStatus
    {
        IProcessReportsResidualsStatusAUDRepository _ProcessReportsResidualsStatusAUDRepo;
        public BLProcessReportsResidualsStatus(IProcessReportsResidualsStatusAUDRepository ProcessReportsResidualsStatusAUDRepo)
        {
            _ProcessReportsResidualsStatusAUDRepo = ProcessReportsResidualsStatusAUDRepo;
        }
        public ProcessReportsResidualsStatusEntity Update(ProcessReportsResidualsStatusEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessReportsResidualsStatusAUDRepo.SaveUpdateDeleteSPData(new
            {
                @pcompany_type = updateEntity.CompanyCode.ToDatabaseValue(),
                @pera_product_type = updateEntity.ERAProductTypeCode.ToDatabaseValue(),
                @pobligation = updateEntity.ObligationCode,
                @pemail_user = updateEntity.RecipientCode.ToDatabaseValue(),
                @pdb_name = DBNull.Value
            }, false, message).Entity;
        }
    }
    #endregion

    #region Process Reports Re-Bill Extract
    public class BLProcessReportsReBillExtract : IBLProcessReportsReBillExtract
    {
        IProcessReportsReBillExtractProductListRepository _ProcessReportsReBillExtractProductListRepo;
        IProcessReportsReBillExtractAUDRepository _ProcessReportsReBillExtractAUDRepo;

        public BLProcessReportsReBillExtract(IProcessReportsReBillExtractProductListRepository ProcessReportsReBillExtractProductListRepo, IProcessReportsReBillExtractAUDRepository ProcessReportsReBillExtractAUDRepo)
        {
            _ProcessReportsReBillExtractProductListRepo = ProcessReportsReBillExtractProductListRepo;
            _ProcessReportsReBillExtractAUDRepo = ProcessReportsReBillExtractAUDRepo;
        }

        public List<ProcessReportsReBillExtractEntity> GetRecordList(ProcessReportsReBillExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsReBillExtractProductListRepo.GetSPData(new
            {
                @pcurrent_product_id = searchContext.ProductId,
                @pseries_alpha_code = searchContext.AlphaCode
            }, false, message).EntityList;
        }

        public ProcessReportsReBillExtractEntity Update(ProcessReportsReBillExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsReBillExtractEntity ModelData = _ProcessReportsReBillExtractAUDRepo.SaveUpdateDeleteSPData(new
            {
                @pseries_alpha_code = updateEntity.AlphaCode.ToDatabaseValue(),
                @pdate_from = updateEntity.DateFromFormatted.ToDatabaseValue(),
                @pdate_to = updateEntity.DateToFormatted.ToDatabaseValue(),
                @ptax_rate = updateEntity.TaxRate,
                @pemail_user = updateEntity.EmailRecipient.ToDatabaseValue(),
                @pdb_name = updateEntity.DBName.ToDatabaseValue(),
                @pproduct_str = updateEntity.ProductStr.ToDatabaseValue(),
                @pr2m_group_cd = updateEntity.R2MCode.ToDatabaseValue()
            }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your request has been submitted and will be e-mailed to the specified recipient";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Estimating Extract
    public class BLProcessReportsEstimatingExtract : IBLProcessReportsEstimatingExtract
    {
        IProcessReportsReBillExtractProductListRepository _ProcessReportsReBillExtractProductListRepo;
        IProcessReportsEstimatingExtractAUDRepository _ProcessReportsEstimatingExtractAUDRepo;
        public BLProcessReportsEstimatingExtract(IProcessReportsEstimatingExtractAUDRepository ProcessReportsEstimatingExtractAUDRepo, IProcessReportsReBillExtractProductListRepository ProcessReportsReBillExtractProductListRepo)
        {
            _ProcessReportsEstimatingExtractAUDRepo = ProcessReportsEstimatingExtractAUDRepo;
            _ProcessReportsReBillExtractProductListRepo = ProcessReportsReBillExtractProductListRepo;
        }
        public List<ProcessReportsReBillExtractEntity> GetRecordList(ProcessReportsEstimatingExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsReBillExtractProductListRepo.GetSPData(new
            {
                @pcurrent_product_id = searchContext.ProductId,
                @pseries_alpha_code = searchContext.SeriesAlphaCode
            }, false, message).EntityList;
        }

        public ProcessReportsEstimatingExtractEntity Update(ProcessReportsEstimatingExtractEntity updateEntity, ExceptionMessage message)
        {
            string[] productLst = new string[25];
            productLst = BusinessUtilities.SplitString(updateEntity.ProductStr, 8000, 25, "~");
            productLst = productLst.Select(Item => Item == "" ? null : Item).ToArray();
            ProcessReportsEstimatingExtractEntity ModelData = _ProcessReportsEstimatingExtractAUDRepo.SaveUpdateDeleteSPData(new
            {
                @pseries_alpha_code = updateEntity.SeriesAlphaCode.ToDatabaseValue(),
                @prun_r2m_cd = updateEntity.ForeignFreeLevelIndicator == true ? null : updateEntity.RunR2MCode.ToDatabaseValue(),
                @prun_from = updateEntity.ForeignFreeLevelIndicator == true ? null : updateEntity.RunFrom,
                @prun_to = updateEntity.ForeignFreeLevelIndicator == true ? null : updateEntity.RunTo,
                @pavg_contract_rev_episode = updateEntity.ForeignFreeLevelIndicator == true ? null : updateEntity.AvgContractRevEpisode,
                @PFFRE_levels_calc_ind = updateEntity.ForeignFreeLevelIndicator == true ? 1 : 0,
                @pbreak_by_guild = updateEntity.BreakByGuild == true ? 1 : 0,
                @pemail_user = updateEntity.EmailRecipient.ToDatabaseValue(),
                @product_str1 = productLst[0].ToDatabaseValue(),
                @product_str2 = productLst[1].ToDatabaseValue(),
                @product_str3 = productLst[2].ToDatabaseValue(),
                @product_str4 = productLst[3].ToDatabaseValue(),
                @product_str5 = productLst[4].ToDatabaseValue(),
                @product_str6 = productLst[5].ToDatabaseValue(),
                @product_str7 = productLst[6].ToDatabaseValue(),
                @product_str8 = productLst[7].ToDatabaseValue(),
                @product_str9 = productLst[8].ToDatabaseValue(),
                @product_str10 = productLst[9].ToDatabaseValue(),
                @product_str11 = productLst[10].ToDatabaseValue(),
                @product_str12 = productLst[11].ToDatabaseValue(),
                @product_str13 = productLst[12].ToDatabaseValue(),
                @product_str14 = productLst[13].ToDatabaseValue(),
                @product_str15 = productLst[14].ToDatabaseValue(),
                @product_str16 = productLst[15].ToDatabaseValue(),
                @product_str17 = productLst[16].ToDatabaseValue(),
                @product_str18 = productLst[17].ToDatabaseValue(),
                @product_str19 = productLst[18].ToDatabaseValue(),
                @product_str20 = productLst[19].ToDatabaseValue(),
                @product_str21 = productLst[20].ToDatabaseValue(),
                @product_str22 = productLst[21].ToDatabaseValue(),
                @product_str23 = productLst[22].ToDatabaseValue(),
                @product_str24 = productLst[23].ToDatabaseValue(),
                @product_str25 = productLst[24].ToDatabaseValue(),
            }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your request has been submitted and will be e-mailed to the specified recipient";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Audit Reports
    public class BLProcessReportsAuditReports : IBLProcessReportsAuditReports
    {
        IProcessReportsAuditReportsListRepository _ProcessReportsAuditReportsListRepo;
        IProcessReportsAuditReportsAdjAUDRepository _ProcessReportsAuditReportsAdjAUDRepo;
        IProcessReportsAuditReportsRevExpAUDRepository _ProcessReportsAuditReportsRevExpAUDRepo;
        IProcessReportsAuditReportsCalcItemAUDRepository _ProcessReportsAuditReportsCalcItemAUDRepo;

        public BLProcessReportsAuditReports(IProcessReportsAuditReportsListRepository ProcessReportsAuditReportsListRepo, IProcessReportsAuditReportsAdjAUDRepository ProcessReportsAuditReportsAdjAUDRepo, IProcessReportsAuditReportsRevExpAUDRepository ProcessReportsAuditReportsRevExpAUDRepo, IProcessReportsAuditReportsCalcItemAUDRepository ProcessReportsAuditReportsCalcItemAUDRepo)
        {
            _ProcessReportsAuditReportsListRepo = ProcessReportsAuditReportsListRepo;
            _ProcessReportsAuditReportsAdjAUDRepo = ProcessReportsAuditReportsAdjAUDRepo;
            _ProcessReportsAuditReportsRevExpAUDRepo = ProcessReportsAuditReportsRevExpAUDRepo;
            _ProcessReportsAuditReportsCalcItemAUDRepo = ProcessReportsAuditReportsCalcItemAUDRepo;
        }

        public List<ProcessReportsAuditReportsEntity> GetRecordList(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsAuditReportsListRepo.GetSPData(new { @pproduct_id = searchContext.ProductId, @preport_type = searchContext.ReportsType == "0" ? null : searchContext.ReportsType, @pperiod_end = searchContext.PeriodEndingFormatted, @prun_date = searchContext.RunDateFormatted, @pproduct_type_cd = searchContext.ProductTypeCode }, false, message).EntityList;
        }

        public ProcessReportsAuditReportsEntity GetRecordDetail(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message)
        {
            ProcessReportsAuditReportsEntity ModelData = new ProcessReportsAuditReportsEntity();
            ModelData.ProcessReportsAuditReportsRevenueExpenseEntity = _ProcessReportsAuditReportsRevExpAUDRepo.GetSPData(new
            {
                @pemail_ind = searchContext.EmailIndicator,
                @paudit_req_id_str = searchContext.AuditReqIdStr,
                @prequest_id_str = searchContext.RequestIdStr,
                @pproduct_str = searchContext.ProductStr,
                @Pbreak_by_terr_ind = searchContext.BreakByTerrIndicator,
                @puser_id = searchContext.RecipientCode,
                @pdb_name = searchContext.DBName
            }, false, message).Entity;
            return ModelData;
        }

        public ProcessReportsAuditReportsEntity Update(ProcessReportsAuditReportsEntity entity, ExceptionMessage message)
        {
            ProcessReportsAuditReportsEntity ModelData = new ProcessReportsAuditReportsEntity();
            switch (entity.CalledValue)
            {
                case "Adjustments":
                    ModelData = _ProcessReportsAuditReportsAdjAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @prequest_id = entity.RequestId,
                        @pproduct_str = entity.ProductStr.ToDatabaseValue(),
                        @pbreakout_ind = entity.BreakoutIndicator,
                        @pemail_ind = entity.EmailIndicator,
                        @puser_id = entity.RecipientCode.ToDatabaseValue(),
                        @pdb_name = entity.DBName.ToDatabaseValue()
                    }, false, message).Entity;
                    break;
                case "RevenueAndExpense":
                    ModelData = _ProcessReportsAuditReportsRevExpAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @pemail_ind = entity.EmailIndicator,
                        @paudit_req_id_str = entity.AuditReqIdStr.ToDatabaseValue(),
                        @prequest_id_str = entity.RequestIdStr.ToDatabaseValue(),
                        @pproduct_str = entity.ProductStr.ToDatabaseValue(),
                        @Pbreak_by_terr_ind = entity.BreakByTerrIndicator,
                        @puser_id = entity.RecipientCode.ToDatabaseValue(),
                        @pdb_name = entity.DBName.ToDatabaseValue()
                    }, false, message).Entity;
                    break;
                case "CalculationItemCodeValue":
                    ModelData = _ProcessReportsAuditReportsCalcItemAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @pemail_ind = entity.EmailIndicator,
                        @paudit_req_id_str = entity.AuditReqIdStr.ToDatabaseValue(),
                        @pbreakout_ind = entity.BreakoutIndicator,
                        @prequest_id_str = entity.RequestIdStr.ToDatabaseValue(),
                        @pproduct_str = entity.ProductStr.ToDatabaseValue(),
                        @puser_id = entity.RecipientCode.ToDatabaseValue(),
                        @pdb_name = entity.DBName.ToDatabaseValue()
                    }, false, message).Entity;
                    break;
                default:
                    return ModelData;
            }
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Obligation Detail Extract 
    public class BLProcessReportsObligationDetailExtract : IBLProcessReportsObligationDetailExtract
    {
        private readonly IProcessReportsObligationDetailExtractListRepository _ProcessReportsObligationDetailExtractListRepo;
        private readonly IProcessReportsObligationDetailExtractAUDRepository _ProcessReportsObligationDetailExtractAUDRepo;

        public BLProcessReportsObligationDetailExtract(IProcessReportsObligationDetailExtractAUDRepository ProcessReportsObligationDetailExtractAUDRepo, IProcessReportsObligationDetailExtractListRepository ProcessReportsObligationDetailExtractListRepo)
        {
            _ProcessReportsObligationDetailExtractListRepo = ProcessReportsObligationDetailExtractListRepo;
            _ProcessReportsObligationDetailExtractAUDRepo = ProcessReportsObligationDetailExtractAUDRepo;
        }

        public List<ProcessReportsObligationDetailExtractEntity> GetRecordList(ProcessReportsObligationDetailExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsObligationDetailExtractListRepo.GetSPData(new { }, true, message).EntityList;
        }


        public ProcessReportsObligationDetailExtractEntity Update(ProcessReportsObligationDetailExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsObligationDetailExtractEntity ModelData = _ProcessReportsObligationDetailExtractAUDRepo.SaveUpdateDeleteSPData(new { @procmode = updateEntity.ProcessMode, @pdate_to = updateEntity.DateTo.ToDatabaseValue(), @rpt_param = updateEntity.ReportParam.ToDatabaseValue() }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your Request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public class BLProcessReportsTalentAdvanceExtract : IBLProcessReportsTalentAdvanceExtract
    {
        private readonly IProcessReportsTalentAdvanceExtractAUDRepository _ProcessReportsTalentAdvanceExtractAUDRepo;
        private readonly IProcessReportsTalentAdvanceExtractListRepository _ProcessReportsTalentAdvanceExtractListRepo;

        public BLProcessReportsTalentAdvanceExtract(IProcessReportsTalentAdvanceExtractAUDRepository ProcessReportsTalentAdvanceExtractAUDRepo, IProcessReportsTalentAdvanceExtractListRepository ProcessReportsTalentAdvanceExtractListRepo)
        {
            _ProcessReportsTalentAdvanceExtractAUDRepo = ProcessReportsTalentAdvanceExtractAUDRepo;
            _ProcessReportsTalentAdvanceExtractListRepo = ProcessReportsTalentAdvanceExtractListRepo;
        }

        public List<ProcessReportsTalentAdvanceExtractEntity> GetRecordList(ProcessReportsTalentAdvanceExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsTalentAdvanceExtractListRepo.GetSPData(new { }, message).EntityList;
        }

        public ProcessReportsTalentAdvanceExtractEntity Update(ProcessReportsTalentAdvanceExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsTalentAdvanceExtractEntity ModelData = _ProcessReportsTalentAdvanceExtractAUDRepo.SaveUpdateDeleteSPData(new { @rpt_param = updateEntity.ReportParam.ToDatabaseValue() }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public class BLProcessReportsGuildRevenueExtract : IBLProcessReportsGuildRevenueExtract
    {
        private readonly IProcessReportsGuildRevenueExtractListRepository _ProcessReportsGuildRevenueExtractListRepo;
        private readonly IProcessReportsGuildRevenueExtractAUDRepository _ProcessReportsGuildRevenueExtractAUDRepo;

        public BLProcessReportsGuildRevenueExtract(IProcessReportsGuildRevenueExtractAUDRepository ProcessReportsGuildRevenueExtractAUDRepo, IProcessReportsGuildRevenueExtractListRepository ProcessReportsGuildRevenueExtractListRepo)
        {
            _ProcessReportsGuildRevenueExtractListRepo = ProcessReportsGuildRevenueExtractListRepo;
            _ProcessReportsGuildRevenueExtractAUDRepo = ProcessReportsGuildRevenueExtractAUDRepo;
        }

        public List<ProcessReportsGuildRevenueExtractEntity> GetRecordList(ProcessReportsGuildRevenueExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsGuildRevenueExtractListRepo.GetSPData(new { }, true, message).EntityList;
        }


        public ProcessReportsGuildRevenueExtractEntity Update(ProcessReportsGuildRevenueExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsGuildRevenueExtractEntity ModelData = _ProcessReportsGuildRevenueExtractAUDRepo.SaveUpdateDeleteSPData(new { @procmode = updateEntity.ProcessMode, @pdate_to = updateEntity.PeriodEndTo.ToDatabaseValue(), @rpt_param = updateEntity.ReportParam.ToDatabaseValue() }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your Request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion

    #region Process Reports SAP Payment Request Extract
    public class BLProcessReportsSAPPaymentRequestExtract : IBLProcessReportsSAPPaymentRequestExtract
    {
        private readonly IProcessReportsSAPPaymentRequestExtractListRepository _ProcessReportsSAPPaymentRequestExtractListRepo;
        private readonly IProcessReportsSAPPaymentRequestExtractAUDRepository _ProcessReportsSAPPaymentRequestExtractAUDRepo;

        public BLProcessReportsSAPPaymentRequestExtract(IProcessReportsSAPPaymentRequestExtractAUDRepository ProcessReportsSAPPaymentRequestExtractAUDRepo, IProcessReportsSAPPaymentRequestExtractListRepository ProcessReportsSAPPaymentRequestExtractListRepo)
        {
            _ProcessReportsSAPPaymentRequestExtractListRepo = ProcessReportsSAPPaymentRequestExtractListRepo;
            _ProcessReportsSAPPaymentRequestExtractAUDRepo = ProcessReportsSAPPaymentRequestExtractAUDRepo;
        }

        public List<ProcessReportsSAPPaymentRequestExtractEntity> GetRecordList(ProcessReportsSAPPaymentRequestExtractEntity searchContext, ExceptionMessage message)
        {
            return _ProcessReportsSAPPaymentRequestExtractListRepo.GetSPData(new { }, true, message).EntityList;
        }


        public ProcessReportsSAPPaymentRequestExtractEntity Update(ProcessReportsSAPPaymentRequestExtractEntity updateEntity, ExceptionMessage message)
        {
            ProcessReportsSAPPaymentRequestExtractEntity ModelData = _ProcessReportsSAPPaymentRequestExtractAUDRepo.SaveUpdateDeleteSPData(new { @procmode = updateEntity.ProcessMode, @pdate_to = updateEntity.PeriodEnd.ToDatabaseValue(), @rpt_param = updateEntity.ReportParam.ToDatabaseValue() }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your Request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion
}
