using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Rules Contract Due Dates
    public class RulesContractDueDatesListRepository : GenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_getcon_converduedatelst_Result>, IRulesContractDueDatesListRepository
    {
        public RulesContractDueDatesListRepository() : base(ResProcNames.RulesContractDueDatesList, true)
        {
        }

        protected override List<RulesContractDueDatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_converduedatelst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractDueDatesEntity
                    {
                        ContractVersionDueDateId = a.contract_version_due_date_id,
                        R2mGroupDescription = a.r2m_group_desc,
                        RevenueBasedIndicator = a.No_column_name1 == "1" ? true : false,
                        UsageBasedIndicator = a.No_column_name2 == "1" ? true : false,
                        DaysDue = a.days_due,
                        SystemCodeDescription1 = a.system_code_desc_1,
                        SystemCodeDescription2 = a.system_code_desc_2,
                    }).ToList();
        }
    }

    public class RulesContractDueDatesDetailRepository : GenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_getcon_converduedate_Result>, IRulesContractDueDatesDetailRepository
    {
        public RulesContractDueDatesDetailRepository() : base(ResProcNames.RulesContractDueDatesDetail)
        {
        }

        protected override List<RulesContractDueDatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_converduedate_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractDueDatesEntity
                    {
                        R2mGroupCode = a.r2m_group_cd,
                        RevenueBasedIndicator = a.revenue_based_ind,
                        UsageBasedIndicator = a.usage_based_ind,
                        DaysDue = a.days_due,
                        DateTypeCode = a.date_type_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        CalcFrequencyCode = a.calc_freq_cd
                    }).ToList();
        }
    }

    public class RulesContractDueDatesAUDRepository : GenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_updcon_converduedate_Result>, IRulesContractDueDatesAUDRepository
    {
        public RulesContractDueDatesAUDRepository() : base(ResProcNames.RulesContractDueDatesAUD)
        {
        }
    }
    #endregion

    #region Rules Contract Pension Groups
    public class RulesContractPensionGroupsListRepository : GenericSPRepository<RulesContractPensionGroupsGridModel, npc_sp_res_getcon_conpengrplst_Result>, IRulesContractPensionGroupsListRepository
    {
        public RulesContractPensionGroupsListRepository() : base(ResProcNames.RulesContractPensionGroupsList)
        {
        }

        protected override List<RulesContractPensionGroupsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_conpengrplst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractPensionGroupsGridModel
                    {
                        MadeForMarketR2m = a.mfm_r2m,
                        PensionGroup = a.pension_group,
                        PensionGroupCode = a.pension_group_cd
                    }).ToList();
        }
    }

    public class RulesContractPensionGroupsDetailRepository : GenericSPRepository<RulesContractPensionGroupsGridModel, npc_sp_res_getcon_conpengrpdetl_Result>, IRulesContractPensionGroupsDetailRepository
    {
        public RulesContractPensionGroupsDetailRepository() : base(ResProcNames.RulesContractPensionGroupsDetail)
        {
        }

        protected override List<RulesContractPensionGroupsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_conpengrpdetl_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractPensionGroupsGridModel
                    {
                        PensionGroupId = a.pension_group_id,
                        MarketMatrixId = a.market_matrix_id,
                        MadeForMarketR2m = a.mfm_r2m,
                        PensionGroup = a.pension_group,
                        PensionGroupCode = a.pension_group_cd
                    }).ToList();
        }
    }

    public class RulesContractPensionGroupsAUDRepository : GenericSPRepository<RulesContractPensionGroupsEntity, npc_sp_res_updcon_conpengrpdetl_Result>, IRulesContractPensionGroupsAUDRepository
    {
        public RulesContractPensionGroupsAUDRepository() : base(ResProcNames.RulesContractPensionGroupsAUD)
        {
        }
    }
    #endregion

    #region Rules Contract Allocation
    public class RulesContractAllocationListRepository : GenericSPRepository<RulesContractAllocationEntity, npc_sp_res_getcon_converalloclst_Result>, IRulesContractAllocationListRepository
    {
        public RulesContractAllocationListRepository() : base(ResProcNames.RulesContractAllocationList)
        {
        }

        protected override List<RulesContractAllocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_converalloclst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractAllocationEntity
                    {
                        ContractAllocationOptionId = a.contract_alloc_option_id,
                        MadeForMarketDesc = a.mfm_desc,
                        ProductType = a.product_type,
                        ProductLength = a.product_length,
                        BeginReleaseDate = a.begin_release_dt,
                        EndReleaseDate = a.end_release_dt,
                        AllocationOption = a.allocation_option,
                    }).ToList();
        }
    }

    public class RulesContractAllocationDetailRepository : GenericSPRepository<RulesContractAllocationEntity, npc_sp_res_getcon_converallocdetail_Result>, IRulesContractAllocationDetailRepository
    {
        public RulesContractAllocationDetailRepository() : base(ResProcNames.RulesContractAllocationDetail)
        {
        }

        protected override List<RulesContractAllocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_converallocdetail_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractAllocationEntity
                    {
                        MadeForMarketCode = a.mfm_cd,
                        ProductTypeCode = a.product_type_cd,
                        BeginReleaseDate = a.begin_release_dt,
                        EndReleaseDate = a.end_release_dt,
                        AllocationOptionCode = a.allocation_option_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ProductLengthCode = a.product_length_cd,
                    }).ToList();
        }
    }

    public class RulesContractAllocationAUDRepository : GenericSPRepository<RulesContractAllocationEntity, npc_sp_res_updcon_converallocdetail_Result>, IRulesContractAllocationAUDRepository
    {
        public RulesContractAllocationAUDRepository() : base(ResProcNames.RulesContractAllocationAUD)
        {
        }
    }
    #endregion

    #region Rules Contract Hierarchy
    public class RulesContractGuildDetailRepository : GenericSPRepository<RulesContractGuildEntity, npc_sp_res_getcon_conguilddetaillst_Result>, IRulesContractGuildDetailRepository
    {
        public RulesContractGuildDetailRepository() : base(ResProcNames.RulesContractGuildDetail,true)
        {
        }

        protected override List<RulesContractGuildEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_conguilddetaillst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractGuildEntity
                    {
                        ReportingName = a.reporting_name,
                        GuildEffectiveDate = a.guild_eff_dt,
                        PymtMinThresholdAmount = a.pymt_min_threshold_amt,
                        TestPymtDesc = a.test_pymt_cd_1,
                        Comment = a.comment,
                        TestPymtCode = a.test_pymt_cd_2,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class RulesContractGuildAUDRepository : GenericSPRepository<RulesContractGuildEntity, npc_sp_res_updcon_conguilddetail_Result>, IRulesContractGuildAUDRepository
    {
        public RulesContractGuildAUDRepository() : base(ResProcNames.RulesContractGuildAUD)
        {
        }
    }

    public class RulesContractContractDetailRepository : GenericSPRepository<RulesContractContractEntity, npc_sp_res_getcon_condetail_Result>, IRulesContractContractDetailRepository
    {
        public RulesContractContractDetailRepository() : base(ResProcNames.RulesContractContractDetail)
        {
        }

        protected override List<RulesContractContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_condetail_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractContractEntity
                    {
                        NewEffectiveDate = a.No_column_name1,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        Comment = a.comment,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class RulesContractContractAUDRepository : GenericSPRepository<RulesContractContractEntity, npc_sp_res_updcon_condetail_net_Result>, IRulesContractContractAUDRepository
    {
        public RulesContractContractAUDRepository() : base(ResProcNames.RulesContractContractAUD, 6)
        {
        }
    }

    public class RulesContractVersionDetailRepository : GenericSPRepository<RulesContractVersionEntity, npc_sp_res_getcon_converdetail_Result>, IRulesContractVersionDetailRepository
    {
        public RulesContractVersionDetailRepository() : base(ResProcNames.RulesContractVersionDetail)
        {
        }

        protected override List<RulesContractVersionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_converdetail_Result> spResult)
        {
            return (from a in spResult
                    select new RulesContractVersionEntity
                    {
                        VersionNameId = a.version_name_id,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        ReleaseDate = a.release_dt,
                        Comment = a.comment,
                        BasicGuildIndicator = a.basic_guild_ind,
                        AirReleaseExpDate = a.air_release_exp_dt,
                        ParentContractVersionId = a.parent_contract_version_id,
                        MinCeilingRatio = a.min_ceiling_ratio,
                        AllocationOptionCode = a.allocation_option_cd,
                        PensionCeilingRatioIndicator = a.pension_ceiling_ratio_ind,
                        PensionCeilingBaseCode = a.pension_ceiling_base_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class RulesContractVersionAUDRepository : GenericSPRepository<RulesContractVersionEntity, npc_sp_res_updcon_converdetail_net_Result>, IRulesContractVersionAUDRepository
    {
        public RulesContractVersionAUDRepository() : base(ResProcNames.RulesContractVersionAUD,19)
        {
        }
    }
    #endregion
}