using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class RulesTablesCalcFormulasListRepository : GenericSPRepository<RulesTablesCalcFormulasGridModel, npc_sp_res_getTVtab_con_formulaLst_Result>, IRulesTablesCalcFormulasListRepository
    {
        public RulesTablesCalcFormulasListRepository() : base(ResProcNames.RulesTablesCalcFormulasList)
        {
        }
    }

    public class RulesTablesCalcFormulasDetailRepository : GenericSPRepository<RulesTablesCalcFormulasEntity, npc_sp_res_getTVtab_con_formulaDetail_Result>, IRulesTablesCalcFormulasDetailRepository
    {
        public RulesTablesCalcFormulasDetailRepository() : base(ResProcNames.RulesTablesCalcFormulasDetail)
        {
        }

        protected override List<RulesTablesCalcFormulasEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_formulaDetail_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesCalcFormulasEntity
                    {
                        FormulaCode = a.formula_cd,
                        FormulaTypeCode = a.formula_type_cd,
                        FormulaDescription = a.formula_desc,
                        UsageBasedIndicator = a.usage_based_ind,
                        RevenueBasedIndicator = a.revenue_based_ind,
                        CalcType = a.calc_type_cd,
                        AggregateMarketIndicator = a.agg_mkt_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class RulesTablesCalcFormulasAUDRepository : GenericSPRepository<RulesTablesCalcFormulasEntity, npc_sp_res_updTVtab_con_formulaDetail_Result>, IRulesTablesCalcFormulasAUDRepository
    {
        public RulesTablesCalcFormulasAUDRepository() : base(ResProcNames.RulesTablesCalcFormulasAUD)
        {
        }
    }

    public class RulesTablesCalcFormulasGuildListRepository : GenericSPRepository<RulesTablesCalcFormulasGuildEntity, npc_sp_res_getTVtab_con_formulaGuildLst_Result>, IRulesTablesCalcFormulasGuildListRepository
    {
        public RulesTablesCalcFormulasGuildListRepository() : base(ResProcNames.RulesTablesCalcFormulasGuildList)
        {
        }

        protected override List<RulesTablesCalcFormulasGuildEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_formulaGuildLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesCalcFormulasGuildEntity
                    {
                        CheckGuild = a.check_guild,
                        StakeholderRoleId = a.stk_role_id,
                        CorporateName = a.corporate_nm,
                        Sequence = a.seq,
                    }).ToList();
        }
    }

    public class RulesTablesCalcFormulasMarketListRepository : GenericSPRepository<RulesTablesCalcFormulasMarketEntity, npc_sp_res_getTVtab_con_formulaMktMtrxLst_Result>, IRulesTablesCalcFormulasMarketListRepository
    {
        public RulesTablesCalcFormulasMarketListRepository() : base(ResProcNames.RulesTablesCalcFormulasMarketList)
        {
        }

        protected override List<RulesTablesCalcFormulasMarketEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_formulaMktMtrxLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesCalcFormulasMarketEntity
                    {
                        CheckMatrix = a.check_matrix,
                        Matrix = a.matrix,
                        MarketMatrixId = a.market_matrix_id,
                    }).ToList();
        }
    }

    public class RulesTablesCalcFormulasMarketMatrixListRepository : GenericSPRepository<RulesTablesCalcFormulasMarketEntity, npc_sp_res_getTVtab_con_formula_mktmtrx_Result>, IRulesTablesCalcFormulasMarketMatrixListRepository
    {
        public RulesTablesCalcFormulasMarketMatrixListRepository() : base(ResProcNames.RulesTablesCalcFormulasMarketMatrixList)
        {
        }

        protected override List<RulesTablesCalcFormulasMarketEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_formula_mktmtrx_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesCalcFormulasMarketEntity
                    {
                        FormulaCode = a.formula_cd,
                        Matrix = a.matrix,
                        MarketMatrixId = a.market_matrix_id,
                    }).ToList();
        }
    }

    #region Time Slot Conversion
    public class RulesTablesTimeSlotConversionListRepository : GenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_getTV_tabtimeslotconvlst_Result>, IRulesTablesTimeSlotConversionListRepository
    {
        public RulesTablesTimeSlotConversionListRepository() : base(ResProcNames.RulesTablesTimeSlotConversionList)
        {
        }

        protected override List<RulesTablesTimeSlotConversionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_tabtimeslotconvlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesTimeSlotConversionEntity
                    {
                        ProductLengthCode = a.product_length_cd,
                        RunTime = a.run_time,
                        SystemCodeDescription = a.system_code_desc,
                    }).ToList();
        }
    }

    public class RulesTablesTimeSlotConversionDetailRepository : GenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_getTV_tabtimeslotconvdtl_Result>, IRulesTablesTimeSlotConversionDetailRepository
    {
        public RulesTablesTimeSlotConversionDetailRepository() : base(ResProcNames.RulesTablesTimeSlotConversionDetail)
        {
        }

        protected override List<RulesTablesTimeSlotConversionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_tabtimeslotconvdtl_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesTimeSlotConversionEntity
                    {
                        ProductLengthCode = a.product_length_cd,
                        RunTime = a.run_time,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class RulesTablesTimeSlotConversionAUDRepository : GenericSPRepository<RulesTablesTimeSlotConversionEntity, npc_sp_res_updTV_tabtimeslotconvdtl_Result>, IRulesTablesTimeSlotConversionAUDRepository
    {
        public RulesTablesTimeSlotConversionAUDRepository() : base(ResProcNames.RulesTablesTimeSlotConversionAUD)
        {
        }
    }
    #endregion

    #region Allocation Base List
    public class RulesTablesAllocationBaseListRepository : GenericSPRepository<RulesTablesAllocationBaseEntity, npc_sp_res_getTV_taballocbaselst_Result>, IRulesTablesAllocationBaseListRepository
    {
        public RulesTablesAllocationBaseListRepository() : base(ResProcNames.RulesTablesAllocationBaseList)
        {
        }

        protected override List<RulesTablesAllocationBaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_taballocbaselst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesAllocationBaseEntity
                    {
                        ProductId = a.product_id,
                        R2MCode = a.r2m_cd,
                        AllocationBaseCode = a.alloc_base_cd,
                        R2MDesc = a.r2m_desc,
                        AllocatedBase = a.alloc_base,
                        OverrideIndicator = a.override_ind
                    }).ToList();
        }
    }

    public class RulesTablesAllocationBaseAUDRepository : GenericSPRepository<RulesTablesAllocationBaseListEntity, npc_sp_res_updTV_allocationBaseDtl_Result>, IRulesTablesAllocationBaseAUDRepository
    {
        public RulesTablesAllocationBaseAUDRepository() : base(ResProcNames.RulesTablesAllocationBaseAUD)
        {
        }
    }
    #endregion

    #region SAP Market Format Mapping List
    public class RulesTablesSAPMktFmtMappingListRepository : GenericSPRepository<RulesTablesSAPMktFmtMappingEntity, npc_sp_res_get_SAP_Market_Format_Mapping_List_Result>, IRulesTablesSAPMktFmtMappingListRepository
    {
        public RulesTablesSAPMktFmtMappingListRepository() : base(ResProcNames.RulesTablesSAPMktFmtMappingList)
        {
        }
        protected override List<RulesTablesSAPMktFmtMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_SAP_Market_Format_Mapping_List_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesSAPMktFmtMappingEntity
                    {
                        XrefId = a.xref_id,
                        MarketGroupCode = a.r2m_group_cd,
                        FormatCode = a.format_cd,
                        MarketCode = a.market_cd
                    }).ToList();
        }
    }

    public class RulesTablesSAPMktFmtMappingAUDRepository : GenericSPRepository<RulesTablesSAPMktFmtMappingListEntity, npc_sp_res_upd_SAP_Market_Format_Mapping_List_Result>, IRulesTablesSAPMktFmtMappingAUDRepository
    {
        public RulesTablesSAPMktFmtMappingAUDRepository() : base(ResProcNames.RulesTablesSAPMktFmtMappingAUD)
        {
        }
    }
    #endregion

    #region SAP GL Account Mapping List
    public class RulesTablesSAPGLAccMktMappingListRepository : GenericSPRepository<RulesTablesSAPGLAccMappingEntity, npc_sp_res_get_SAP_GL_Account_Mapping_List_Result>, IRulesTablesSAPGLAccMktMappingListRepository
    {
        public RulesTablesSAPGLAccMktMappingListRepository() : base(ResProcNames.RulesTablesSAPGLAccMappingList)
        {
        }
        protected override List<RulesTablesSAPGLAccMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_SAP_GL_Account_Mapping_List_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesSAPGLAccMappingEntity
                    {
                        XrefId = a.xref_id,
                        Account = a.account,
                        InternalOrder = a.internal_order,
                        GuildStakeRoleId = a.guild_stk_role_id
                    }).ToList();
        }
    }

    public class RulesTablesSAPGLAccMktMappingAUDRepository : GenericSPRepository<RulesTablesSAPGLAccMappingListEntity, npc_sp_res_upd_SAP_GL_Account_Mapping_List_Result>, IRulesTablesSAPGLAccMktMappingAUDRepository
    {
        public RulesTablesSAPGLAccMktMappingAUDRepository() : base(ResProcNames.RulesTablesSAPGLAccMappingAUD)
        {
        }
    }
    #endregion

    #region Rules Tables Platform Maintenance
    public class RulesTablesPlatformMaintenanceRepository : GenericSPRepository<RulesTablesPlatformMaintenanceGridModel, npc_sp_res_getTVtab_con_platformLst_Result>, IRulesTablesPlatformMaintenanceRepository
    {
        public RulesTablesPlatformMaintenanceRepository() : base(ResProcNames.RulesTablesPlatformMaintenanceList, true)
        {
        }
        protected override List<RulesTablesPlatformMaintenanceGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_platformLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesPlatformMaintenanceGridModel
                    {
                        PlatformId = a.platform_id,
                        PlatformName = a.platform_name
                    }).ToList();
        }
    }

    public class RulesTablesPlatformMaintenanceAUDRepository : GenericSPRepository<RulesTablesPlatformMaintenanceGridModel, npc_sp_res_updTV_platformLst_Result>, IRulesTablesPlatformMaintenanceAUDRepository
    {
        public RulesTablesPlatformMaintenanceAUDRepository() : base(ResProcNames.RulesTablesPlatformMaintenanceAUD)
        {
        }
    }
    #endregion

    #region Rules Tables Platform Maintenance Subscriber 
    public class RulesTablesPlatformSubscriberMaintenanceRepository : GenericSPRepository<RulesTablesPlatformSubscriberMaintenanceGridModel, npc_sp_res_getTVtab_con_platform_subscriber_countLst_Result>, IRulesTablesPlatformSubscriberMaintenanceRepository
    {
        public RulesTablesPlatformSubscriberMaintenanceRepository() : base(ResProcNames.RulesTablesPlatformSubscriberMaintenanceList, true)
        {
        }
        protected override List<RulesTablesPlatformSubscriberMaintenanceGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVtab_con_platform_subscriber_countLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTablesPlatformSubscriberMaintenanceGridModel
                    {
                        PlatformsubscribercountId = a.platform_subscriber_count_id,
                        PlatformId = a.platform_id,
                        PlatformName = a.platform_name,
                        R2MGroupCode = a.r2m_group_cd,
                        R2MGroupDescription = a.r2m_group_desc,
                        EffectiveDate = a.eff_dt != null ? a.eff_dt.ToString("MM/dd/yyyy") : null,                        
                        SubscriberCount = a.subscriber_count
                    }).ToList();
        }
    }

    public class RulesTablesPlatformSubscriberMaintenanceAUDRepository : GenericSPRepository<RulesTablesPlatformSubscriberMaintenanceGridModel, npc_sp_res_updTV_platform_subscriber_count_Result>, IRulesTablesPlatformSubscriberMaintenanceAUDRepository
    {
        public RulesTablesPlatformSubscriberMaintenanceAUDRepository() : base(ResProcNames.RulesTablesPlatformSubscriberMaintenanceAUD)
        {
        }
    }
    #endregion
}