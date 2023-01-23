using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class ProcessInitiateRepository : GenericSPRepository<ProcessInitiateGridModel, npc_sp_res_getTV_procbatchlist_Result>, IProcessInitiateRepository
    {
        public ProcessInitiateRepository() : base(ResProcNames.ProcessInitiateList)
        {
        }
        protected override List<ProcessInitiateGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_procbatchlist_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessInitiateGridModel
                    {
                        InitiatedDate = a.initiated_dt,
                        Series = a.series,
                        Season = a.season,
                        PictureNumber = a.picnbr,
                        ProductTitle = a.product_title,
                        PeriodEnding = a.period_ending,
                        ReportingDate = a.reporting_date,
                        VersionId=a.version_id,
                        RunNumber = a.run_nbr,
                        ExhibitionYear = a.exhibition_yr,
                        WindowNumber = a.window_number,
                        LevelNumber = a.level_nbr,
                        ReferenceDayId = a.reference_day_id,
                        Version = a.version,
                        HistoricalIndicator = a.historical_ind,
                        PriorityIndicator = a.priority_ind,
                        ProcessStatus = a.process_status,
                        ErrorCount = a.error_count,
                        CompletedDate = a.completed_dt,
                        R2MGroup = a.r2m_group,
                        InitiatedBy = a.initiated_by,
                        RequestId = a.request_id,
                        BatchId = a.batch_id,
                        RequestTrigger = a.request_trigger,
                        Preparer = a.preparer,
                        ProcessingMode = a.processing_mode,
                        ProcessTime = a.process_time,
                        OneThirdHouseholdIndicator = a.one_third_household_ind,
                        CalculationType = a.calc_type,
                        CreatedDate = a.created_dt,
                    }).ToList();
        }
    }

    public class ProcessInitiateBatchDetailRepository : GenericSPRepository<ProcessInitiateBatchDetailEntity, npc_sp_res_getTV_procbatchdetaillist_Result>, IProcessInitiateBatchDetailRepository
    {
        public ProcessInitiateBatchDetailRepository() : base(ResProcNames.ProcessInitiateBatchDetailList)
        {
        }
        protected override List<ProcessInitiateBatchDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_procbatchdetaillist_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessInitiateBatchDetailEntity
                    {
                        SequenceNumber = a.seq_nbr,
                        RequestMarketId = a.request_mkt_id,
                        MPMNumber = a.mpm_number,
                        EpisodeTitle = a.episode_title,
                        Series = a.series_title,
                        Season = a.season_title,
                        GuildName = a.guild_nm,
                        MfmDescription = a.mfm_desc,
                        R2MGroup = a.r2m_group_desc,
                        VersionId = a.version_id,
                        ErrorCount = a.error_count,
                        ProcessStatus = a.process_status,
                        CalcCompleteDate = a.calc_complete_dt,
                        Calculation = a.calculation,
                        ProcessTime = a.process_time,
                        Formula = a.No_column_name1,
                        Items = a.items,
                        ColourCode = a.Col
                    }).ToList();
        }
    }

    public class ProcessInitiateBatchErrorDetailRepository : GenericSPRepository<ProcessInitiateBatchErrorDetailModel, npc_sp_res_getTV_procbatchdetailerrorlist_Result>, IProcessInitiateBatchErrorDetailRepository
    {
        public ProcessInitiateBatchErrorDetailRepository() : base(ResProcNames.ProcessInitiateBatchDetailErrorList)
        {
        }
        protected override List<ProcessInitiateBatchErrorDetailModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_procbatchdetailerrorlist_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessInitiateBatchErrorDetailModel
                    {
                        ErrorNumber = a.error_nbr,
                        BatchRequestMktLogId = a.batch_request_mkt_log_id,
                        ErrorDesc = a.error_desc,
                        ErrorCode = a.error_cd,
                    }).ToList();
        }
    }

    public class ProcessInitiatePriorityRepository : GenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_priority_Result>, IProcessInitiatePriorityRepository
    {
        public ProcessInitiatePriorityRepository() : base(ResProcNames.ProcessInitiatePriority)
        {
        }
    }

    public class ProcessInitiateAddRepository : GenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_init_Result>, IProcessInitiateAddRepository
    {
        public ProcessInitiateAddRepository() : base(ResProcNames.ProcessInitiateAdd)
        {
        }
    }

    public class ProcessInitiateDeleteRepository : GenericSPRepository<ProcessInitiateEntity, npc_sp_res_updbatch_delete_Result>, IProcessInitiateDeleteRepository
    {
        public ProcessInitiateDeleteRepository() : base(ResProcNames.ProcessInitiateDelete)
        {
        }
    }

    public class ProcessInitiateProductListRepository : GenericSPRepository<ProcessInitiateProductListEntity, npc_sp_res_getTV_procbatchdetailprodlist_net_Result>, IProcessInitiateProductListRepository
    {
        public ProcessInitiateProductListRepository() : base(ResProcNames.ProcessInitiateProductList)
        {
        }
        protected override List<ProcessInitiateProductListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_procbatchdetailprodlist_net_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessInitiateProductListEntity
                    {
                        SelectionId = a.selected_ind,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        MPMNumber = a.mpm_number,
                        Season = a.season_short_nm,
                        Series = a.series_short_nm
                    }).ToList();
        }
    }

    public class ProcessInitiateProductDetailRepository : GenericSPRepository<ProcessInitiateEntity, npc_sp_res_getprd_detail_Result>, IProcessInitiateProductDetailRepository
    {
        public ProcessInitiateProductDetailRepository() : base(ResProcNames.ProcessInitiateProductDetail)
        {
        }
        protected override List<ProcessInitiateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getprd_detail_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessInitiateEntity
                    {
                        ProductType = a.product_type,
                        PictureNumber = a.picnbr,
                        SeriesTitle = a.seriesTitle,
                        SeasonTitle = a.seasonTitle,
                        EpisodeTitle = a.episodeTitle,
                        ResComments = a.res_comments,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt != null ? a.revised_dt.ToString("d") + " at " + a.revised_dt.ToString("t") : null,
                        ResSignatory = a.res_signatory_txt,
                        PreparerId = a.res_preparer_userid,
                        DramaticIndicator = a.dramatic_ind,
                        ActiveIndicator = a.active_ind,
                        MediaCode = a.media_cd,
                        SeriesPictureNumber = a.ser_picnbr,
                        SeasonPictureNumber = a.season_picnbr,
                        EpisodeNumber = a.episode_nbr,
                        ShowTypeCode = a.show_type_cd,
                        DefaultOverallBudgetAmount = a.default_overall_budget_amt,
                        ActiveMiniSeriesIndicator = a.active_mini_series_ind,
                        UPDNumber = a.updnbr,
                        ProductLength = a.product_length,
                        RunTimeOverride = a.run_time_override,
                        ContractEpisodeCount = a.contract_episode_cnt,
                        ContractEpisodeHours = a.contract_episode_hrs,
                        ActualEpisodeCount = a.actual_episode_cnt,
                        ActualEpisodeHours = a.actual_episode_hrs,
                        ResObligation = a.res_obligation,
                        ProductionNumber = a.production_nbr,
                        NoRearrangeRunIndicator = a.no_rearrange_run_ind,
                        FreeWindowOverrideCode = a.free_win_override_cd,
                        AutoCalcPriorityIndicator = a.auto_calc_priority_ind,
                        ReportGroupCode = a.rpt_group_cd,
                        MPMNumber = a.mpm_number,
                        RevenueAllocationIndicator = a.revenue_allocation_ind,
                        NewMediaProductionCode = a.new_media_production_cd,
                    }).ToList();
        }
    }
}