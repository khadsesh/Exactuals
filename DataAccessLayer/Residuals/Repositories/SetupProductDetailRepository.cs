using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Item Hierarchy
    public class SetupProductDetailItemHierarchyListRepository : GenericSPRepository<SetupProductDetailItemHierarchyTreeModel, npc_sp_res_getSetTVPrd_ItmHierLst_net_Result>, ISetupProductDetailItemHierarchyListRepository
    {
        public SetupProductDetailItemHierarchyListRepository() : base(ResProcNames.SetupProductDetailItemHierList)
        {
        }

        protected override List<SetupProductDetailItemHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getSetTVPrd_ItmHierLst_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierarchyTreeModel
                    {
                        NodeId = a.child,
                        NodeParentId = a.parent,
                        NodeDescription = a.node_desc,
                        NodeLevelNumber = a.lvl,
                        NodeId1 = a.id.ToString(),
                        NodeType = a.node,
                        ProductId = a.product_id,
                        ExtraInfo = a.extra_info
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierIncExcDetailRepository : GenericSPRepository<SetupProductDetailItemHierIncExcEntity, npc_sp_res_getsetTVPrd_itemIncExcDetl_Result>, ISetupProductDetailItemHierIncExcDetailRepository
    {
        public SetupProductDetailItemHierIncExcDetailRepository() : base(ResProcNames.SetupProductDetailItemHierIncExcDetail)
        {
        }

        protected override List<SetupProductDetailItemHierIncExcEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getsetTVPrd_itemIncExcDetl_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierIncExcEntity
                    {
                        ExcludeId = a.exclude_id,
                        ExcludeIndicator = a.exclude_ind,
                        ExcludeDescription = a.exclude_desc,
                        ProductId = a.product_id,
                        ProductItemId = a.product_item_id,
                        MarketGroupCode = a.r2m_group_cd,
                        TerritoryCode = a.terr_cd,
                        TerritoryName = a.terr_nm,
                        FinancialSourceCode = a.source_cd,
                        DistChannelCode = a.dist_channel_id,
                        LabelCode = a.stg_label_cd,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        DataOriginDesc = a.data_origin_desc
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierIncExcAUDRepository : GenericSPRepository<SetupProductDetailItemHierIncExcEntity, npc_sp_res_updsetTVPrd_itemIncExcDetl_net_Result>, ISetupProductDetailItemHierIncExcAUDRepository
    {
        public SetupProductDetailItemHierIncExcAUDRepository() : base(ResProcNames.SetupProductDetailItemHierIncExcAUD, 13)
        {
        }

        protected override List<SetupProductDetailItemHierIncExcEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updsetTVPrd_itemIncExcDetl_net_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<SetupProductDetailItemHierIncExcEntity>();
        }
    }

    public class SetupProductDetailItemHierAdjustmentDetailRepository : GenericSPRepository<SetupProductDetailItemHierAdjustmentDetailEntity, npc_sp_res_getsetTVPrd_itemAdjDetl_Result>, ISetupProductDetailItemHierAdjustmentDetailRepository
    {
        public SetupProductDetailItemHierAdjustmentDetailRepository() : base(ResProcNames.SetupProductDetailItemHierAdjustmentDetail)
        {
        }

        protected override List<SetupProductDetailItemHierAdjustmentDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getsetTVPrd_itemAdjDetl_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierAdjustmentDetailEntity
                    {
                        ProductItemId = a.product_item_id,
                        DefItemId = a.def_item_id,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        R2mCode = a.r2m_cd,
                        TerritoryCode = a.terr_cd,
                        TerritoryName = a.terr_nm,
                        AdjustmentAmount = a.adj_amt,
                        AdjustmentPercent = a.adj_pct,
                        Comments = a.comments,
                        DistChannelId = a.dist_channel_id,
                        SourceCode = a.source_cd,
                        StgLabelCode = a.stg_label_cd,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        DataOriginDesc = a.data_origin_desc
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierAdjustmentAUDRepository : GenericSPRepository<SetupProductDetailItemHierAdjustmentDetailEntity, npc_sp_res_updsetTVPrd_itemAdjDetl_net_Result>, ISetupProductDetailItemHierAdjustmentAUDRepository
    {
        public SetupProductDetailItemHierAdjustmentAUDRepository() : base(ResProcNames.SetupProductDetailItemHierAdjustmentAUD, 17)
        {
        }
    }

    public class SetupProductDetailItemHierItemDetailRepository : GenericSPRepository<SetupProductDetailItemHierItemDetailEntity, npc_sp_res_getSetTVPrd_ItmHierItmDetl_Result>, ISetupProductDetailItemHierItemDetailRepository
    {
        public SetupProductDetailItemHierItemDetailRepository() : base(ResProcNames.SetupProductDetailItemHierItemDetail)
        {
        }

        protected override List<SetupProductDetailItemHierItemDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getSetTVPrd_ItmHierItmDetl_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierItemDetailEntity
                    {
                        ProductItemId = a.product_item_id,
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc,
                        EffectiveDateFormatted = a.No_column_name1,
                        ExpirationDateFormatted = a.No_column_name2,
                        DistPercent = a.dist_pct,
                        AnimationRulesIndicator = a.No_column_name3,
                        AnimationTemplateId = a.animation_template_id,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        DbLocationCode = a.db_location_cd
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierItemDetailAUDRepository : GenericSPRepository<SetupProductDetailItemHierItemDetailEntity, npc_sp_res_updSetTVPrd_ItmHierItmDetl_net_Result>, ISetupProductDetailItemHierItemDetailAUDRepository
    {
        public SetupProductDetailItemHierItemDetailAUDRepository() : base(ResProcNames.SetupProductDetailItemHierItemDetailAUD, 11)
        {
        }
    }

    public class SetupProductDetailItemHierDefinitionDetailRepository : GenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_getSetTVPrd_ItmHierItmDefDetl_Result>, ISetupProductDetailItemHierDefinitionDetailRepository
    {
        public SetupProductDetailItemHierDefinitionDetailRepository() : base(ResProcNames.SetupProductDetailItemHierDefinitionDetail)
        {
        }

        protected override List<SetupProductDetailItemHierDefinitionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getSetTVPrd_ItmHierItmDefDetl_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierDefinitionEntity
                    {
                        ItemTypeIndicator = a.No_column_name1,
                        DistPercentage = a.dist_pct,
                        DefItemCode = a.def_item_cd
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierDefinitionTreeRepository : GenericSPRepository<SetupProductDetailItemHierDefinitionTreeModel, npc_sp_res_getSetTVPrd_ItmHierGlItmLst_Result>, ISetupProductDetailItemHierDefinitionTreeRepository
    {
        public SetupProductDetailItemHierDefinitionTreeRepository() : base(ResProcNames.SetupProductDetailItemHierDefinitionTree)
        {
        }

        protected override List<SetupProductDetailItemHierDefinitionTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getSetTVPrd_ItmHierGlItmLst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierDefinitionTreeModel
                    {
                        NodeId = a.child_key,
                        NodeParentId = a.parent_key,
                        NodeDescription = a.No_column_name1,
                        NodeLevelNumber = a.lvl,
                        NodeId1 = a.child_key
                    }).ToList();
        }
    }

    public class SetupProductDetailItemHierDefinitionListRepository : GenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_getsetTVPrd_itemlst_Result>, ISetupProductDetailItemHierDefinitionListRepository
    {
        public SetupProductDetailItemHierDefinitionListRepository() : base(ResProcNames.SetupProductDetailItemHierDefinitionList)
        {
        }

        protected override List<SetupProductDetailItemHierDefinitionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getsetTVPrd_itemlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierDefinitionEntity
                    {
                        ProductItemId = a.product_item_id,
                        Selection = a.sel,
                        ItemCodeList = a.item_cd,
                        ItemDescription = a.item_desc
                    }).ToList();
        }
    }


    public class SetupProductDetailItemHierDefinitionAUDRepository : GenericSPRepository<SetupProductDetailItemHierDefinitionEntity, npc_sp_res_updSetTVPrd_ItmHierItmDefDetl_Result>, ISetupProductDetailItemHierDefinitionAUDRepository
    {
        public SetupProductDetailItemHierDefinitionAUDRepository() : base(ResProcNames.SetupProductDetailItemHierDefinitionAUD)
        {
        }
    }

    public class SetupProductDetailItemHierProductVerionAUDRepository : GenericSPRepository<SetupProductDetailItemHierarchyEntity, npc_sp_res_updSetTVPrd_ItmHierProdVersion_net_Result>, ISetupProductDetailItemHierProductVerionAUDRepository
    {
        public SetupProductDetailItemHierProductVerionAUDRepository() : base(ResProcNames.SetupProductDetailItemHierProductVerionAUD)
        {
        }
    }

    public class SetupProductDetailItemHierCopyProductDetailRepository : GenericSPRepository<SetupProductDetailItemHierCopyProductEntity, npc_sp_res_getSetTVPrd_ItmHierCopyPrdLst_Result>, ISetupProductDetailItemHierCopyProductDetailRepository
    {
        public SetupProductDetailItemHierCopyProductDetailRepository() : base(ResProcNames.SetupProductDetailItemHierCopyProductDetail, true) { }

        protected override List<SetupProductDetailItemHierCopyProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getSetTVPrd_ItmHierCopyPrdLst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailItemHierCopyProductEntity
                    {
                        ProductId = a.product_id,
                        Val = a.val,
                        ProductTitle = a.product_title_1,
                        ProductTitle1 = a.product_title_2
                    }).ToList();
        }
    }


    public class SetupProductDetailItemHierCopyProductAUDRepository : GenericSPRepository<SetupProductDetailItemHierCopyProductEntity, npc_sp_res_updSetTVPrd_ItmHierCopyProd_Result>, ISetupProductDetailItemHierCopyProductAUDRepository
    {
        public SetupProductDetailItemHierCopyProductAUDRepository() : base(ResProcNames.SetupProductDetailItemHierCopyProductAUD)
        {
        }
    }
    #endregion

    #region Setup Multiple Product List
    public class SetupProductDetailMultiProdListRepository : GenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_getset_multiple_product_rel_Result>, ISetupProductDetailMultiProdListRepository
    {
        public SetupProductDetailMultiProdListRepository() : base(ResProcNames.SetupProductDetailMultiProdList) { }

        protected override List<SetupProductDetailMultiProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_multiple_product_rel_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailMultiProductEntity
                    {
                        MultipleProductId = a.product_multiple_id,
                        Status = a.status,
                        MPMNumber = a.mpm_number,
                        ProductTitle = a.product_title,
                        AllocationPercentage = a.Allocation_Percentage
                    }).ToList();
        }
    }

    public class SetupProductDetailMultiProdDetailRepository : GenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_get_multiple_product_detail_Result>, ISetupProductDetailMultiProdDetailRepository
    {
        public SetupProductDetailMultiProdDetailRepository() : base(ResProcNames.SetupProductDetailMultiProdDetail) { }

        protected override List<SetupProductDetailMultiProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_multiple_product_detail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailMultiProductEntity
                    {
                        MultipleProductId = a.product_multiple_id,
                        ProductId = a.product_id,
                        ReportProductId = a.report_product_id,
                        ProductTitle = a.productName,
                        AllocationPercentageFormatted = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupProductDetailMultiProdAUDRepository : GenericSPRepository<SetupProductDetailMultiProductEntity, npc_sp_res_getset_multiple_product_alloc_Result>, ISetupProductDetailMultiProdAUDRepository
    {
        public SetupProductDetailMultiProdAUDRepository() : base(ResProcNames.SetupProductDetailMultiProdAUD) { }
        protected override List<SetupProductDetailMultiProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_multiple_product_alloc_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailMultiProductEntity
                    {
                        ProductId = a.product_id,
                        TotalAllocation = a.totalAllocation,
                        ProductTitle = a.childProductTitle,
                        ReportProductId = a.report_product_id
                    }).ToList();
        }
    }
    #endregion

    #region Product Detail
    public class ProductSearchDetailRepository : GenericSPRepository<ProductDetailEntity, DataAccessLayer.Admin.DBEntities.npc_sp_com_getprd_productsel_Result>, IProductSearchDetailRepository
    {
        public ProductSearchDetailRepository() : base(DataAccessLayer.Admin.AdminProcNames.ProductDetailSearchRepository)
        {
        }

        protected override List<ProductDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<DataAccessLayer.Admin.DBEntities.npc_sp_com_getprd_productsel_Result> spResult)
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
                                        RevenueAllocationIndicator = a.revenue_allocation_ind,
                                        Preparer = a.preparer,
                                        RssTitleId = a.rss_title_id,
                                        RssProdNo = a.rss_prod_no,
                                        MadeFor = a.mfm_desc,
                                        NewMediaProduction = a.new_media_production,
                                        EidrNumber = a.eidr_number.ToString()
                                    }).ToList();
            return objProductDetailList;
        }
    }
    public class ProductDetailStreamingDateRepository : GenericSPRepository<ProductDetailEntity, npc_sp_res_getset_prod_streamingdate_Result>, IProductDetailStreamingDateRepository
    {
        public ProductDetailStreamingDateRepository() : base(ResProcNames.ProductDetailStreamingDate)
        {
        }
        protected override List<ProductDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prod_streamingdate_Result> spResult)
        {
            return (from a in spResult
                    select new ProductDetailEntity
                    {
                        FreeStreamingWinDate = a.free_streaming_win_dt,
                        FirstWinStartDate = a.first_win_start_dt,
                        SecWinStartDate = a.sec_win_start_dt,
                        Comments = a.res_comments,
                        PhotoBeginDt = a.photo_begin_dt,
                        FreeIndicator = a.free_ind,
                        FirstWinIndicator = a.first_win_ind,
                        SecWinIndicator = a.sec_win_ind
                    }).ToList();
        }
    }

    public class ProductDetailAUDRepository : GenericSPRepository<ProductDetailEntity, npc_sp_res_updprd_detail_Result>, IProductDetailAUDRepository
    {
        public ProductDetailAUDRepository() : base(ResProcNames.ProductDetailAUD)
        {
        }
    }

    public class ProductDetailStreamingDateAUDRepository : GenericSPRepository<ProductDetailEntity, npc_sp_res_updprd_streaming_dt_Result>, IProductDetailStreamingDateAUDRepository
    {
        public ProductDetailStreamingDateAUDRepository() : base(ResProcNames.ProductDetailStreamingDateAUD)
        {
        }
    }

    public class ProductDetailAllocationExcludesListRepository : GenericSPRepository<ProductDetailAllocationExcludesEntity, npc_sp_res_getset_proddetail_alloc_excludes_Result>, IProductDetailAllocationExcludesListRepository
    {
        public ProductDetailAllocationExcludesListRepository() : base(ResProcNames.ProductDetailAllocationExcludesList)
        {
        }
        protected override List<ProductDetailAllocationExcludesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_proddetail_alloc_excludes_Result> spResult)
        {
            return (from a in spResult
                    select new ProductDetailAllocationExcludesEntity
                    {
                        ExcludeIndicator = a.exclude_ind,
                        R2mCode = a.r2m_cd,
                        R2mDescription = a.r2m_desc,
                    }).ToList();
        }
    }
    #endregion

    #region Revenue Allocation
    public class SetupProductDetailRevAllocationListRepository : GenericSPRepository<SetupProductDetailRevAllocationEntity, npc_sp_res_get_revenue_allocation_indicator_Result>, ISetupProductDetailRevAllocationListRepository
    {
        public SetupProductDetailRevAllocationListRepository() : base(ResProcNames.RevenueAllocationList)
        {
        }
        protected override List<SetupProductDetailRevAllocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_revenue_allocation_indicator_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailRevAllocationEntity
                    {
                        RevenueAllocationIndicator = a.revenue_allocation_ind,
                        ProductId = a.product_id,
                        IssueMpmNumber = a.issue_mpm_number,
                        FamilyTitle = a.Family_Title,
                        ProductTitle = a.Product_Title,
                        IssueTitle = a.Issue_Title
                    }).ToList();
        }
    }

    public class SetupProductDetailRevAllocationAUDRepository : GenericSPRepository<SetupProductDetailRevAllocationEntity, npc_sp_res_upd_revenue_allocation_indicator_Result>, ISetupProductDetailRevAllocationAUDRepository
    {
        public SetupProductDetailRevAllocationAUDRepository() : base(ResProcNames.RevenueAllocationAUD, SPParamType.Structured, 0)
        {
        }
    }
    #endregion

    #region Streaming Dates
    public class SetupProductDetailStreamingDatesListRepository : GenericSPRepository<SetupProductDetailStreamingDatesEntity, npc_sp_res_getavail_streaming_dates_list_Result>, ISetupProductDetailStreamingDatesListRepository
    {
        public SetupProductDetailStreamingDatesListRepository() : base(ResProcNames.StreamingDatesList)
        {
        }

        protected override List<SetupProductDetailStreamingDatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getavail_streaming_dates_list_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDetailStreamingDatesEntity
                    {
                        ProductId = a.product_id,
                        SeriesTitle = a.series_title,
                        SeasonTitle = a.season_title,
                        EpisodeTitle = a.episode_title,
                        MPMNumber = a.mpm_number,
                        InitialBroadcastDate = a.initial_broadcast_date,
                        EarliestStreamingDateForIssue = a.earliest_streaming_date_for_issue,
                        GuildStkRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_name,
                        R2mGroupCode = a.r2m_group_cd,
                        R2mCode = a.r2m_cd,
                        FreeWindowDays = a.free_window_days,
                        DueDate = a.due_date,
                        WindowNumber = a.window_nbr,
                        StreamingWindowDateFrom = a.streaming_window_date_from,
                        StreamingWindowDateTo = a.streaming_window_date_to,
                        NumberOfMonths = a.nbr_of_months,
                        NumberOfWeeks = a.nbr_of_weeks,
                        NumberOfWeeksActual = a.nbr_of_weeks_actual,
                        WindowProrationPercent = a.window_proration_pct,
                        EarliestPossibleFreeStreamingWindowStart = a.earliest_possible_free_streaming_window_start,
                        LatestPossibleFreeStreamingWindowEnd = a.latest_possible_free_streaming_window_end,
                        FreeStreamingWindowFrom = a.free_streaming_window_from,
                        FreeStreamingWindowTo = a.free_streaming_window_to,
                        FirstAvailablePaidStreamingWindowDate = a.first_available_paid_streaming_window_date,
                        LastAvailablePaidStreamingWindowDate = a.last_available_paid_streaming_window_date,
                        FirstNonFreeStreamingDate = a.first_non_free_streaming_date
                    }).ToList();
        }
    }
    #endregion

    #region Guild / Contract Setup
    public class SetupProductGuildContractSetupPercentageMgrRepository : GenericSPRepository<GuildContractSetupPercentageEntity, npc_sp_res_getset_prodcontractguild_pctdetail_mgr_Result>, ISetupProductGuildContractSetupPercentageMgrRepository
    {
        public SetupProductGuildContractSetupPercentageMgrRepository() : base(ResProcNames.SetupProductGuildContractSetupPercentageMgrList)
        {
        }
        int i = 0;
        protected override List<GuildContractSetupPercentageEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodcontractguild_pctdetail_mgr_Result> spResult)
        {
            return (from a in spResult
                    select new GuildContractSetupPercentageEntity
                    {
                        MyIndex = i++,
                        LockIncludeIndicator = a.lock_include_ind,
                        Sequence = a.seq,
                        StakeholderRoleId = a.stk_role_id,
                        GuildName = a.guild_nm,
                        IncludeIndicator = a.include_ind,
                        GuildPercent = a.guild_pct,
                        SetupCompleteDate = a.setup_complete_dt,
                        ContractVersionId = a.contract_version_id,
                        CurrentDate = a.current_date,
                        NoObligationIndicator = a.no_obligation_ind,
                        CompleteIndicator = a.setup_complete_dt != null
                    }).ToList();
        }
    }

    public class SetupProductGuildContractSetupPercentagePrepRepository : GenericSPRepository<GuildContractSetupPercentageEntity, npc_sp_res_getset_prodcontractguild_pctdetail_prep_Result>, ISetupProductGuildContractSetupPercentagePrepRepository
    {
        public SetupProductGuildContractSetupPercentagePrepRepository() : base(ResProcNames.SetupProductGuildContractSetupPercentagePrepList)
        {
        }
        int i = 0;
        protected override List<GuildContractSetupPercentageEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodcontractguild_pctdetail_prep_Result> spResult)
        {
            return (from a in spResult
                    select new GuildContractSetupPercentageEntity
                    {
                        MyIndex = i++,
                        LockIncludeIndicator = a.lock_include_ind,
                        Sequence = a.seq,
                        StakeholderRoleId = a.stk_role_id,
                        GuildName = a.guild_nm,
                        IncludeIndicator = a.include_ind,
                        GuildPercent = a.guild_pct,
                        SetupCompleteDate = a.setup_complete_dt,
                        ContractVersionId = a.contract_version_id,
                        LockVersionDDLB = a.lock_version_ddlb,
                        NoObligationIndicator = a.no_obligation_ind
                    }).ToList();
        }
    }

    public class SetupProductGuildContractSetupCalculationRepository : GenericSPRepository<GuildContractSetupCalculationEntity, npc_sp_res_getset_proddetail_calc_overrides_Result>, ISetupProductGuildContractSetupCalculationRepository
    {
        public SetupProductGuildContractSetupCalculationRepository() : base(ResProcNames.SetupProductGuildContractSetupCalculationList)
        {
        }
        int i = 0;
        protected override List<GuildContractSetupCalculationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_proddetail_calc_overrides_Result> spResult)
        {
            return (from a in spResult
                    select new GuildContractSetupCalculationEntity
                    {
                        MyIndex = i++,
                        ContractMarketId = a.contract_market_id,
                        GroupId = a.group_id,
                        ActualDefault = a.actual_default,
                        OverrideDefault = a.override_default,
                        Guild = a.guild,
                        R2MGroupDescription = a.r2m_group_desc,
                        ProductLength = a.product_length,
                        ResultingDefault = a.resulting_default == "1" ? true : false,
                        DoNotPayIndicator = a.do_not_pay_ind == "1" ? true : false,
                        FormulaCode = a.formula_cd,
                        FormulaDescription = a.formula_desc,
                        MarketComment = a.market_comment
                    }).ToList();
        }
    }


    public class SetupProductGuildContractSetupGuildStatusRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_validate_product_guilds_total_Result>, ISetupProductGuildContractSetupGuildStatusRepository
    {
        public SetupProductGuildContractSetupGuildStatusRepository() : base(ResProcNames.SetupProductGuildContractSetupGuildStatus, 1)
        {
        }
    }

    public class SetupProductGuildContractSetupCalculationStatusRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_get_product_calc_status_Result>, ISetupProductGuildContractSetupCalculationStatusRepository
    {
        public SetupProductGuildContractSetupCalculationStatusRepository() : base(ResProcNames.SetupProductGuildContractSetupCalculationStatus)
        {
        }

        protected override List<SetupProductGuildContractSetupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_calc_status_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductGuildContractSetupEntity
                    {
                        Status = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupProductGuildContractSetupR2MStatusRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_check_guild_r2m_status_Result>, ISetupProductGuildContractSetupR2MStatusRepository
    {
        public SetupProductGuildContractSetupR2MStatusRepository() : base(ResProcNames.SetupProductGuildContractSetupR2MStatus, 1)
        {
        }
    }

    public class SetupProductGuildContractSetupWorkingTableStatusRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_get_product_talent_list_working_table_guild_status_Result>, ISetupProductGuildContractSetupWorkingTableStatusRepository
    {
        public SetupProductGuildContractSetupWorkingTableStatusRepository() : base(ResProcNames.SetupProductGuildContractSetupWorkingTableStatus)
        {
        }

        protected override List<SetupProductGuildContractSetupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_talent_list_working_table_guild_status_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductGuildContractSetupEntity
                    {
                        Status = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupProductGuildContractSetupUpdatePercentageMgrRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_updset_prodcontractguild_pctdetail_mgr_Result>, ISetupProductGuildContractSetupUpdatePercentageMgrRepository
    {
        public SetupProductGuildContractSetupUpdatePercentageMgrRepository() : base(ResProcNames.SetupProductGuildContractSetupUpdatePercentageMgr)
        {
        }
    }

    public class SetupProductGuildContractSetupUpdatePercentagePrepRepository : GenericSPRepository<SetupProductGuildContractSetupEntity, npc_sp_res_updset_prodcontractguild_pctdetail_prep_Result>, ISetupProductGuildContractSetupUpdatePercentagePrepRepository
    {
        public SetupProductGuildContractSetupUpdatePercentagePrepRepository() : base(ResProcNames.SetupProductGuildContractSetupUpdatePercentagePrep)
        {
        }
    }
    #endregion

    #region Copy Setup
    public class SetupProductCopySetupGuildListRepository : GenericSPRepository<SetupProductCopySetupGuildEntity, npc_sp_res_getset_prodepisodecopy_guildlst_Result>, ISetupProductCopySetupGuildListRepository
    {
        public SetupProductCopySetupGuildListRepository() : base(ResProcNames.SetupProductCopySetupGuildList)
        {
        }

        protected override List<SetupProductCopySetupGuildEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodepisodecopy_guildlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductCopySetupGuildEntity
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractDescription = a.contract_desc,
                        Sequence = a.seq,
                        VersionName = a.version_name,
                        GselectedIndicator = a.selected_ind,
                        GuildStkRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_nm,
                        SpecialAgreementIndicator = a.special_agreement_ind
                    }).ToList();
        }
    }

    public class SetupProductCopySetupEpisodeListRepository : GenericSPRepository<SetupProductCopySetupEpisodeEntity, npc_sp_res_getset_prodepisodecopy_episodelst_Result>, ISetupProductCopySetupEpisodeListRepository
    {
        public SetupProductCopySetupEpisodeListRepository() : base(ResProcNames.SetupProductCopySetupEpisodeList)
        {
        }

        protected override List<SetupProductCopySetupEpisodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodepisodecopy_episodelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductCopySetupEpisodeEntity
                    {
                        EselectedIndicator = a.selected_ind,
                        ProductId = a.product_id,
                        EpisodeNumber = a.episode_nbr,
                        SeasonTitle = a.season_title,
                        EpisodeTitle = a.episode_title,
                        Type = a.type,
                        PhotoBeginDate = a.photo_begin_dt
                    }).ToList();
        }
    }

    public class SetupProductCopySetupAUDRepository : GenericSPRepository<SetupProductCopySetupEntity, npc_sp_res_updset_prod_episodecopy_Result>, ISetupProductCopySetupAUDRepository
    {
        public SetupProductCopySetupAUDRepository() : base(ResProcNames.SetupProductCopySetupAUD, true)
        {
        }

        protected override List<SetupProductCopySetupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updset_prod_episodecopy_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductCopySetupEntity
                    {
                        ProductTitle = a.product_title,
                        Guild = a.product_title != null ? a.corporate_nm : a.guild,
                        Status = a.product_title != null ? a.type_1 : a.msg,
                        Type = a.type
                    }).ToList();
        }
    }
    #endregion

    #region Season - View Episodes
    public class SetupProductViewEpisodeListRepository : GenericSPRepository<SetupProductViewEpisodeEntity, npc_sp_res_getset_prodepisodelst_Result>, ISetupProductViewEpisodeListRepository
    {
        public SetupProductViewEpisodeListRepository() : base(ResProcNames.SetupProductViewEpisodeList, true)
        {
        }

        protected override List<SetupProductViewEpisodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodepisodelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductViewEpisodeEntity
                    {
                        ProductId = a.product_id,
                        SeriesSearchIndicator = a.series_srch_ind,
                        ProductTitle = a.product_title,
                        EpisodeProductId = a.episode_product_id,
                        LevelIndicator = a.level_ind,
                        PlaceHolder1 = a.place_holder1,
                        PlaceHolder2 = a.place_holder2,
                        PlaceHolder3 = a.place_holder3,
                        PlaceHolder4 = a.place_holder4,
                        PlaceHolder5 = a.place_holder5,
                        Sort = a.sort,
                        SeasonProductTitle = a.season_product_title,
                        MPMNumber = a.mpm_number,
                        EpisodeProductTitle = a.episode_product_title,
                        ActiveIndicator = a.active_ind == 1 ? "Y" : "N",
                        RevenueAllocationIndicator = a.revenue_allocation_ind == 1 ? "Y" : "N",
                        AllocationExcludeIndicator = a.allocation_exclude_ind == 1 ? "Y" : "N",
                        TimeSlot = a.time_slot,
                        TimeSlotOverride = a.time_slot_override,
                        MediaType = a.media_type,
                        ShowType = a.show_type,
                        DramaticIndicator = a.dramatic_ind == 1 ? "Y" : "N",
                        ActiveMiniSeriesIndicator = a.active_mini_series_ind == 1 ? "Y" : "N",
                        Analyst = a.analyst,
                        DefaultOverallBudgetAmount = a.default_overall_budget_amt,
                        ReportDescription = a.rpt_desc,
                        SignatoryText = a.res_signatory_txt,
                        MFMDescription = a.mfm_desc,
                        UPDNumber = a.updnbr,
                        ProductType = a.product_type,
                        PhotoBeginDate = a.photo_begin_dt,
                        Comments = a.res_comments
                    }).ToList();
        }
    }
    #endregion

    #region Season - Complete
    public class SetupProductSeasonCompleteRepository : GenericSPRepository<SetupProductSeasonEntity, npc_sp_res_updprd_talcomplete_Result>, ISetupProductSeasonCompleteRepository
    {
        public SetupProductSeasonCompleteRepository() : base(ResProcNames.SetupProductSeasonComplete) { }
    }
    #endregion

    #region Talent Delete
    public class SetupProductDeleteTalenAUDRepository : GenericSPRepository<SetupProductDeleteTalentEntity, npc_sp_res_updprd_taldelete_Result>, ISetupProductDeleteTalenAUDRepository
    {
        public SetupProductDeleteTalenAUDRepository() : base(ResProcNames.SetupProductDeleteTalentAUD)
        {
        }

        protected override List<SetupProductDeleteTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updprd_taldelete_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductDeleteTalentEntity
                    {
                        ProductId = a.product_id,
                        Union = a.guild_name,
                        TalentName = a.talent_name,
                        PayeeName = a.payee_name,
                        PayeeEmpId = a.payee_empl_id,
                        Status = a.del_status,
                        DeleteMessage = a.del_status == "0" ? a.del_message : "Delete Successful.",
                    }).ToList();
        }
    }
    #endregion
}