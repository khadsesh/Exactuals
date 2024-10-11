using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Process Reports Payments Extract
    public class ProcessReportsPymtsExtractAUDRepository : GenericSPRepository<ProcessReportsPymtsExtractEntity, npc_sp_res_updTV_reports_payments_extract_batch_submit_Result>, IProcessReportsPymtsExtractAUDRepository
    {
        public ProcessReportsPymtsExtractAUDRepository() : base(ResProcNames.ProcessReportsPymtsExtractAUD)
        {
        }
    }

    public class ProcessReportsPymtsExtractListRepository : GenericSPRepository<ProcessReportsPymtsExtractEntity, npc_sp_res_getTV_reports_payment_extracts_Result>, IProcessReportsPymtsExtractListRepository
    {
        public ProcessReportsPymtsExtractListRepository() : base(ResProcNames.ProcessReportsPymtsExtractList)
        {
        }

        protected override List<ProcessReportsPymtsExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_payment_extracts_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsPymtsExtractEntity
                    {
                        DateFrom = a.date_from,
                        DateTo = a.date_to,
                        DateType = a.date_type,
                        Guilds = a.guilds,
                        MarketGroups = a.market_groups,
                        SearchProduct = a.search_product,
                        Statuses = a.statuses,
                        ReportingGroup = a.reporting_group,
                        CalcType = a.calc_type,
                        Stakeholder = a.stakeholder,
                        CheckNumber = a.check_number,
                        Analysts = a.analysts,
                        FileName = a.filename,
                        AdjustmentsOnly = a.adjustmentsonly,
                        RequestId = a.request_id,
                        RequestDate = a.request_date?.ToString("MM/dd/yyyy"),
                        VersionId = a.version_id
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public class ProcessReportsPymtsExtractForSAGListRepository : GenericSPRepository<ProcessReportsPymtsExtractForSAGEntity, npc_sp_res_getTV_reports_payment_extracts_SAG_Result>, IProcessReportsPymtsExtractForSAGListRepository
    {
        public ProcessReportsPymtsExtractForSAGListRepository() : base(ResProcNames.ProcessReportsPymtsExtractForSAGList)
        {
        }

        protected override List<ProcessReportsPymtsExtractForSAGEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_payment_extracts_SAG_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsPymtsExtractForSAGEntity
                    {
                        DateFrom = a.date_from,
                        DateTo = a.date_to,
                        DateType = a.date_type,
                        Guilds = a.guilds,
                        MarketGroups = a.market_groups,
                        SearchProduct = a.search_product,
                        Statuses = a.statuses,
                        ReportingGroup = a.reporting_group,
                        CalcType = a.calc_type,
                        Stakeholder = a.stakeholder,
                        CheckNumber = a.check_number,
                        Analysts = a.analysts,
                        FileName = a.filename,
                        AdjustmentsOnly = a.adjustmentsonly,
                        RequestId = a.request_id,
                        RequestDate = a.request_date?.ToString("MM/dd/yyyy"),
                        VersionId = a.version_id
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports Forecasting Extract
    public class ProcessReportsForecastingExtractAUDRepository : GenericSPRepository<ProcessReportsForecastingExtractEntity, npc_sp_res_getTV_reports_extract_net_Result>, IProcessReportsForecastingExtractAUDRepository
    {
        public ProcessReportsForecastingExtractAUDRepository() : base(ResProcNames.ProcessReportsForecastingExtractAUD)
        {
        }
    }
    #endregion

    #region Process Reports Re-Bill Extract
    public class ProcessReportsReBillExtractAUDRepository : GenericSPRepository<ProcessReportsReBillExtractEntity, npc_sp_res_gettv_reports_nwrebill_email_net_Result>, IProcessReportsReBillExtractAUDRepository
    {
        public ProcessReportsReBillExtractAUDRepository() : base(ResProcNames.ProcessReportsReBillExtractAUD)
        {
        }
    }

    public class ProcessReportsReBillExtractProductListRepository : GenericSPRepository<ProcessReportsReBillExtractEntity, npc_sp_res_gettv_reports_nwrebill_prodlst_Result>, IProcessReportsReBillExtractProductListRepository
    {
        public ProcessReportsReBillExtractProductListRepository() : base(ResProcNames.ProcessReportsReBillExtractProductList)
        {
        }

        protected override List<ProcessReportsReBillExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettv_reports_nwrebill_prodlst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsReBillExtractEntity
                    {

                        PickInd = a.pick_ind,
                        ProductId = a.product_id,
                        EpisodeNbr = a.No_column_name1,
                        SeasonProductTitle = a.sea_product_title,
                        ProductTitle = a.product_title,
                        PhotoDt = a.photo_dt,
                        ProductLevel = a.No_column_name2
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports Estimating Extract
    public class ProcessReportsEstimatingExtractAUDRepository : GenericSPRepository<ProcessReportsEstimatingExtractEntity, npc_sp_res_gettv_reports_estimate_Result>, IProcessReportsEstimatingExtractAUDRepository
    {
        public ProcessReportsEstimatingExtractAUDRepository() : base(ResProcNames.ProcessReportsEstimatingExtractAUD)
        {
        }
    }
    #endregion

    #region Process Reports Audit Reports
    public class ProcessReportsAuditReportsAdjAUDRepository : GenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_calc_adj_rpt_Result>, IProcessReportsAuditReportsAdjAUDRepository
    {
        public ProcessReportsAuditReportsAdjAUDRepository() : base(ResProcNames.ProcessReportsAuditReportsAdjAUD)
        {
        }
    }

    public class ProcessReportsAuditReportsRevExpAUDRepository : GenericSPRepository<ProcessReportsAuditReportsRevenueExpenseEntity, npc_sp_res_gettv_reports_revexp_Result>, IProcessReportsAuditReportsRevExpAUDRepository
    {
        public ProcessReportsAuditReportsRevExpAUDRepository() : base(ResProcNames.ProcessReportsAuditReportsRevExpAUD)
        {
        }
        protected override List<ProcessReportsAuditReportsRevenueExpenseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettv_reports_revexp_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsAuditReportsRevenueExpenseEntity
                    {
                        RunDate = a.run_date,
                        PeriodFromDate = a.period_from_dt,
                        PeriodToDate = a.period_to_dt,
                        RevExpSort = a.revexp_sort,
                        DataLevelIndicator = a.data_level_ind,
                        DataSourceIndicator = a.data_source_ind,
                        SourceCode = a.source_cd,
                        DistChannel = a.dist_channel,
                        SelectionId = a.selection_id,
                        ItemCode = a.item_cd,
                        R2MCode = a.r2m_cd,
                        TerritoryCode = a.terr_cd,
                        PeriodFromAmount = a.period_from_amt,
                        PeriodTAmount = a.period_to_amt,
                        DifferenceAmount = a.difference_amt
                    }).ToList();
        }
    }


    public class ProcessReportsAuditReportsCalcItemAUDRepository : GenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_calc_item_rpt_Result>, IProcessReportsAuditReportsCalcItemAUDRepository
    {
        public ProcessReportsAuditReportsCalcItemAUDRepository() : base(ResProcNames.ProcessReportsAuditReportsCalcItemAUD)
        {
        }
    }


    public class ProcessReportsAuditReportsListRepository : GenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_auditrptlst_net_Result>, IProcessReportsAuditReportsListRepository
    {
        public ProcessReportsAuditReportsListRepository() : base(ResProcNames.ProcessReportsAuditReportsList)
        {
        }

        protected override List<ProcessReportsAuditReportsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettv_reports_auditrptlst_net_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsAuditReportsEntity
                    {
                        CheckBoxAllowUpdate = a.No_column_name1,
                        RequestId = a.request_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        BeginDayId = a.begin_day_id,
                        EndDayId = a.end_day_id,
                        ReportDesc = a.report_desc,
                        ReportsType = a.report_type,
                        RunDateFormatted = a.run_date,
                        AuditReqId = a.audit_req_id,
                        EpisodeNbr = a.episode_nbr,
                        SeasonYear = a.season_yr,
                        SeriesTitle = a.series_title,
                        SeasonTitle = a.season_title
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports EP/Paris Payment Comparison
    public class ProcessReportsEPParisPaymentComparisonAUDRepository : GenericSPRepository<ProcessReportsEPParisPaymentComparisonEntity, npc_sp_res_gettv_reports_eppymtcompare_email_net_Result>, IProcessReportsEPParisPaymentComparisonAUDRepository
    {
        public ProcessReportsEPParisPaymentComparisonAUDRepository() : base(ResProcNames.ProcessReportsEPParisPaymentComparisonAUD)
        {
        }
    }
    #endregion

    #region Process Reports Pension Extract
    public class ProcessReportsPensionExtractAUDRepository : GenericSPRepository<ProcessReportsPensionExtractEntity, npc_sp_res_updTV_reports_pension_extract_batch_submit_Result>, IProcessReportsPensionExtractAUDRepository
    {
        public ProcessReportsPensionExtractAUDRepository() : base(ResProcNames.ProcessReportsPensionExtractAUD)
        {
        }
    }
    #endregion

    #region Process Reports Residuals Status
    public class ProcessReportsResidualsStatusAUDRepository : GenericSPRepository<ProcessReportsResidualsStatusEntity, npc_sp_res_gettv_reports_residuals_status_extract_net_Result>, IProcessReportsResidualsStatusAUDRepository
    {
        public ProcessReportsResidualsStatusAUDRepository() : base(ResProcNames.ProcessReportsResidualsStatusAUD)
        {
        }
    }
    #endregion

    #region Process Reports Obligation Detail Extract

    public class ProcessReportsObligationDetailExtractAUDRepository : GenericSPRepository<ProcessReportsObligationDetailExtractEntity, npc_sp_res_updTV_reports_obligation_extract_batch_submit_Result>, IProcessReportsObligationDetailExtractAUDRepository
    {
        public ProcessReportsObligationDetailExtractAUDRepository() : base(ResProcNames.ProcessReportsObligationDetailExtractAUD)
        {
        }
    }


    public class ProcessReportsObligationDetailExtractListRepository : GenericSPRepository<ProcessReportsObligationDetailExtractEntity, npc_sp_res_getTV_reports_Obligation_extracts_Result>, IProcessReportsObligationDetailExtractListRepository
    {
        public ProcessReportsObligationDetailExtractListRepository() : base(ResProcNames.ProcessReportsObligationDetailExtractList)
        {
        }

        protected override List<ProcessReportsObligationDetailExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_Obligation_extracts_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsObligationDetailExtractEntity
                    {

                        DateFrom = a.date_from,
                        DateTo = a.date_to,
                        PeriodEnd = a.period_end,
                        ReportingDate = a.reporting_date,
                        Guilds = a.guilds,
                        ReportingGroup = a.rpt_grp,
                        CalcType = a.calc_type,
                        MarketGroups = a.market_groups,
                        SearchProduct = a.search_product,
                        Statuses = a.statuses,
                        Analysts = a.analysts,
                        Filename = a.filename,
                        RequestId = a.request_id,
                        RequestDate = a.request_date != null ? a.request_date.ToString("MM/dd/yyyy") : null,
                        VersionId = a.version_id
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports Talent Advance Extract

    public class ProcessReportsTalentAdvanceExtractAUDRepository : GenericSPRepository<ProcessReportsTalentAdvanceExtractEntity, npc_sp_res_updTV_reports_obligation_extract_batch_submit_Result>, IProcessReportsTalentAdvanceExtractAUDRepository
    {
        public ProcessReportsTalentAdvanceExtractAUDRepository() : base(ResProcNames.ProcessReportsTalentAdvanceExtractAUD)
        {
        }
    }

    public class ProcessReportsTalentAdvanceExtractListRepository : GenericSPRepository<ProcessReportsTalentAdvanceExtractEntity, npc_sp_res_getTV_reports_talent_advance_extracts_Result>, IProcessReportsTalentAdvanceExtractListRepository
    {
        public ProcessReportsTalentAdvanceExtractListRepository() : base(ResProcNames.ProcessReportsTalentAdvanceExtractList)
        {
        }

        protected override List<ProcessReportsTalentAdvanceExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_talent_advance_extracts_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsTalentAdvanceExtractEntity
                    {
                        FromDate = a.date_from,
                        ToDate = a.date_to,
                        DateType = a.date_type,
                        Guilds = a.guilds,
                        MarketGroups = a.market_groups,
                        SearchProduct = a.search_product,
                        AdvanceType = a.advance_type,
                        ReportingGroup = a.reporting_group,
                        CalcType = a.calc_type,
                        MadeForMarket = a.made_for_market,
                        Stakeholder = a.stakeholder,
                        CheckNumber = a.check_number,
                        Analysts = a.analysts,
                        Filename = a.filename,
                        RequestId = a.request_id,
                        RequestDate = a.request_date,
                        VersionId = a.version_id
                    }).ToList();
        }
    }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public class ProcessReportsGuildRevenueExtractAUDRepository : GenericSPRepository<ProcessReportsGuildRevenueExtractEntity, npc_sp_res_updTV_reports_guild_revenue_by_worldarea_extract_batch_submit_Result>, IProcessReportsGuildRevenueExtractAUDRepository
    {
        public ProcessReportsGuildRevenueExtractAUDRepository() : base(ResProcNames.ProcessReportsGuildRevenueExtractAUD)
        {
        }
    }

    public class ProcessReportsGuildRevenueExtractListRepository : GenericSPRepository<ProcessReportsGuildRevenueExtractEntity, npc_sp_res_getTV_reports_guild_revenue_by_worldarea_extracts_Result>, IProcessReportsGuildRevenueExtractListRepository
    {
        public ProcessReportsGuildRevenueExtractListRepository() : base(ResProcNames.ProcessReportsGuildRevenueExtractList)
        {
        }

        protected override List<ProcessReportsGuildRevenueExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_guild_revenue_by_worldarea_extracts_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsGuildRevenueExtractEntity
                    {
                        PeriodEndFrom = a.period_end_from,
                        PeriodEndTo = a.period_end_to,
                        Guilds = a.guilds,
                        ReportingGroup = a.rpt_grp,
                        MarketGroups = a.market_groups,
                        SearchProduct = a.search_product,
                        Filename = a.filename,
                        RequestId = a.request_id,
                        RequestDate = a.request_date != null ? a.request_date.ToString("MM/dd/yyyy") : null,
                    }).ToList();
        }
    }

    #endregion

    #region Process Reports SAP Payment Request Extract
    public class ProcessReportsSAPPaymentRequestExtractAUDRepository : GenericSPRepository<ProcessReportsSAPPaymentRequestExtractEntity, npc_sp_res_updTV_reports_sap_payment_request_batch_submit_Result>, IProcessReportsSAPPaymentRequestExtractAUDRepository
    {
        public ProcessReportsSAPPaymentRequestExtractAUDRepository() : base(ResProcNames.ProcessReportsSAPPaymentRequestExtractAUD)
        {
        }
    }

    public class ProcessReportsSAPPaymentRequestExtractListRepository : GenericSPRepository<ProcessReportsSAPPaymentRequestExtractEntity, npc_sp_res_getTV_reports_sap_payment_request_extracts_Result>, IProcessReportsSAPPaymentRequestExtractListRepository
    {
        public ProcessReportsSAPPaymentRequestExtractListRepository() : base(ResProcNames.ProcessReportsSAPPaymentRequestExtractList)
        {
        }

        protected override List<ProcessReportsSAPPaymentRequestExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_reports_sap_payment_request_extracts_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessReportsSAPPaymentRequestExtractEntity
                    {
                        PeriodEnd = a.period_end,                        
                        Filename = a.filename,
                        RequestId = a.request_id,
                        RequestDate = a.request_date != null ? a.request_date.ToString("MM/dd/yyyy") : null,
                    }).ToList();
        }
    }

    #endregion
}