using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ProductDetailRepository : GenericSPRepository<ProductGridModel, npc_sp_com_getprd_product_Result>, IProductDetailRepository
    {
        public ProductDetailRepository() : base(AdminProcNames.ProductDetailRepository, 12)
        {
        }

        protected override List<ProductGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_product_Result> spResult)
        {
            List<ProductGridModel> objProductDetailList = new List<ProductGridModel>();
            objProductDetailList = (from a in spResult
                                    select new ProductGridModel
                                    {
                                        ProductId = a.product_id,
                                        ProductTitle = a.product_title,
                                        PhotoBeginDate = a.photo_begin_dt,
                                        EffectiveDate = a.eff_dt,
                                        ExpirationDate = a.exp_dt,
                                        FamilyMpmNumber = a.family_mpm_number,
                                        ProductMpmNumber = a.product_mpm_number,
                                        IssueMpmNumber = a.issue_mpm_number,
                                        EpisodeNumber = a.episode_mpm_number,
                                        ParentId = a.parent_id,
                                        ChildId = a.child_id,
                                        TitleDescription = a.title_desc,
                                        Sort = a.sort,
                                        ExpiredIndex = a.expired_ind,
                                        MPMNumber = a.mpm_number
                                    }).ToList();
            return objProductDetailList;
        }
    }

    public class ProductSearchDetailRepository : GenericSPRepository<ProductDetailEntity, npc_sp_com_getprd_productsel_Result>, IProductSearchDetailRepository
    {
        public ProductSearchDetailRepository() : base(AdminProcNames.ProductDetailSearchRepository)
        {
        }

        protected override List<ProductDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_productsel_Result> spResult)
        {
            List<ProductDetailEntity> objProductDetailList = new List<ProductDetailEntity>();
            objProductDetailList = (from a in spResult
                                    select new ProductDetailEntity
                                    {
                                        ProductId = a.product_id,
                                        FormatedProductTypeCode = a.product_type_cd,
                                        ProductType = a.product_type,
                                        SeriesTypeCode = a.series_type_cd,
                                        SeriesType = a.series_type,
                                        JointVentureIndex = a.joint_venture_ind,
                                        CoProductionIndex = a.co_production_ind,
                                        GenreCode = a.genre_cd,
                                        ResidualsForecastIndex = a.residuals_forecast_ind,
                                        SeriesDescription = a.series_desc,
                                        SeasonDescription = a.season_desc,
                                        MadeForMarketCode = a.mfm_cd,
                                        MadeForDescription = a.mfm_cd + " - " + a.mfm_desc,
                                        EpisodeNumber = a.episode_nbr,
                                        ProductTitle = a.product_title,
                                        InitialReleaseToMarketCode = a.init_r2m_cd,
                                        InitialReleaseToMarket = a.init_r2m_cd + " - " + a.r2m_desc,
                                        InitialReleaseToMarketDate = a.init_release_dt,
                                        FormatedPhotoBeginDate = a.photo_begin_dt,
                                        FormatedPhotoEndDate = a.photo_end_dt,
                                        FormatedAnswerPrintDate = a.answer_print_dt,
                                        PickUpDate = a.pickup_dt,
                                        PerformanceTypeCode = a.performance_type_cd,
                                        Createdby = a.created_by,
                                        CreatedDate = a.created_dt,
                                        RevisedBy = a.revised_by,
                                        RevisedDate = a.revised_dt,
                                        ProductLengthType = a.product_length_type,
                                        PerformanceType = a.performance_type,
                                        GenreType = a.genre_type,
                                        JointDistributionIndex = a.joint_dist_ind,
                                        ResidualPaymentCode = a.res_pymt_resp_cd,
                                        FormatedEffectiveDate = a.eff_dt,
                                        FormatedExpirationDate = a.exp_dt,
                                        PPCNumber = a.picnbr,
                                        ReportDescription = a.rpt_desc,
                                        ParticipationEpisodeCount = a.part_episode_cnt,
                                        PackageEpisodeCount = a.package_episode_cnt,
                                        ResidualSignatoryText = a.res_signatory_txt,
                                        ResidualComments = a.res_comments,
                                        ProductLength = a.product_length,
                                        MediaType = a.media_type,
                                        SeriesPicNumber = a.series_picnbr,
                                        SeasonPicNumber = a.season_picnbr,
                                        EpisodePicNumber = a.episode_picnbr,
                                        Dramatic = a.dramatic,
                                        Active = a.Active,
                                        ShowTypeCd = a.show_type_cd,
                                        DefaultOverallBudgetAmount = a.default_overall_budget_amt,
                                        HistoricalNetworkRun = a.historical_network_run,
                                        ActiveMiniSeriesIndex = a.active_mini_series_ind,
                                        ProductTypeDescription = a.product_type_desc,
                                        MPMNumber = a.mpm_number,
                                        SetupCompleteIndex = a.setup_complete_ind,
                                        UsageActiveIndex = a.usage_active_ind,
                                        SeasonYear = a.season_yr,
                                        RunTimeOverride = a.run_time_override,
                                        ContractEpisodeCount = a.contract_episode_cnt,
                                        ContractEpisodeHours = a.contract_episode_hrs,
                                        ActualEpisodeCount = a.actual_episode_cnt,
                                        ActualEpisodeHours = a.actual_episode_hrs,
                                        ResidualObligation = a.res_obligation,
                                        SetupStartedIndex = a.setup_started_ind,
                                        DigitalFlag = a.digital_flag,
                                        ParticipationObligation = a.par_obligation,
                                        FreeWindowOverrideCode = a.free_win_override_cd,
                                        Currency = a.currency,
                                        Talent = a.talent,
                                        EidrNumber = a.eidr_number.ToString()
                                    }).ToList();
            return objProductDetailList;
        }
    }

    public class ProductSearchAdditionalDetailRepository : GenericSPRepository<ProductDetailEntity, npc_sp_com_getprd_productres_detail_Result>, IProductSearchAdditionalDetailRepository
    {
        public ProductSearchAdditionalDetailRepository() : base(AdminProcNames.ProductAdditionalDetailSearchRepository)
        {
        }

        protected override List<ProductDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_productres_detail_Result> spResult)
        {
            List<ProductDetailEntity> objProductDetailList = new List<ProductDetailEntity>();
            objProductDetailList = (from a in spResult
                                    select new ProductDetailEntity
                                    {
                                        Type = a.type,                                        
                                        DomesticTheatricalReleaseDate = a.dom_th_release_dt,
                                        ForeignTheatricalReleaseDate = a.foreign_th_release_dt,
                                        DomesticHighVideoReleaseDate = a.dom_hv_release_dt,
                                        ForeignHighVideoReleaseDate = a.foreign_hv_release_dt,
                                        PrincipalPhotography = a.principal_photography,                                       
                                        SeriesTitle = a.series_title,
                                        SeasonTitle = a.season_title,
                                        EpisodeTitle = a.episode_title,
                                        SeasonNumber = a.season_nbr,
                                        SeasonYear = a.season_year,
                                        Level = a.LEVEL,
                                        MadeForDescription = a.mfm_desc,
                                        Length = a.length,
                                        Genre = a.genre,
                                        ReportGroup = a.report_group,
                                        FullTitle = a.full_title,
                                        ProductType = a.product_type,
                                        EpisodeNumber = a.episode_nbr,
                                        TelecastDate = a.telecast_dt,
                                        EpisodeCount = a.episode_cnt,
                                        MediaType = a.media_type,
                                        PartEpisodeCount = a.part_episode_cnt,
                                        PerformanceType = a.performance_type ,
                                        MPMNumber = a.mpm_number,
                                        ProductTitle = a.product_title,
                                        FormatedEffectiveDate = a.eff_dt.ToString(),
                                        FormatedExpirationDate = a.exp_dt.ToString(),
                                        ProductId = a.product_id,
                                        StartYear = a.start_yr.ToString(),
                                        CoProductionIndex = a.co_production_ind,
                                        JointVentureIndex = a.joint_venture_ind,
                                        FormatedAnswerPrintDate = a.answer_print_dt.ToString(),
                                        PickUpDate = a.pickup_dt.ToString(),
                                        ResidualSignatoryText = a.res_signatory_txt,
                                        ShowTypeCd = a.show_type_cd,
                                        FormatedPhotoBeginDate = a.photo_begin_dt,
                                        TVIndicator = a.tv_ind.ToString(),
                                        EidrNumber = a.eidr_number.ToString()
                                    }).ToList();
            return objProductDetailList;
        }
    }
    public class ProductDetailUpdateRepository : GenericSPRepository<ProductDetailEntity, npc_sp_stg_getusr_search_Result>, IProductDetailUpdateRepository
    {
        public ProductDetailUpdateRepository() : base(AdminProcNames.ProductDetailUpdateRepository)
        {
        }
    }

    public class ProductGuildCompleteStatusRepository : GenericSPRepository<ProductGuildCompleteStatus, npc_sp_res_get_product_guild_completed_status_Result>, IProductGuildCompleteStatusRepository
    {
        public ProductGuildCompleteStatusRepository() : base(AdminProcNames.ProductGuildCompleteStatusRepository)
        {
        }

        protected override List<ProductGuildCompleteStatus> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_guild_completed_status_Result> spResult)
        {
            List<ProductGuildCompleteStatus> objProductGuildCompleteStatusList = new List<ProductGuildCompleteStatus>();
            objProductGuildCompleteStatusList = (from a in spResult
                                                 select new ProductGuildCompleteStatus
                                                 {
                                                     Status = a.status
                                                 }).ToList();
            return objProductGuildCompleteStatusList;
        }
    }

}