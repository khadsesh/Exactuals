using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class SetupStatusDetailRepository : GenericSPRepository<SetupStatusEntity, npc_sp_res_getset_statusSer_Result>, ISetupStatusDetailRepository
    {
        public SetupStatusDetailRepository() : base(ResProcNames.SetupStatusDetail)
        {
        }
        protected override List<SetupStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_statusSer_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStatusEntity
                    {
                        ProductId = a.product_id,
                        SeasonDesc = a.season_desc,
                        SeriesDesc = a.series_desc,
                        EpisodeNumber = a.episode_nbr,
                        ProductTitle = a.product_title,
                        MFMDesc = a.mfm_desc,
                        PhotoBeginDate = a.photo_begin_dt,
                        ProductType = a.product_type,
                        ShowType = a.show_type,
                        Obligation = a.res_obligation,
                        CoProductionIndicator = a.res_co_production_ind,
                        Priority = a.res_priority,
                        CoProductionWith = a.co_pod_with,
                        Comments = a.res_comments,
                        ConversionIndicator = a.res_conversion_ind,
                        PromoLaunchIndicator = a.res_promo_launch_ind,
                        LowActivityIndicator = a.res_low_activity_ind,
                        PreMktIndicator = a.res_pre_mkt_ind,
                        SAGIndicator = a.res_sag_ind,
                        AutoStat = a.auto_stat,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        Type = a.No_column_name1,
                        LowestLevelIndicator = a.lowest_level_ind,
                        ActiveEpisodes = a.active_episodes,
                        EpisodeDesc = a.epi_desc,
                        CoProdStkRoleId = a.res_co_prod_stk_role_id
                    }).ToList();
        }
    }

    public class SetupStatusListRepository : GenericSPRepository<SetupStatusGridModel, npc_sp_res_getset_statusser_obligation_Result>, ISetupStatusListRepository
    {
        public SetupStatusListRepository() : base(ResProcNames.SetupStatusList)
        {
        }
        protected override List<SetupStatusGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_statusser_obligation_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStatusGridModel
                    {
                        GuildCtr = a.guild_ctr,
                        GuildStkRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_name,
                        AutoStatus = a.auto_status,
                        LastCalcDate = a.last_calc,
                        CompleteDate = a.complete_dt,
                        ApplicableMinAmount = a.appl_min_amt,
                        PrimetimeBaseAmount = a.pt_base_amt,
                        AutoStat = a.auto_stat,
                        AutoStatus2 = a.No_column_name1,
                        Episodes = a.No_column_name2,
                        Level = a.lvl
                    }).ToList();
        }
    }

    public class SetupStatusAUDRepository : GenericSPRepository<SetupStatusEntity, npc_sp_res_updset_status_Result>, ISetupStatusAUDRepository
    {
        public SetupStatusAUDRepository() : base(ResProcNames.SetupStatusAUD) { }
    }

    public class SetupStatusGuildDetailRepository : GenericSPRepository<SetupStatusGuildDetailEntity, npc_sp_res_getset_statusser_oblig_guild_Result>, ISetupStatusGuildDetailRepository
    {
        public SetupStatusGuildDetailRepository() : base(ResProcNames.SetupStatusGuildDetail)
        {
        }
        protected override List<SetupStatusGuildDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_statusser_oblig_guild_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStatusGuildDetailEntity
                    {
                        VersionName = a.version_name,
                        ExpirationDate = a.No_column_name1,
                        EffectiveDate = a.No_column_name2,
                        Claim = a.res_claim,
                        PrePaid = a.res_pre_paid,
                        WGARoyalty = a.res_wga_royalty
                    }).ToList();
        }
    }
    public class SetupStatusGuildR2MDetailRepository : GenericSPRepository<SetupStatusGuildR2MEntity, npc_sp_res_getset_statusser_oblig_guildgridDtl_Result>, ISetupStatusGuildR2MDetailRepository
    {
        public SetupStatusGuildR2MDetailRepository() : base(ResProcNames.SetupStatusGuildR2MDetail)
        {
        }
        protected override List<SetupStatusGuildR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_statusser_oblig_guildgridDtl_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStatusGuildR2MEntity
                    {
                        R2MGroupCode = a.r2m_group_cd,
                        FormulaCode = a.formula_cd,
                        LastRevenueCalculated = a.No_column_name1,
                        LastRunCalculated = a.No_column_name2
                    }).ToList();
        }
    }

    public class SetupStatusNavigateProductRepository : GenericSPRepository<SetupStatusEntity, npc_sp_res_getprd_navigate_Result>, ISetupStatusNavigateProductRepository
    {
        public SetupStatusNavigateProductRepository() : base(ResProcNames.SetupStatusNavigateProduct)
        {
        }
        protected override List<SetupStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getprd_navigate_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStatusEntity
                    {
                        ProductId = a.No_column_name1 != null ? a.No_column_name1 : a.product_id,
                        ProductTitle = a.No_column_name2 != null ? a.No_column_name2 : a.product_title
                    }).ToList();
        }
    }

    public class SetupStatusGuildDetailUpdateRepository : GenericSPRepository<SetupStatusEntity, npc_sp_res_updset_status_guild_Result>, ISetupStatusGuildDetailUpdateRepository
    {
        public SetupStatusGuildDetailUpdateRepository() : base(ResProcNames.SetupStatusGuildDetailUpdate) { }
    }
}