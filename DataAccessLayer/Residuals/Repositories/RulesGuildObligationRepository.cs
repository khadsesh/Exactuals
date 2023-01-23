using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class RulesGuildObligationContractHierRepository : GenericSPRepository<RulesGuildObligationContractHierTreeModel, npc_sp_res_getcon_conhierlst_Result>, IRulesGuildObligationContractHierRepository
    {
        public RulesGuildObligationContractHierRepository() : base(ResProcNames.RulesGuildObligationContractHier)
        {
        }

        protected override List<RulesGuildObligationContractHierTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_conhierlst_Result> spResult)
        {
            List<RulesGuildObligationContractHierTreeModel> RulesObligationContractHierEntityList = new List<RulesGuildObligationContractHierTreeModel>();
            RulesObligationContractHierEntityList = (from a in spResult
                                                     select new RulesGuildObligationContractHierTreeModel
                                                     {
                                                         NodeId = a.child,
                                                         NodeParentId = a.parent,
                                                         NodeDescription = a.row_desc,
                                                         NodeType = a.flag,
                                                         GuildStkRoleId = a.guild_stk_role_id,
                                                         VersionNameId = a.version_name_id,
                                                         ContractVersionId = a.contract_version_id,
                                                         NodeLevelNumber = a.lvl,
                                                         NodeLevelNumber2 = a.lvl2,
                                                         NodeLevelNumber3 = a.lvl3,
                                                         NodeId1 = a.contract_id.ToString(),
                                                     }).ToList();
            return RulesObligationContractHierEntityList;
        }
    }

    public class ResidualContractHeaderRepository : GenericSPRepository<ResidualContractHeaderEntity, npc_sp_res_getcon_conheader_Result>, IResidualContractHeaderRepository
    {
        public ResidualContractHeaderRepository() : base(ResProcNames.RulesGuildHeaderDetail)
        {
        }

        protected override List<ResidualContractHeaderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_conheader_Result> spResult)
        {
            List<ResidualContractHeaderEntity> entityList = new List<ResidualContractHeaderEntity>();
            entityList = (from a in spResult
                          select new ResidualContractHeaderEntity
                          {
                              GuildName = a.guild_name,
                              VersionName = a.version_name,
                              VersionEffDate = a.version_eff_dt,
                              VersionExpDate = a.version_exp_dt,
                              AirReleaseEffDate = a.air_release_eff_dt,
                              AllocationType = a.allocation_type
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationCalculationMatrixRepository : GenericSPRepository<RulesGuildObligationCalculationMatrixEntity, npc_sp_res_getcon_gldoblmfmcalclst_Result>, IRulesGuildObligationCalculationMatrixRepository
    {
        public RulesGuildObligationCalculationMatrixRepository() : base(ResProcNames.RulesGuildObligationCalculationMatrix)
        {
        }

        protected override List<RulesGuildObligationCalculationMatrixEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblmfmcalclst_Result> spResult)
        {
            List<RulesGuildObligationCalculationMatrixEntity> entityList = new List<RulesGuildObligationCalculationMatrixEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationCalculationMatrixEntity
                          {
                              ContractMarketId = a.contract_market_id,
                              R2MGroupDesc = a.r2m_group_desc,
                              FormulaDesc = a.formula_desc,
                              DefaultIndicator = a.default_ind,
                              DefaultIndicatorFormatted = a.default_ind == "1" ? "Y" : "N",
                              LengthFormula = a.length_formula,
                              HighBudgetIndicator = a.high_budget_ind,
                              MarketMatrixId = a.market_matrix_id
                          }).ToList();
            return entityList;
        }
    }

    #region Obligation details
    public class RulesGuildObligationDetailSelRepository : GenericSPRepository<RulesGuildObligationDetailSelEntity, npc_sp_res_getcon_gldobldtlsel_Result>, IRulesGuildObligationDetailSelRepository
    {
        public RulesGuildObligationDetailSelRepository() : base(ResProcNames.RulesGuildObligationDetailsSel)
        {
        }

        protected override List<RulesGuildObligationDetailSelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldobldtlsel_Result> spResult)
        {
            List<RulesGuildObligationDetailSelEntity> entityList = new List<RulesGuildObligationDetailSelEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationDetailSelEntity
                          {
                              FormulaDesc = a.formula_desc,
                              LengthFormula = a.length_formula,
                              PensionIndicator = a.pension_ind,
                              InclusiveIndicator = a.inclusive_ind,
                              AggMktIndicator = a.agg_mkt_ind,
                              MarketComment = a.market_comment,
                              FormulaCode = a.formula_cd,
                              HighBudgetCode = a.high_budget_cd,
                              ItemCode = a.item_cd,
                              DramaticIndicator = a.dramatic_ind,
                              DefaultIndicator = a.default_ind,
                              ApprovedIndicator = a.approved_ind
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationDetailRepository : GenericSPRepository<RulesGuildObligationDetailEntity, npc_sp_res_getcon_gldobldtl_Result>, IRulesGuildObligationDetailRepository
    {
        public RulesGuildObligationDetailRepository() : base(ResProcNames.RulesGuildObligationDetail)
        {
        }

        protected override List<RulesGuildObligationDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldobldtl_Result> spResult)
        {
            List<RulesGuildObligationDetailEntity> entityList = new List<RulesGuildObligationDetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationDetailEntity
                          {
                              MarketMatrixId = a.market_matrix_id,
                              CalcTypeCode = a.calc_type_cd,
                              FormulaCode = a.formula_cd,
                              PensionIndicator = a.pension_ind,
                              InclusiveIndicator = a.inclusive_ind,
                              AggMktIndicator = a.agg_mkt_ind,
                              MarketComment = a.market_comment,
                              R2MGroupDesc = a.r2m_group_desc,
                              LengthFomula = a.length_fomula,
                              FormulaDesc = a.formula_desc,
                              PCTApplToOverage = a.pct_appl_to_overage,
                              OneHourCeilingPCT = a.onehour_ceiling_pct,
                              OneHourFloorPCT = a.onehour_floor_pct,
                              OneHourDenominatorAmt = a.onehour_denominator_amt,
                              LongformCeilingPCT = a.longform_ceiling_pct,
                              LongformFloorPCT = a.longform_floor_pct,
                              LongformDenominatorAmt = a.longform_denominator_amt,
                              Le30Denominator = a.le30_denominator,
                              Gt30Denominator = a.gt30_denominator,
                              RunPlateau = a.run_plateau,
                              YearsAfterAirDate = a.years_after_air_dt,
                              DeductibleUnitNumber = a.deductible_unit_nbr,
                              DeductibleRunNumber = a.deductible_run_nbr,
                              OffCameraAnnouncerPCT = a.off_camera_announcer_pct,
                              UnitPlateau = a.unit_plateau,
                              ObligationPCT = a.obligation_pct,
                              HitchcockPCTOfApplMin = a.hitchcock_pct_of_appl_min,
                              SubscriberRate1 = a.subscriber_rate_1,
                              SubscriberRate2 = a.subscriber_rate_2,
                              SubscriberRate3 = a.subscriber_rate_3,
                              SubscriberRate4 = a.subscriber_rate_4,
                              PlateauPCThigh = a.plateau_pct_high,
                              PlateauPCTlow = a.plateau_pct_low,
                              TerrTemplateId = a.terr_template_id,
                              HighBudgetCode = a.high_budget_cd,
                              ProductItemId = a.product_item_id,
                              RevenueItemId = a.revenue_item_id,
                              DramaticIndicator = a.dramatic_ind,
                              DefaultIndicator = a.default_ind,
                              DramaticPCT = a.dramatic_pct,
                              NondramaticPCT = a.non_dramatic_pct,
                              ThresholdRunNumber = a.threshold_run_nbr,
                              ThresholdEpisodeNumber = a.threshold_episode_nbr,
                              OffCameraTalentRoleId = a.off_camera_talent_role_id,
                              SubscriberCount = a.subscriber_count,
                              DiscountOverSubcnt = a.discount_over_sub_cnt,
                              DiscountUnderSubcnt = a.discount_under_sub_cnt,
                              RevenuePCT = a.revenue_pct,
                              HighBudgetAmt = a.high_budget_amt,
                              ProductLengthThreshold = a.product_length_threshold,
                              DeductiblEBFItemId = a.deductible_bf_item_id,
                              DownloadUnitItemId = a.download_unit_item_id,
                              ApprovedIndicator = a.approved_ind
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationCopyRepository : GenericSPRepository<RulesGuildObligationCopyEntity, npc_sp_res_updcon_gldoblmfmcopy_Result>, IRulesGuildObligationCopyRepository
    {
        public RulesGuildObligationCopyRepository() : base(ResProcNames.RulesGuildObligationCopy)
        {
        }
    }

    public class RulesGuildObligationDetailAUDRepository : GenericSPRepository<RulesGuildObligationDetailEntity, npc_sp_res_updcon_gldobldtl_Result>, IRulesGuildObligationDetailAUDRepository
    {
        public RulesGuildObligationDetailAUDRepository() : base(ResProcNames.RulesGuildObligationDetailAUD)
        {
        }

        protected override List<RulesGuildObligationDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updcon_gldobldtl_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].new_contract_market_id : null;
            return new List<RulesGuildObligationDetailEntity>();
        }
    }
    #endregion

    #region RES02
    public class RulesGuildObligationRES02Repository : GenericSPRepository<RulesGuildObligationRES02DtlEntity, npc_sp_res_getcon_gldoblRES02dtl_Result>, IRulesGuildObligationRES02Repository
    {
        public RulesGuildObligationRES02Repository() : base(ResProcNames.RulesGuildObligationRES02)
        {
        }

        protected override List<RulesGuildObligationRES02DtlEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES02dtl_Result> spResult)
        {
            List<RulesGuildObligationRES02DtlEntity> entityList = new List<RulesGuildObligationRES02DtlEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES02DtlEntity
                          {
                              BeginAmount = a.begin_amt != null ? a.begin_amt : Convert.ToDecimal(0.00),
                              EndAmount = a.end_amt != null ? a.end_amt : Convert.ToDecimal(0.00),
                              IncrementalAmount = a.incremental_amt != null ? a.incremental_amt : Convert.ToDecimal(0.00),
                              ApplMinPCT = a.appl_min_pct,
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES02BaseDetailRepository : GenericSPRepository<RulesGuildObligationRES02BaseDetailEntity, npc_sp_res_getcon_gldoblRES02basedtl_Result>, IRulesGuildObligationRES02BaseDetailRepository
    {
        public RulesGuildObligationRES02BaseDetailRepository() : base(ResProcNames.RulesGuildObligationRES02BaseDetails)
        {
        }

        protected override List<RulesGuildObligationRES02BaseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES02basedtl_Result> spResult)
        {
            List<RulesGuildObligationRES02BaseDetailEntity> entityList = new List<RulesGuildObligationRES02BaseDetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES02BaseDetailEntity
                          {
                              ProductLengthCode = a.product_length_cd,
                              BeginDay = a.begin_day,
                              EndDay = a.end_day,
                              BaseAmount = a.base_amt != null ? a.base_amt : Convert.ToDecimal(0.00)
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES02UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES02DtlEntity, npc_sp_res_getcon_gldoblRES02dtldtl_Result>, IRulesGuildObligationRES02UpdateDetailRepository
    {
        public RulesGuildObligationRES02UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES02UpdateDetail) { }
        protected override List<RulesGuildObligationRES02DtlEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES02dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES02DtlEntity> entityList = new List<RulesGuildObligationRES02DtlEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES02DtlEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              ProductLength = a.product_length,
                              BeginAmount = a.begin_amt,
                              EndAmount = a.end_amt,
                              IncrementalAmount = a.incremental_amt,
                              ApplMinPCT = a.appl_min_pct,
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES02BaseUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES02BaseDetailEntity, npc_sp_res_getcon_gldoblRES02dtldtlbase_Result>, IRulesGuildObligationRES02BaseUpdateDetailRepository
    {
        public RulesGuildObligationRES02BaseUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES02BaseUpdateDetail) { }
        protected override List<RulesGuildObligationRES02BaseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES02dtldtlbase_Result> spResult)
        {
            List<RulesGuildObligationRES02BaseDetailEntity> entityList = new List<RulesGuildObligationRES02BaseDetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES02BaseDetailEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_base_1980_id,
                              ProductLengthCode = a.product_length_cd,
                              BeginDay = a.begin_day,
                              EndDay = a.end_day,
                              BaseAmount = a.base_amt
                          }).ToList();

            return entityList;
        }
    }

    #endregion

    #region RES03
    public class RulesGuildObligationRES03Repository : GenericSPRepository<RulesGuildObligationRES03Entity, npc_sp_res_getcon_gldoblRES03dtl_Result>, IRulesGuildObligationRES03Repository
    {
        public RulesGuildObligationRES03Repository() : base(ResProcNames.RulesGuildObligationRES03Detail)
        {
        }

        protected override List<RulesGuildObligationRES03Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES03dtl_Result> spResult)
        {
            List<RulesGuildObligationRES03Entity> entityList = new List<RulesGuildObligationRES03Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES03Entity
                          {
                              FromReleaseDate = a.from_release_dt,
                              ToReleaseDate = a.to_release_dt,
                              GrossReceiptsOutrightPCT = a.gross_receipts_outright_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              InclusiveIndicatorFormatted = a.inclusive_ind == 1 ? "Y" : "N"
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES03UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES03Entity, npc_sp_res_getcon_gldoblRES03dtldtl_Result>, IRulesGuildObligationRES03UpdateDetailRepository
    {
        public RulesGuildObligationRES03UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES03UpdateDetail)
        {
        }

        protected override List<RulesGuildObligationRES03Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES03dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES03Entity> entityList = new List<RulesGuildObligationRES03Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES03Entity
                          {
                              TotalPages = a.total_pages,
                              FromReleaseDate = a.from_release_dt,
                              ToReleaseDate = a.to_release_dt,
                              GrossReceiptsOutrightPCT = a.gross_receipts_outright_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              PrimarykeyId = a.contract_rev_pct_id
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES04
    public class RulesGuildObligationRES04ExclusiveRepository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_getcon_gldoblRES04dtl_exclusive_Result>, IRulesGuildObligationRES04ExclusiveRepository
    {
        public RulesGuildObligationRES04ExclusiveRepository() : base(ResProcNames.RulesGuildObligationRES04Exclusive)
        {
        }

        protected override List<RulesGuildObligationRES04Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES04dtl_exclusive_Result> spResult)
        {
            List<RulesGuildObligationRES04Entity> entityList = new List<RulesGuildObligationRES04Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES04Entity
                          {
                              BeginReleaseDate = a.begin_release_dt,
                              EndReleaseDate = a.end_release_dt,
                              BeginAmount = a.begin_amt != null ? a.begin_amt : Convert.ToDecimal(0.00),
                              EndAmount = a.end_amt != null ? a.end_amt : Convert.ToDecimal(0.00),
                              ApplMinPCT = a.appl_min_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              InclusiveIndicatorFormatted = a.inclusive_ind == 1 ? "Y" : "N"
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES04ExclusiveUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_getcon_gldoblRES04dtldtl_exclusive_Result>, IRulesGuildObligationRES04ExclusiveUpdateDetailRepository
    {
        public RulesGuildObligationRES04ExclusiveUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES04ExclusiveUpdateDetail)
        {
        }

        protected override List<RulesGuildObligationRES04Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES04dtldtl_exclusive_Result> spResult)
        {
            List<RulesGuildObligationRES04Entity> entityList = new List<RulesGuildObligationRES04Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES04Entity
                          {
                              TotalPages = a.total_pages,
                              BeginReleaseDate = a.begin_release_dt,
                              EndReleaseDate = a.end_release_dt,
                              BeginAmount = a.begin_amt,
                              EndAmount = a.end_amt,
                              ApplMinPCT = a.appl_min_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              PrimarykeyId = a.contract_rev_min_id
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES04Repository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_getcon_gldoblRES04dtl_Result>, IRulesGuildObligationRES04Repository
    {
        public RulesGuildObligationRES04Repository() : base(ResProcNames.RulesGuildObligationRES04Detail)
        {
        }

        protected override List<RulesGuildObligationRES04Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES04dtl_Result> spResult)
        {
            List<RulesGuildObligationRES04Entity> entityList = new List<RulesGuildObligationRES04Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES04Entity
                          {
                              BeginAmount = a.begin_amt,
                              EndAmount = a.end_amt != null ? a.end_amt : Convert.ToDecimal(0.00),
                              ApplMinPCT = a.appl_min_pct,
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES04UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_getcon_gldoblRES04dtldtl_Result>, IRulesGuildObligationRES04UpdateDetailRepository
    {
        public RulesGuildObligationRES04UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES04UpdateDetail) { }
        protected override List<RulesGuildObligationRES04Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES04dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES04Entity> entityList = new List<RulesGuildObligationRES04Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES04Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              BeginAmount = a.begin_amt,
                              EndAmount = a.end_amt,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES05
    public class RulesGuildObligationRES05ExclusiveRepository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_getcon_gldoblRES05dtl_exclusive_Result>, IRulesGuildObligationRES05ExclusiveRepository
    {
        public RulesGuildObligationRES05ExclusiveRepository() : base(ResProcNames.RulesGuildObligationRES05Exclusive)
        {
        }

        protected override List<RulesGuildObligationRES05Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES05dtl_exclusive_Result> spResult)
        {
            List<RulesGuildObligationRES05Entity> entityList = new List<RulesGuildObligationRES05Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES05Entity
                          {
                              StarIndicator = a.star_ind == "1" ? "Y" : "N",
                              ShowTypeCode = a.show_type_cd,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct,
                              AdditionalFeesPCT = a.additional_fees_pct,
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES05Repository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_getcon_gldoblRES05dtl_Result>, IRulesGuildObligationRES05Repository
    {
        public RulesGuildObligationRES05Repository() : base(ResProcNames.RulesGuildObligationRES05Detail)
        {
        }

        protected override List<RulesGuildObligationRES05Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES05dtl_Result> spResult)
        {
            List<RulesGuildObligationRES05Entity> entityList = new List<RulesGuildObligationRES05Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES05Entity
                          {
                              FromRunNumber = a.from_run_nbr != null ? a.from_run_nbr : 0,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct != null ? a.appl_min_pct : Convert.ToDecimal(0.00)
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES05ExclusiveUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_getcon_gldoblRES05dtldtl_exclusive_Result>, IRulesGuildObligationRES05ExclusiveUpdateDetailRepository
    {
        public RulesGuildObligationRES05ExclusiveUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES05ExclusiveUpdateDetail) { }
        protected override List<RulesGuildObligationRES05Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES05dtldtl_exclusive_Result> spResult)
        {
            List<RulesGuildObligationRES05Entity> entityList = new List<RulesGuildObligationRES05Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES05Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_usage_min_id,
                              StarIndicator = a.star_ind,
                              ShowTypeCode = a.show_type_cd,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct,
                              AdditionalFeesPCT = a.additional_fees_pct,
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES05UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_getcon_gldoblRES05dtldtl_Result>, IRulesGuildObligationRES05UpdateDetailRepository
    {
        public RulesGuildObligationRES05UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES05UpdateDetail) { }
        protected override List<RulesGuildObligationRES05Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES05dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES05Entity> entityList = new List<RulesGuildObligationRES05Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES05Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_usage_min_id,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES06
    public class RulesGuildObligationRES06Repository : GenericSPRepository<RulesGuildObligationRES06Entity, npc_sp_res_getcon_gldoblRES06dtl_Result>, IRulesGuildObligationRES06Repository
    {
        public RulesGuildObligationRES06Repository() : base(ResProcNames.RulesGuildObligationRES06)
        {
        }

        protected override List<RulesGuildObligationRES06Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES06dtl_Result> spResult)
        {
            List<RulesGuildObligationRES06Entity> entityList = new List<RulesGuildObligationRES06Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES06Entity
                          {
                              ProductLength = a.product_length,
                              LevelNbr = a.level_nbr,
                              BeginAmount = a.begin_amt != null ? a.begin_amt : Convert.ToDecimal(0.00),
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES06UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES06Entity, npc_sp_res_getcon_gldoblRES06dtldtl_Result>, IRulesGuildObligationRES06UpdateDetailRepository
    {
        public RulesGuildObligationRES06UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES06UpdateDetail) { }
        protected override List<RulesGuildObligationRES06Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES06dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES06Entity> entityList = new List<RulesGuildObligationRES06Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES06Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              ProductLengthCode = a.product_length_cd,
                              LevelNbr = a.level_nbr,
                              BeginAmount = a.begin_amt,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES07
    public class RulesGuildObligationRES07Repository : GenericSPRepository<RulesGuildObligationRES07Entity, npc_sp_res_getcon_gldoblRES07dtl_Result>, IRulesGuildObligationRES07Repository
    {
        public RulesGuildObligationRES07Repository() : base(ResProcNames.RulesGuildObligationRES07)
        {
        }

        protected override List<RulesGuildObligationRES07Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES07dtl_Result> spResult)
        {
            List<RulesGuildObligationRES07Entity> entityList = new List<RulesGuildObligationRES07Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES07Entity
                          {
                              DramaIndicator = a.drama_ind == "1" ? "Y" : "N",
                              ProductLength = a.product_length,
                              BeginAmount = a.begin_amt != null ? a.begin_amt : Convert.ToDecimal(0.00)
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES07UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES07Entity, npc_sp_res_getcon_gldoblRES07dtldtl_Result>, IRulesGuildObligationRES07UpdateDetailRepository
    {
        public RulesGuildObligationRES07UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES07UpdateDetail) { }
        protected override List<RulesGuildObligationRES07Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES07dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES07Entity> entityList = new List<RulesGuildObligationRES07Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES07Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              DramaIndicator = a.drama_ind,
                              ProductLengthCode = a.product_length_cd,
                              BeginAmount = a.begin_amt
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES08
    public class RulesGuildObligationRES08Repository : GenericSPRepository<RulesGuildObligationRES08DetailEntity, npc_sp_res_getcon_gldoblRES08dtl_Result>, IRulesGuildObligationRES08Repository
    {
        public RulesGuildObligationRES08Repository() : base(ResProcNames.RulesGuildObligationRES08Detail)
        {
        }

        protected override List<RulesGuildObligationRES08DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES08dtl_Result> spResult)
        {
            List<RulesGuildObligationRES08DetailEntity> entityList = new List<RulesGuildObligationRES08DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES08DetailEntity
                          {
                              ProductLength = a.product_length,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES08TalentCeilingRepository : GenericSPRepository<RulesGuildObligationRES08DetailTalentCellingEntity, npc_sp_res_getcon_gldoblRES08dtlTalCeiling_Result>, IRulesGuildObligationRES08TalentCeilingRepository
    {
        public RulesGuildObligationRES08TalentCeilingRepository() : base(ResProcNames.RulesGuildObligationRES08DetailTalCeiling)
        {
        }

        protected override List<RulesGuildObligationRES08DetailTalentCellingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES08dtlTalCeiling_Result> spResult)
        {
            List<RulesGuildObligationRES08DetailTalentCellingEntity> entityList = new List<RulesGuildObligationRES08DetailTalentCellingEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES08DetailTalentCellingEntity
                          {
                              Work3Weeks = a.work_3_weeks,
                              ProductLength = a.product_length,
                              CeilingAmount = a.ceiling_amt
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES08R2MDetailRepository : GenericSPRepository<RulesGuildObligationRES08R2MDetailEntity, npc_sp_res_getcon_gldoblRES08dtlR2M_Result>, IRulesGuildObligationRES08R2MDetailRepository
    {
        public RulesGuildObligationRES08R2MDetailRepository() : base(ResProcNames.RulesGuildObligationRES08DetailR2M)
        {
        }

        protected override List<RulesGuildObligationRES08R2MDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES08dtlR2M_Result> spResult)
        {
            List<RulesGuildObligationRES08R2MDetailEntity> entityList = new List<RulesGuildObligationRES08R2MDetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES08R2MDetailEntity
                          {
                              MFMCode = a.mfm_cd,
                              MFMDesc = a.mfm_desc,
                              R2MGroupCode = a.r2m_group_cd,
                              R2MGroupDesc = a.r2m_group_desc
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES08UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES08DetailEntity, npc_sp_res_getcon_gldoblRES08dtldtl_Result>, IRulesGuildObligationRES08UpdateDetailRepository
    {
        public RulesGuildObligationRES08UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES08UpdateDetail) { }
        protected override List<RulesGuildObligationRES08DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES08dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES08DetailEntity> entityList = new List<RulesGuildObligationRES08DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES08DetailEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_usage_min_id,
                              ProductLengthCode = a.product_length_cd,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();

            return entityList;
        }
    }

    public class RulesGuildObligationRES08TalCeilUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES08DetailTalentCellingEntity, npc_sp_res_getcon_gldoblRES08dtldtlTalCeil_Result>, IRulesGuildObligationRES08TalCeilUpdateDetailRepository
    {
        public RulesGuildObligationRES08TalCeilUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES08TalCeilUpdateDetail) { }
        protected override List<RulesGuildObligationRES08DetailTalentCellingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES08dtldtlTalCeil_Result> spResult)
        {
            List<RulesGuildObligationRES08DetailTalentCellingEntity> entityList = new List<RulesGuildObligationRES08DetailTalentCellingEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES08DetailTalentCellingEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_talent_ceiling_id,
                              Work3Weeks = a.work_3_weeks,
                              ProductLength = a.product_length,
                              CeilingAmount = a.ceiling_amt,
                              ProductLengthCode = a.product_length_cd
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES13
    public class RulesGuildObligationRES13Repository : GenericSPRepository<RulesGuildObligationRES13Entity, npc_sp_res_getcon_gldoblRES13dtl_Result>, IRulesGuildObligationRES13Repository
    {
        public RulesGuildObligationRES13Repository() : base(ResProcNames.RulesGuildObligationRES13)
        {
        }

        protected override List<RulesGuildObligationRES13Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES13dtl_Result> spResult)
        {
            List<RulesGuildObligationRES13Entity> entityList = new List<RulesGuildObligationRES13Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES13Entity
                          {
                              TalentCount = a.talent_cnt,
                              DistGrossPCT = a.dist_gross_pct
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES13UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES13Entity, npc_sp_res_getcon_gldoblRES13dtldtl_Result>, IRulesGuildObligationRES13UpdateDetailRepository
    {
        public RulesGuildObligationRES13UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES13UpdateDetail) { }
        protected override List<RulesGuildObligationRES13Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES13dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES13Entity> entityList = new List<RulesGuildObligationRES13Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES13Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.dist_gross_pct_id,
                              TalentCount = a.talent_cnt,
                              DistGrossPCT = a.dist_gross_pct
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES15
    public class RulesGuildObligationRES15Repository : GenericSPRepository<RulesGuildObligationRES15Entity, npc_sp_res_getcon_gldoblRES15dtl_Result>, IRulesGuildObligationRES15Repository
    {
        public RulesGuildObligationRES15Repository() : base(ResProcNames.RulesGuildObligationRES15)
        {
        }

        protected override List<RulesGuildObligationRES15Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES15dtl_Result> spResult)
        {
            List<RulesGuildObligationRES15Entity> entityList = new List<RulesGuildObligationRES15Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES15Entity
                          {
                              ProductLength = a.product_length,
                              DramaIndicator = a.drama_ind == "Yes" ? "Y" : "N",
                              BaseAmount = a.base_amt != null ? a.base_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES15UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES15Entity, npc_sp_res_getcon_gldoblRES15dtldtl_Result>, IRulesGuildObligationRES15UpdateDetailRepository
    {
        public RulesGuildObligationRES15UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES15UpdateDetail) { }
        protected override List<RulesGuildObligationRES15Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES15dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES15Entity> entityList = new List<RulesGuildObligationRES15Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES15Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_nwptb_id,
                              ProductLengthCode = a.product_length_cd,
                              DramaIndicator = a.drama_ind,
                              BaseAmount = a.base_amt
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES17
    public class RulesGuildObligationRES17Repository : GenericSPRepository<RulesGuildObligationRES17Entity, npc_sp_res_getcon_gldoblRES17dtlplateau_Result>, IRulesGuildObligationRES17Repository
    {
        public RulesGuildObligationRES17Repository() : base(ResProcNames.RulesGuildObligationRES17)
        {
        }

        protected override List<RulesGuildObligationRES17Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES17dtlplateau_Result> spResult)
        {
            List<RulesGuildObligationRES17Entity> entityList = new List<RulesGuildObligationRES17Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES17Entity
                          {
                              HighBudgetInd = a.high_budget_ind == "1" ? "Y" : "N",
                              ProductLength = a.product_length,
                              PlateauAmount = a.plateau_amt != null ? a.plateau_amt : Convert.ToDecimal(0.00),
                              AdditionalFeesAmount = a.additional_fees_amt != null ? a.additional_fees_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES17PlateauUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES17PlateauEntity, npc_sp_res_getcon_gldoblRES17dtldtlplateau_Result>, IRulesGuildObligationRES17PlateauUpdateDetailRepository
    {
        public RulesGuildObligationRES17PlateauUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES17PlateauUpdateDetail) { }
        protected override List<RulesGuildObligationRES17PlateauEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES17dtldtlplateau_Result> spResult)
        {
            List<RulesGuildObligationRES17PlateauEntity> entityList = new List<RulesGuildObligationRES17PlateauEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES17PlateauEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_plateau_id,
                              HighBudgetInd = a.high_budget_ind,
                              ProductLengthCode = a.product_length_cd,
                              PlateauAmount = a.plateau_amt,
                              AdditionalFeesAmount = a.additional_fees_amt,
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES18
    public class RulesGuildObligationRES18Repository : GenericSPRepository<RulesGuildObligationRES18Entity, npc_sp_res_getcon_gldoblRES18dtl_Result>, IRulesGuildObligationRES18Repository
    {
        public RulesGuildObligationRES18Repository() : base(ResProcNames.RulesGuildObligationRES18)
        {
        }

        protected override List<RulesGuildObligationRES18Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES18dtl_Result> spResult)
        {
            List<RulesGuildObligationRES18Entity> entityList = new List<RulesGuildObligationRES18Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES18Entity
                          {

                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES22
    public class RulesGuildObligationRES22Repository : GenericSPRepository<RulesGuildObligationRES22Entity, npc_sp_res_getcon_gldoblRES22dtl_Result>, IRulesGuildObligationRES22Repository
    {
        public RulesGuildObligationRES22Repository() : base(ResProcNames.RulesGuildObligationRES22)
        {
        }

        protected override List<RulesGuildObligationRES22Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES22dtl_Result> spResult)
        {
            List<RulesGuildObligationRES22Entity> entityList = new List<RulesGuildObligationRES22Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES22Entity
                          {
                              JobCategoryDesc = a.job_category_desc,
                              ProductLength = a.product_length,
                              BaseAmount = a.base_amt != null ? a.base_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES22UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES22Entity, npc_sp_res_getcon_gldoblRES22dtldtl_Result>, IRulesGuildObligationRES22UpdateDetailRepository
    {
        public RulesGuildObligationRES22UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES22UpdateDetail) { }
        protected override List<RulesGuildObligationRES22Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES22dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES22Entity> entityList = new List<RulesGuildObligationRES22Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES22Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_nwptb_hitchcock_id,
                              JobCategoryDesc = a.job_category_desc,
                              ProductLength = a.product_length,
                              ProductLengthCode = a.product_length_cd,
                              TalentRoleId = a.talent_role_id,
                              BaseAmount = a.base_amt
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES24
    public class RulesGuildObligationRES24Repository : GenericSPRepository<RulesGuildObligationRES24Entity, npc_sp_res_getcon_gldoblRES24dtl_Result>, IRulesGuildObligationRES24Repository
    {
        public RulesGuildObligationRES24Repository() : base(ResProcNames.RulesGuildObligationRES24)
        {
        }

        protected override List<RulesGuildObligationRES24Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES24dtl_Result> spResult)
        {
            List<RulesGuildObligationRES24Entity> entityList = new List<RulesGuildObligationRES24Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES24Entity
                          {
                              ProductLength = a.product_length,
                              BaseAmount = a.base_amt != null ? a.base_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES24UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES24Entity, npc_sp_res_getcon_gldoblRES24dtldtl_Result>, IRulesGuildObligationRES24UpdateDetailRepository
    {
        public RulesGuildObligationRES24UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES24UpdateDetail) { }
        protected override List<RulesGuildObligationRES24Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES24dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES24Entity> entityList = new List<RulesGuildObligationRES24Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES24Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_break_amt_wga_id,
                              ProductLengthCode = a.product_length_cd,
                              BaseAmount = a.base_amt
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES25
    public class RulesGuildObligationRES25Repository : GenericSPRepository<RulesGuildObligationRES25Entity, npc_sp_res_getcon_gldoblRES25dtl_Result>, IRulesGuildObligationRES25Repository
    {
        public RulesGuildObligationRES25Repository() : base(ResProcNames.RulesGuildObligationRES25)
        {
        }

        protected override List<RulesGuildObligationRES25Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES25dtl_Result> spResult)
        {
            List<RulesGuildObligationRES25Entity> entityList = new List<RulesGuildObligationRES25Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES25Entity
                          {
                              ProductLength = a.product_length,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              BaseAmount = a.base_amt != null ? a.base_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES25UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES25Entity, npc_sp_res_getcon_gldoblRES25dtldtl_Result>, IRulesGuildObligationRES25UpdateDetailRepository
    {
        public RulesGuildObligationRES25UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES25UpdateDetail) { }
        protected override List<RulesGuildObligationRES25Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES25dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES25Entity> entityList = new List<RulesGuildObligationRES25Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES25Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_usage_min_id,
                              ProductLengthCode = a.product_length_cd,
                              FromRunNumber = a.from_run_nbr,
                              ToRunNumber = a.to_run_nbr,
                              BaseAmount = a.base_amt
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES26
    public class RulesGuildObligationRES26Repository : GenericSPRepository<RulesGuildObligationRES26Entity, npc_sp_res_getcon_gldoblRES26dtl_Result>, IRulesGuildObligationRES26Repository
    {
        public RulesGuildObligationRES26Repository() : base(ResProcNames.RulesGuildObligationRES26)
        {
        }

        protected override List<RulesGuildObligationRES26Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES26dtl_Result> spResult)
        {
            List<RulesGuildObligationRES26Entity> entityList = new List<RulesGuildObligationRES26Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES26Entity
                          {
                              ShowTypeCode = a.show_type_cd,
                              ZoneTerrCode = a.zone_terr_cd,
                              ZonePCT = a.zone_pct
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES26UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES26Entity, npc_sp_res_getcon_gldoblRES26dtldtl_Result>, IRulesGuildObligationRES26UpdateDetailRepository
    {
        public RulesGuildObligationRES26UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES26UpdateDetail) { }
        protected override List<RulesGuildObligationRES26Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES26dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES26Entity> entityList = new List<RulesGuildObligationRES26Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES26Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_zone_pct_id,
                              ShowTypeCode = a.show_type_cd,
                              ZoneTerrCode = a.zone_terr_cd,
                              ZonePCT = a.zone_pct
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES27
    public class RulesGuildObligationRES27Repository : GenericSPRepository<RulesGuildObligationRES27Entity, npc_sp_res_getcon_gldoblRES27dtl_Result>, IRulesGuildObligationRES27Repository
    {
        public RulesGuildObligationRES27Repository() : base(ResProcNames.RulesGuildObligationRES27)
        {
        }

        protected override List<RulesGuildObligationRES27Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES27dtl_Result> spResult)
        {
            List<RulesGuildObligationRES27Entity> entityList = new List<RulesGuildObligationRES27Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES27Entity
                          {
                              BeginAmount = a.begin_amt != null ? a.begin_amt : Convert.ToDecimal(0.00),
                              EndAmount = a.end_amt != null ? a.end_amt : Convert.ToDecimal(0.00),
                              IncrementalAmount = a.incremental_amt != null ? a.incremental_amt : Convert.ToDecimal(0.00),
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES27UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES27Entity, npc_sp_res_getcon_gldoblRES27dtldtl_Result>, IRulesGuildObligationRES27UpdateDetailRepository
    {
        public RulesGuildObligationRES27UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES27UpdateDetail) { }
        protected override List<RulesGuildObligationRES27Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES27dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES27Entity> entityList = new List<RulesGuildObligationRES27Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES27Entity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              BeginAmount = a.begin_amt,
                              EndAmount = a.end_amt,
                              IncrementalAmount = a.incremental_amt,
                              ApplMinPCT = a.appl_min_pct
                          }).ToList();

            return entityList;
        }
    }
    #endregion

    #region RES28
    public class RulesGuildObligationRES28Repository : GenericSPRepository<RulesGuildObligationRES28DetailEntity, npc_sp_res_getcon_gldoblRES28dtl_Result>, IRulesGuildObligationRES28Repository
    {
        public RulesGuildObligationRES28Repository() : base(ResProcNames.RulesGuildObligationRES28Details)
        {
        }

        protected override List<RulesGuildObligationRES28DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES28dtl_Result> spResult)
        {
            List<RulesGuildObligationRES28DetailEntity> entityList = new List<RulesGuildObligationRES28DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES28DetailEntity
                          {
                              ContractRevMinId = a.contract_rev_min_id,
                              BeginUnit = a.begin_unit,
                              EndUnit = a.end_unit,
                              ApplMinPCT = a.appl_min_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              InclusiveIndicatorFormatted = a.inclusive_ind == 1 ? "Y" : "N"
                          }).ToList();
            return entityList;
        }
    }
    public class RulesGuildObligationRES28ContractTypeRepository : GenericSPRepository<RulesGuildObligationRES28ContractTypeEntity, npc_sp_res_getcon_gldoblRES28contracttypedtl_Result>, IRulesGuildObligationRES28ContractTypeRepository
    {
        public RulesGuildObligationRES28ContractTypeRepository() : base(ResProcNames.RulesGuildObligationRES28ContractType)
        {
        }

        protected override List<RulesGuildObligationRES28ContractTypeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES28contracttypedtl_Result> spResult)
        {
            List<RulesGuildObligationRES28ContractTypeEntity> entityList = new List<RulesGuildObligationRES28ContractTypeEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES28ContractTypeEntity
                          {
                              ContractCapPCTId = a.contract_cap_pct_id,
                              ContractMarketId = a.contract_market_id,
                              TalentRoleId = a.talent_role_id,
                              ContractType = a.No_column_name1,
                              CapPCT = a.cap_pct
                          }).ToList();
            return entityList;
        }
    }
    public class RulesGuildObligationRES28UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES28DetailEntity, npc_sp_res_getcon_gldoblRES28dtldtl_Result>, IRulesGuildObligationRES28UpdateDetailRepository
    {
        public RulesGuildObligationRES28UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES28UpdateDetail) { }
        protected override List<RulesGuildObligationRES28DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES28dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES28DetailEntity> entityList = new List<RulesGuildObligationRES28DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES28DetailEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_rev_min_id,
                              ContractRevMinId = a.contract_rev_min_id,
                              BeginUnit = a.begin_unit,
                              EndUnit = a.end_unit,
                              ApplMinPCT = a.appl_min_pct,
                              InclusiveIndicator = a.inclusive_ind,
                              InclusiveIndicatorFormatted = a.inclusive_ind == 1 ? "Y" : "N"
                          }).ToList();

            return entityList;
        }
    }
    public class RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES28ContractTypeEntity, npc_sp_res_getcon_gldoblRES28contracttypedtldtl_Result>, IRulesGuildObligationRES28ContractTypeDetailUpdateDetailRepository
    {
        public RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES28ContractTypeDetailUpdateDetail) { }
        protected override List<RulesGuildObligationRES28ContractTypeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES28contracttypedtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES28ContractTypeEntity> entityList = new List<RulesGuildObligationRES28ContractTypeEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES28ContractTypeEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.contract_cap_pct_id,
                              ContractCapPCTId = a.contract_cap_pct_id,
                              ContractMarketId = a.contract_market_id,
                              TalentRoleId = a.talent_role_id,
                              ContractType = a.No_column_name1,
                              CapPCT = a.cap_pct
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES29
    public class RulesGuildObligationRES29Repository : GenericSPRepository<RulesGuildObligationRES29DetailEntity, npc_sp_res_getcon_gldoblRES29dtl_Result>, IRulesGuildObligationRES29Repository
    {
        public RulesGuildObligationRES29Repository() : base(ResProcNames.RulesGuildObligationRES29Details)
        {
        }

        protected override List<RulesGuildObligationRES29DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES29dtl_Result> spResult)
        {
            List<RulesGuildObligationRES29DetailEntity> entityList = new List<RulesGuildObligationRES29DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES29DetailEntity
                          {
                              StreamMinPCTId = a.stream_min_pct_id,
                              WindowNo = a.window_no,
                              NumberOfMonths = a.nbr_of_months,
                              NumberOfWeeks = a.nbr_of_weeks,
                              SystemCodeDesc = a.system_code_desc,
                              WindowPCT = a.window_pct
                          }).ToList();
            return entityList;
        }
    }
    public class RulesGuildObligationRES29DetailFreeWinRepository : GenericSPRepository<RulesGuildObligationRES29DetailFreeWinEntity, npc_sp_res_getcon_gldoblRES29dtlfreewin_Result>, IRulesGuildObligationRES29DetailFreeWinRepository
    {
        public RulesGuildObligationRES29DetailFreeWinRepository() : base(ResProcNames.RulesGuildObligationRES29DetailfreeWin)
        {
        }

        protected override List<RulesGuildObligationRES29DetailFreeWinEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES29dtlfreewin_Result> spResult)
        {
            List<RulesGuildObligationRES29DetailFreeWinEntity> entityList = new List<RulesGuildObligationRES29DetailFreeWinEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES29DetailFreeWinEntity
                          {
                              FreeWindayId = a.free_win_day_id,
                              SystemCodeDesc = a.system_code_desc,
                              Days = a.days,
                          }).ToList();
            return entityList;
        }
    }
    public class RulesGuildObligationRES29UpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES29DetailEntity, npc_sp_res_getcon_gldoblRES29dtldtl_Result>, IRulesGuildObligationRES29UpdateDetailRepository
    {
        public RulesGuildObligationRES29UpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES29UpdateDetail) { }
        protected override List<RulesGuildObligationRES29DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES29dtldtl_Result> spResult)
        {
            List<RulesGuildObligationRES29DetailEntity> entityList = new List<RulesGuildObligationRES29DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES29DetailEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.stream_min_pct_id,
                              WindowNo = a.window_no,
                              NumberOfMonths = a.nbr_of_months,
                              NumberOfWeeks = a.nbr_of_weeks,
                              ApplyPctTo = a.apply_pct_to,
                              WindowPCT = a.window_pct
                          }).ToList();
            return entityList;
        }
    }
    public class RulesGuildObligationRES29FreeWinUpdateDetailRepository : GenericSPRepository<RulesGuildObligationRES29DetailFreeWinEntity, npc_sp_res_getcon_gldoblRES29dtldtlfreewin_Result>, IRulesGuildObligationRES29FreeWinUpdateDetailRepository
    {
        public RulesGuildObligationRES29FreeWinUpdateDetailRepository() : base(ResProcNames.RulesGuildObligationRES29FreeWinUpdateDetail) { }
        protected override List<RulesGuildObligationRES29DetailFreeWinEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES29dtldtlfreewin_Result> spResult)
        {
            List<RulesGuildObligationRES29DetailFreeWinEntity> entityList = new List<RulesGuildObligationRES29DetailFreeWinEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES29DetailFreeWinEntity
                          {
                              TotalPages = a.total_pages,
                              PrimarykeyId = a.free_win_day_id,
                              SystemCodeDesc = a.window_type,
                              Days = a.days,
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES30
    public class RulesGuildObligationRES30Repository : GenericSPRepository<RulesGuildObligationRES30Entity, npc_sp_res_getcon_exhibtnRES30dtl_Result>, IRulesGuildObligationRES30Repository
    {
        public RulesGuildObligationRES30Repository() : base(ResProcNames.RulesGuildObligationRES30)
        {
        }

        protected override List<RulesGuildObligationRES30Entity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_exhibtnRES30dtl_Result> spResult)
        {
            List<RulesGuildObligationRES30Entity> entityList = new List<RulesGuildObligationRES30Entity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES30Entity
                          {
                              ContractStreamRevPCTId = a.contract_stream_rev_pct_id,
                              ContractMarketId = a.contract_market_id,
                              PlaceHolderVal = a.placeholder_val,
                              ExhibitionMinPCT = a.pct,
                              Graceperiod = a.grace_period

                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region RES31
    public class RulesGuildObligationRES31Repository : GenericSPRepository<RulesGuildObligationRES31DetailEntity, npc_sp_res_getcon_exhibtnRES31dtl_Result>, IRulesGuildObligationRES31Repository
    {
        public RulesGuildObligationRES31Repository() : base(ResProcNames.RulesGuildObligationRES31)
        {
        }

        protected override List<RulesGuildObligationRES31DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_exhibtnRES31dtl_Result> spResult)
        {
            List<RulesGuildObligationRES31DetailEntity> entityList = new List<RulesGuildObligationRES31DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31DetailEntity
                          {
                              ExhibitiOnYearId = a.exhibition_year_id,
                              ContractMarketId = a.contract_market_id,
                              ExhibitionYearFrom = a.exhibition_year_from,
                              ExhibitionYearTo = a.exhibition_year_to,
                              ExhibitionMinPCT = a.exhibition_min_pct,
                              AddlDaysDue = a.addl_days_due
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES31SubscriberFactorRepository : GenericSPRepository<RulesGuildObligationRES31SubscriberFactorEntity, npc_sp_res_get_subs_factorRES31dtl_Result>, IRulesGuildObligationRES31SubscriberFactorRepository
    {
        public RulesGuildObligationRES31SubscriberFactorRepository() : base(ResProcNames.RulesGuildObligationRES31SubscriberFactor)
        {
        }

        protected override List<RulesGuildObligationRES31SubscriberFactorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_subs_factorRES31dtl_Result> spResult)
        {
            List<RulesGuildObligationRES31SubscriberFactorEntity> entityList = new List<RulesGuildObligationRES31SubscriberFactorEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31SubscriberFactorEntity
                          {
                              SubscriberFactorId = a.subscriber_factor_id,
                              ContractMarketId = a.contract_market_id,
                              DomSubscribersFrom = a.dom_subscribers_from,
                              DomSubscribersTo = a.dom_subscribers_to,
                              Factor = a.factor
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES31TalentCeilingRepository : GenericSPRepository<RulesGuildObligationRES31TalentCeilingEntity, npc_sp_res_getcon_gldoblRES31dtlTalCeiling_Result>, IRulesGuildObligationRES31TalentCeilingRepository
    {
        public RulesGuildObligationRES31TalentCeilingRepository() : base(ResProcNames.RulesGuildObligationRES31TalentCeiling)
        {
        }

        protected override List<RulesGuildObligationRES31TalentCeilingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_gldoblRES31dtlTalCeiling_Result> spResult)
        {
            List<RulesGuildObligationRES31TalentCeilingEntity> entityList = new List<RulesGuildObligationRES31TalentCeilingEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31TalentCeilingEntity
                          {
                              ContractTalentCeilingId = a.contract_talent_ceiling_id,
                              Work3Weeks = a.work_3_weeks,
                              ProductLengthCode = a.product_length_cd,
                              ProductLength = a.product_length,
                              CeilingAmount = a.ceiling_amt != null ? a.ceiling_amt : Convert.ToDecimal(0.00),
                          }).ToList();
            return entityList;
        }
    }
    #endregion

    #region AUD
    public class RulesGuildObligationRES02AUDRepository : GenericSPRepository<RulesGuildObligationRES02DtlEntity, npc_sp_res_updcon_gldoblRES02dtldtl_Result>, IRulesGuildObligationRES02AUDRepository
    {
        public RulesGuildObligationRES02AUDRepository() : base(ResProcNames.RulesGuildObligationRES02AUD) { }
    }
    public class RulesGuildObligationRES02BaseAUDRepository : GenericSPRepository<RulesGuildObligationRES02BaseDetailEntity, npc_sp_res_updcon_gldoblRES02dtldtlbase_Result>, IRulesGuildObligationRES02BaseAUDRepository
    {
        public RulesGuildObligationRES02BaseAUDRepository() : base(ResProcNames.RulesGuildObligationRES02BaseAUD) { }
    }
    public class RulesGuildObligationRES03AUDRepository : GenericSPRepository<RulesGuildObligationRES03Entity, npc_sp_res_updcon_gldoblRES03dtldtl_Result>, IRulesGuildObligationRES03AUDRepository
    {
        public RulesGuildObligationRES03AUDRepository() : base(ResProcNames.RulesGuildObligationRES03AUD) { }
    }

    public class RulesGuildObligationRES04AUDRepository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_updcon_gldoblRES04dtldtl_Result>, IRulesGuildObligationRES04AUDRepository
    {
        public RulesGuildObligationRES04AUDRepository() : base(ResProcNames.RulesGuildObligationRES04AUD) { }
    }
    public class RulesGuildObligationRES04ExclusiveAUDRepository : GenericSPRepository<RulesGuildObligationRES04Entity, npc_sp_res_updcon_gldoblRES04dtldtl_exclusive_Result>, IRulesGuildObligationRES04ExclusiveAUDRepository
    {
        public RulesGuildObligationRES04ExclusiveAUDRepository() : base(ResProcNames.RulesGuildObligationRES04ExclusiveAUD) { }
    }

    public class RulesGuildObligationRES05AUDRepository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_updcon_gldoblRES05dtldtl_Result>, IRulesGuildObligationRES05AUDRepository
    {
        public RulesGuildObligationRES05AUDRepository() : base(ResProcNames.RulesGuildObligationRES05AUD) { }
    }
    public class RulesGuildObligationRES05ExclusiveAUDRepository : GenericSPRepository<RulesGuildObligationRES05Entity, npc_sp_res_updcon_gldoblRES05dtldtl_exclusive_Result>, IRulesGuildObligationRES05ExclusiveAUDRepository
    {
        public RulesGuildObligationRES05ExclusiveAUDRepository() : base(ResProcNames.RulesGuildObligationRES05ExclusiveAUD) { }
    }
    public class RulesGuildObligationRES06AUDRepository : GenericSPRepository<RulesGuildObligationRES06Entity, npc_sp_res_updcon_gldoblRES06dtldtl_Result>, IRulesGuildObligationRES06AUDRepository
    {
        public RulesGuildObligationRES06AUDRepository() : base(ResProcNames.RulesGuildObligationRES06AUD) { }
    }
    public class RulesGuildObligationRES07AUDRepository : GenericSPRepository<RulesGuildObligationRES07Entity, npc_sp_res_updcon_gldoblRES07dtldtl_Result>, IRulesGuildObligationRES07AUDRepository
    {
        public RulesGuildObligationRES07AUDRepository() : base(ResProcNames.RulesGuildObligationRES07AUD) { }
    }
    public class RulesGuildObligationRES08AUDRepository : GenericSPRepository<RulesGuildObligationRES08DetailEntity, npc_sp_res_updcon_gldoblRES08dtldtl_Result>, IRulesGuildObligationRES08AUDRepository
    {
        public RulesGuildObligationRES08AUDRepository() : base(ResProcNames.RulesGuildObligationRES08AUD) { }
    }
    public class RulesGuildObligationRES08TalCeilAUDRepository : GenericSPRepository<RulesGuildObligationRES08DetailTalentCellingEntity, npc_sp_res_updcon_gldoblRES08dtldtlTalCeil_Result>, IRulesGuildObligationRES08TalCeilAUDRepository
    {
        public RulesGuildObligationRES08TalCeilAUDRepository() : base(ResProcNames.RulesGuildObligationRES08TalCeilingAUD) { }
    }

    public class RulesGuildObligationRES13AUDRepository : GenericSPRepository<RulesGuildObligationRES13Entity, npc_sp_res_updcon_gldoblRES13dtldtl_Result>, IRulesGuildObligationRES13AUDRepository
    {
        public RulesGuildObligationRES13AUDRepository() : base(ResProcNames.RulesGuildObligationRES13AUD) { }
    }
    public class RulesGuildObligationRES15AUDRepository : GenericSPRepository<RulesGuildObligationRES15Entity, npc_sp_res_updcon_gldoblRES15dtldtl_Result>, IRulesGuildObligationRES15AUDRepository
    {
        public RulesGuildObligationRES15AUDRepository() : base(ResProcNames.RulesGuildObligationRES15AUD) { }
    }
    public class RulesGuildObligationRES17PlateauAUDRepository : GenericSPRepository<RulesGuildObligationRES17Entity, npc_sp_res_updcon_gldoblRES17dtldtlplateau_Result>, IRulesGuildObligationRES17PlateauAUDRepository
    {
        public RulesGuildObligationRES17PlateauAUDRepository() : base(ResProcNames.RulesGuildObligationRES17PlateauAUD) { }
    }

    public class RulesGuildObligationRES22AUDRepository : GenericSPRepository<RulesGuildObligationRES22Entity, npc_sp_res_updcon_gldoblRES22dtldtl_Result>, IRulesGuildObligationRES22AUDRepository
    {
        public RulesGuildObligationRES22AUDRepository() : base(ResProcNames.RulesGuildObligationRES22AUD) { }
    }
    public class RulesGuildObligationRES24AUDRepository : GenericSPRepository<RulesGuildObligationRES24Entity, npc_sp_res_updcon_gldoblRES24dtldtl_Result>, IRulesGuildObligationRES24AUDRepository
    {
        public RulesGuildObligationRES24AUDRepository() : base(ResProcNames.RulesGuildObligationRES24AUD) { }
    }
    public class RulesGuildObligationRES25AUDRepository : GenericSPRepository<RulesGuildObligationRES25Entity, npc_sp_res_updcon_gldoblRES25dtldtl_Result>, IRulesGuildObligationRES25AUDRepository
    {
        public RulesGuildObligationRES25AUDRepository() : base(ResProcNames.RulesGuildObligationRES25AUD)
        {
        }
    }
    public class RulesGuildObligationRES26AUDRepository : GenericSPRepository<RulesGuildObligationRES26Entity, npc_sp_res_updcon_gldoblRES26dtldtl_Result>, IRulesGuildObligationRES26AUDRepository
    {
        public RulesGuildObligationRES26AUDRepository() : base(ResProcNames.RulesGuildObligationRES26AUD) { }
    }
    public class RulesGuildObligationRES27AUDRepository : GenericSPRepository<RulesGuildObligationRES27Entity, npc_sp_res_updcon_gldoblRES27dtldtl_Result>, IRulesGuildObligationRES27AUDRepository
    {
        public RulesGuildObligationRES27AUDRepository() : base(ResProcNames.RulesGuildObligationRES27AUD) { }
    }
    public class RulesGuildObligationRES28AUDRepository : GenericSPRepository<RulesGuildObligationRES28Entity, npc_sp_res_updcon_gldoblRES28dtldtl_Result>, IRulesGuildObligationRES28AUDRepository
    {
        public RulesGuildObligationRES28AUDRepository() : base(ResProcNames.RulesGuildObligationRES28AUD) { }
    }
    public class RulesGuildObligationRES28ContractTypeDetailAUDRepository : GenericSPRepository<RulesGuildObligationRES28ContractTypeEntity, npc_sp_res_updcon_gldoblRES28contracttypedtl_Result>, IRulesGuildObligationRES28ContractTypeDetailAUDRepository
    {
        public RulesGuildObligationRES28ContractTypeDetailAUDRepository() : base(ResProcNames.RulesGuildObligationRES28ContractTypeDetailAUD) { }
    }

    public class RulesGuildObligationRES29AUDRepository : GenericSPRepository<RulesGuildObligationRES29Entity, npc_sp_res_updcon_gldoblRES29dtldtl_Result>, IRulesGuildObligationRES29AUDRepository
    {
        public RulesGuildObligationRES29AUDRepository() : base(ResProcNames.RulesGuildObligationRES29AUD) { }
    }
    public class RulesGuildObligationRES29FreeWinAUDRepository : GenericSPRepository<RulesGuildObligationRES29DetailFreeWinEntity, npc_sp_res_updcon_gldoblRES29dtldtlfreewin_Result>, IRulesGuildObligationRES29FreeWinAUDRepository
    {
        public RulesGuildObligationRES29FreeWinAUDRepository() : base(ResProcNames.RulesGuildObligationRES29FreeWinAUD) { }
    }
    public class RulesGuildObligationRES30AUDRepository : GenericSPRepository<RulesGuildObligationRES30Entity, npc_sp_res_upd_contract_stream_rev_pct_RES30dtl_Result>, IRulesGuildObligationRES30AUDRepository
    {
        public RulesGuildObligationRES30AUDRepository() : base(ResProcNames.RulesGuildObligationRES30AUD) { }
    }

    public class RulesGuildObligationRES31ExhibitionYearAUDRepository : GenericSPRepository<RulesGuildObligationRES31DetailEntity, npc_sp_res_upd_contract_exhibition_year_RES31dtl_Result>, IRulesGuildObligationRES31ExhibitionYearAUDRepository
    {
        public RulesGuildObligationRES31ExhibitionYearAUDRepository() : base(ResProcNames.RulesGuildObligationRES31ExhibitionYearAUD)
        {
        }

        protected override List<RulesGuildObligationRES31DetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_upd_contract_exhibition_year_RES31dtl_Result> spResult)
        {
            List<RulesGuildObligationRES31DetailEntity> entityList = new List<RulesGuildObligationRES31DetailEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31DetailEntity
                          {
                              ExhibitionYearFrom = a.Exhibition_Year_From,
                              ExhibitionYearTo = a.Exhibition_Year_To,
                              Message = a.Message
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES31SubscriberFactorAUDRepository : GenericSPRepository<RulesGuildObligationRES31SubscriberFactorEntity, npc_sp_res_upd_contract_subscriber_factor_RES31dtl_Result>, IRulesGuildObligationRES31SubscriberFactorAUDRepository
    {
        public RulesGuildObligationRES31SubscriberFactorAUDRepository() : base(ResProcNames.RulesGuildObligationRES31SubscriberFactorAUD)
        {
        }

        protected override List<RulesGuildObligationRES31SubscriberFactorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_upd_contract_subscriber_factor_RES31dtl_Result> spResult)
        {
            List<RulesGuildObligationRES31SubscriberFactorEntity> entityList = new List<RulesGuildObligationRES31SubscriberFactorEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31SubscriberFactorEntity
                          {
                              DomSubscribersFrom = a.Dom_Subscribers_From,
                              DomSubscribersTo = a.Dom_Subscribers_To,
                              Message = a.Message
                          }).ToList();
            return entityList;
        }
    }

    public class RulesGuildObligationRES31TalentCeilingAUDRepository : GenericSPRepository<RulesGuildObligationRES31TalentCeilingEntity, npc_sp_res_upd_talent_ceiling_RES31dtl_Result>, IRulesGuildObligationRES31TalentCeilingAUDRepository
    {
        public RulesGuildObligationRES31TalentCeilingAUDRepository() : base(ResProcNames.RulesGuildObligationRES31TalentCeilingAUD)
        {
        }
        protected override List<RulesGuildObligationRES31TalentCeilingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_upd_talent_ceiling_RES31dtl_Result> spResult)
        {
            List<RulesGuildObligationRES31TalentCeilingEntity> entityList = new List<RulesGuildObligationRES31TalentCeilingEntity>();
            entityList = (from a in spResult
                          select new RulesGuildObligationRES31TalentCeilingEntity
                          {
                              ProductLength = a.Procuct_Length.ToString(),
                              CeilingAmount = a.Ceiling_Amount,
                              Message = a.Message
                          }).ToList();
            return entityList;
        }
    }
    #endregion
}