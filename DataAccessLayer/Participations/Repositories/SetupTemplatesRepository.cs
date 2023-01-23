using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Terr Template
    public class SetupTempTerrTemplateRepository : GenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_gettemp_terrLst_Result>, ISetupTempTerrTemplateRepository
    {
        public SetupTempTerrTemplateRepository() : base(ParProcNames.SetupTempTerrTempList)
        {
        }

        protected override List<SetupTempTerrTemplateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_terrLst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTerrTemplateEntity
                    {
                        TerritoryTemplateId = a.terr_template_id,
                        TerritoryTemplateDescription = a.terr_template_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt
                    }).ToList();
        }
    }

    public class SetupTempTerrTemplateDetailRepository : GenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_gettemp_terrdetail_Result>, ISetupTempTerrTemplateDetailRepository
    {
        public SetupTempTerrTemplateDetailRepository() : base(ParProcNames.SetupTempTerrTempDetail)
        {
        }

        protected override List<SetupTempTerrTemplateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_terrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTerrTemplateEntity
                    {
                        ApplicationId = a.application_id,
                        TerritoryTemplateId = a.terr_template_id,
                        TerritoryTemplateDescription = a.terr_template_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupTempTerrTemplateAUDRepository : GenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_updtemp_terrdetail_Result>, ISetupTempTerrTemplateAUDRepository
    {
        public SetupTempTerrTemplateAUDRepository() : base(ParProcNames.SetupTempTerrTempAUD)
        {
        }
    }

    public class SetupTempTerrTemplateSaveAsRepository : GenericSPRepository<SetupTempTerrTemplateEntity, npc_sp_par_updtemp_terrdetail_Result>, ISetupTempTerrTemplateSaveAsRepository
    {
        public SetupTempTerrTemplateSaveAsRepository() : base(ParProcNames.SetupTempTerrTempSaveAs)
        {
        }
    }
    #endregion

    #region Fee Template
    public class SetupTempFeeTemplateRepository : GenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feelst_Result>, ISetupTempFeeTemplateRepository
    {
        public SetupTempFeeTemplateRepository() : base(ParProcNames.SetupTempFeeTempList)
        {
        }

        protected override List<SetupTempFeeTemplateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_feelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempFeeTemplateEntity
                    {
                        FeeTemplateId = a.fee_template_id,
                        FeeTemplateDescription = a.fee_template_desc,
                        EffectiveDateFormatted = a.No_Column_Name1,
                        ExpirationDateFormatted = a.No_Column_Name2,
                        TerritoryTemplateId = a.terr_Template_id,
                        DefaultFeeTemplateIndicator = a.default_fee_temp_ind
                    }).ToList();
        }
    }
    public class SetupTempFeeTemplateSaveAsDetailRepository : GenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feesaveas_Result>, ISetupTempFeeTemplateSaveAsDetailRepository
    {
        public SetupTempFeeTemplateSaveAsDetailRepository() : base(ParProcNames.SetupTempFeeTempSaveAsDetail)
        {
        }

        protected override List<SetupTempFeeTemplateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_feesaveas_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempFeeTemplateEntity
                    {
                        FeeTemplateId = a.fee_template_id,
                        FeeTemplateDescription = a.fee_template_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupTempFeeTemplateSaveAsUpdateRepository : GenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_updtemp_feesaveas_Result>, ISetupTempFeeTemplateSaveAsUpdateRepository
    {
        public SetupTempFeeTemplateSaveAsUpdateRepository() : base(ParProcNames.SetupTempFeeTempSaveAsAUD)
        {
        }
    }

    public class SetupTempFeeTemplateDetailRepository : GenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_gettemp_feedetail_Result>, ISetupTempFeeTemplateDetailRepository
    {
        public SetupTempFeeTemplateDetailRepository() : base(ParProcNames.SetupTempFeeTempDetail)
        {
        }

        protected override List<SetupTempFeeTemplateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_feedetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempFeeTemplateEntity
                    {
                        FeeTemplateDescription = a.fee_template_desc,
                        EffectiveDateFormatted = a.No_Column_Name1,
                        ExpirationDateFormatted = a.No_Column_Name2,
                        TerritoryTemplateId = a.terr_template_id,
                        DefaultFeeTemplateIndicator = a.default_fee_temp_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupTempFeeTemplateAUDRepository : GenericSPRepository<SetupTempFeeTemplateEntity, npc_sp_par_updtemp_feedetail_Result>, ISetupTempFeeTemplateAUDRepository
    {
        public SetupTempFeeTemplateAUDRepository() : base(ParProcNames.SetupTempFeeTempAUD)
        {
        }
    }
    #endregion

    #region Terr Template Territory
    public class SetupTempTerrTemplateTerrListRepository : GenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_gettemp_terrhierlst_Result>, ISetupTempTerrTemplateTerrListRepository
    {
        public SetupTempTerrTemplateTerrListRepository() : base(ParProcNames.SetupTempTerrTempTerritoryList)
        {
        }

        protected override List<TerritoryHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_terrhierlst_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyTreeModel
                    {
                        NodeId = a.ID,
                        NodeParentId = a.ID2,
                        NodeLevelNumber = a.level_no,
                        NodeDescription = a.short_nm,
                        LanguageCode = a.lang_cd,
                        TerrTemplateId = a.terr_Template_id,
                        RootTerritory = a.root_terr,
                        TerritoryCode = a.terr_cd,
                        TerritoryTypeCode = a.terr_type_cd,
                        No_column_name1 = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupTempTerrTemplateTerrDetailRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_gettemp_terrhierdetail_Result>, ISetupTempTerrTemplateTerrDetailRepository
    {
        public SetupTempTerrTemplateTerrDetailRepository() : base(ParProcNames.SetupTempTerrTempTerritoryDetail)
        {
        }

        protected override List<TerritoryHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_terrhierdetail_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyEntity
                    {

                        TerritoryCode = a.terr_cd,
                        TerritoryTypeCode = a.terr_type_cd,
                        TerrTemplateDescription = a.terr_type_desc,
                        LongName = a.terr_nm,
                        ShortName = a.short_nm,
                        LanguageCode = a.lang_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupTempTerrTemplateTerrADURepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updtemp_terrhierdetail_Result>, ISetupTempTerrTemplateTerrADURepository
    {
        public SetupTempTerrTemplateTerrADURepository() : base(ParProcNames.SetupTempTerrTempTerritoryAUD)
        {
        }
    }

    public class SetupTempTerrTemplateTerrMoveToUpdateRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updtemp_terrhiercm_Result>, ISetupTempTerrTemplateTerrMoveToUpdateRepository
    {
        public SetupTempTerrTemplateTerrMoveToUpdateRepository() : base(ParProcNames.SetupTempTerrTempTerritoryMoveToUpdate)
        {
        }
    }
    public class SetupTempTerrTemplateTerrIdentifyNewListRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_gettemp_terrnewlst_Result>, ISetupTempTerrTemplateTerrIdentifyNewListRepository
    {
        public SetupTempTerrTemplateTerrIdentifyNewListRepository() : base(ParProcNames.SetupTempTerrTempTerritoryIdentifyNewList)
        {
        }
        protected override List<TerritoryHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_terrnewlst_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyEntity
                    {
                        TerritoryTypeCode = a.terr_type_cd,
                        NodeId = a.ID,
                        nodeDescription = a.short_nm,
                        RootTerritoryCode = a.parent_name,
                    }).ToList();
        }
    }
    public class SetupTempTerrTemplateTerrIdentifyNewUpdateRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updtemp_terrnewcopy_Result>, ISetupTempTerrTemplateTerrIdentifyNewUpdateRepository
    {
        public SetupTempTerrTemplateTerrIdentifyNewUpdateRepository() : base(ParProcNames.SetupTempTerrTempTerritoryIdentifyNewUpdate)
        {
        }
    }
    #endregion

    #region Stmt Template
    public class SetupTempStmtTempWizardOrderRepository : GenericSPRepository<SetupTempStmtTemplateWizardOrderEntity, npc_sp_par_getwiz_lst_Result>, ISetupTempStmtTempWizardOrderRepository
    {
        public SetupTempStmtTempWizardOrderRepository() : base(ParProcNames.SetupTempStmtTempWizardOrder)
        {
        }

        protected override List<SetupTempStmtTemplateWizardOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_lst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempStmtTemplateWizardOrderEntity
                    {
                        VersionId = a.version_id,
                        StmtItemDescription = a.stmt_item_desc,
                        WizardSequenceNumber = a.wizard_seq_nbr
                    }).ToList();
        }
    }

    public class SetupTempStmtTempWizardOrderResequenceRepository : GenericSPRepository<SetupTempStmtTemplateWizardOrderEntity, npc_sp_par_updset_wizseq_Result>, ISetupTempStmtTempWizardOrderResequenceRepository
    {
        public SetupTempStmtTempWizardOrderResequenceRepository() : base(ParProcNames.SetupTempStmtTempWizardOrderResequence)
        {
        }
    }
    #endregion

    #region Setup Templates List Management Exception Report
    public class SetupTempListMgmtExceptionReportListRepository : GenericSPRepository<SetupTempListMgmtExceptionReportEntity, npc_sp_par_gettemp_chgmgr_report_Result>, ISetupTempListMgmtExceptionReportListRepository
    {
        public SetupTempListMgmtExceptionReportListRepository() : base(ParProcNames.SetupTempListMgmtExceptionReportList)
        {
        }

        protected override List<SetupTempListMgmtExceptionReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgr_report_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempListMgmtExceptionReportEntity
                    {
                        StatementNumber = a.stmt_nbr,
                        ContractNumber = a.contract_nbr,
                        ContractGroupDescription = a.contract_group_desc,
                        Participant = a.participant,
                        StatementDescription = a.stmt_desc,
                        TemplateChgMgrDetailId = a.template_chgmgr_detail_id,
                        TemplateChgMgrId = a.template_chgmgr_id,
                        ExceptionIndicator = a.exception_ind,
                        SelectedIndicator = a.selected_ind,
                        ContractId = a.contract_id,
                        ParentTerritoryCode = a.parent_terr_cd,
                        ChildTerritoryCode = a.child_terr_cd,
                        StatementId = a.stmt_id,
                        VersionId = a.version_id,
                        RepSection = a.rep_section,
                        Sort = a.sort,
                        Sort2 = a.sort2,
                        Sort3 = a.sort3,
                        ItemDescription = a.item_desc,
                        Itemcode = a.item_cd,
                        ItemCategory = a.item_category,
                        Effectivedate = a.eff_dt,
                        Expirationdate = a.exp_dt,
                        ExcludeFromCalcIndicator = a.exclude_from_calc,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        RepeatAsSchAcolumn = a.rpt_as_scha_column,
                        DbLocationcode = a.db_location_cd,
                        Mode = a.mode,
                        Column01 = a.col01,
                        Column02 = a.col02,
                        Column03 = a.col03,
                        Column04 = a.col04,
                        Column05 = a.col05,
                        Column06 = a.col06,
                        Column07 = a.col07,
                        Column08 = a.col08,
                        Column09 = a.col09,
                        Column10 = a.col10,
                        Column11 = a.col11,
                        Column12 = a.col12,
                        Column13 = a.col13,
                        Column14 = a.col14,
                        Column15 = a.col15,
                        Column16 = a.col16,
                        Column17 = a.col17,
                        Column18 = a.col18,
                        Column19 = a.col19,
                        Column20 = a.col20,
                        Column21 = a.col21,
                        Column22 = a.col22,
                        Column23 = a.col23,
                        Column24 = a.col24,
                        Column25 = a.col25,
                        Column26 = a.col26,
                        Column27 = a.col27,
                        Column28 = a.col28,
                        Column29 = a.col29,
                        Column30 = a.col30,
                        Column31 = a.col31,
                        Column32 = a.col32,
                        Column33 = a.col33,
                        Column34 = a.col34,
                        Column35 = a.col35,
                        Column36 = a.col36,
                        Column37 = a.col37,
                        Column38 = a.col38,
                        Column39 = a.col39,
                        Column40 = a.col40,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        ItemCategoryDescription = a.item_category_desc,
                    }).ToList();
        }
    }
    public class SetupTempListMgmtExceptionReportDetailRepository : GenericSPRepository<SetupTempListMgmtExceptionReportEntity, npc_sp_par_gettemp_chgmgrdetail_Result>, ISetupTempListMgmtExceptionReportDetailRepository
    {
        public SetupTempListMgmtExceptionReportDetailRepository() : base(ParProcNames.SetupTempListMgmtExceptionReportDetail)
        {
        }

        protected override List<SetupTempListMgmtExceptionReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempListMgmtExceptionReportEntity
                    {
                        ChangeDescription = a.change_desc,
                        ExistItemCode = a.exist_item_cd,
                        NewItemCode = a.new_item_cd,
                        IncludeExcCompareIndicator = a.incexc_compare_ind,
                        IncludeExcUpdateIndicator = a.incexc_update_ind,
                        MinMaxCompareIndicator = a.minmax_compare_ind,
                        MinMaxUpdateIndicator = a.minmax_update_ind,
                        CellRowLabel = a.cell_row_label,
                        CellColumnLabel = a.cell_column_label,
                        CellItemCode = a.cell_item_cd,
                        CellRowNumber = a.cell_row_nbr,
                        ColumnSequenceNumber = a.column_seq_nbr,
                        ColIncExcCompareIndicator = a.col_incexc_compare_ind,
                        ColIncExcUpdateIndicator = a.col_incexc_update_ind,
                        MatchesAreExcepIndicator = a.matches_are_excep_ind,
                        TerritoryName = a.terr_name,
                        ExistingTerritoryCode = a.exist_terr_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        RefreshedBy = a.refreshed_by,
                        RefreshedDate = a.refreshed_dt,
                        ChangesAppliedIndicator = a.changes_applied_ind
                    }).ToList();
        }
    }
    #endregion

    #region Template Mgmt
    public class SetupTempTerrTemplateMgmtListRepository : GenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrlst_Result>, ISetupTempTerrTemplateMgmtListRepository
    {
        public SetupTempTerrTemplateMgmtListRepository() : base(ParProcNames.SetupTempTemplateMgmtList)
        {
        }

        protected override List<SetupTempTerrTemplateMgmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTerrTemplateMgmtEntity
                    {
                        TemplateChgMgrId = a.template_chgmgr_id,
                        ChangeDesc = a.change_desc,
                        ExceptionCount = a.exception_count,
                        CreatedDate = a.created_dt,
                        RefreshedDate = a.refreshed_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }
    public class SetupTempTerrTemplateMgmtDetailRepository : GenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_Result>, ISetupTempTerrTemplateMgmtDetailRepository
    {
        public SetupTempTerrTemplateMgmtDetailRepository() : base(ParProcNames.SetupTempTemplateMgmtDetail)
        {
        }
        protected override List<SetupTempTerrTemplateMgmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTerrTemplateMgmtEntity
                    {
                        ChangeDesc = a.change_desc,
                        ExistItemCode = a.exist_item_cd,
                        NewItemCode = a.new_item_cd,
                        IncExcCompareIndicator = a.incexc_compare_ind,
                        IncExcUpdateIndicator = a.incexc_update_ind,
                        MinMaxCompareIndicator = a.minmax_compare_ind,
                        MinMaxUpdateIndicator = a.minmax_update_ind,
                        CellRowLabel = a.cell_row_label,
                        CellColumnLabel = a.cell_column_label,
                        CellItemCode = a.cell_item_cd,
                        CellRowNumber = a.cell_row_nbr,
                        ColumnSeqNumber = a.column_seq_nbr,
                        ColIncExcCompareIndicator = a.col_incexc_compare_ind,
                        ColIncExcUpdateIndicator = a.col_incexc_update_ind,
                        MatchesAreExcepIndicator = a.matches_are_excep_ind,
                        TerrName = a.terr_name,
                        ExistTerrCode = a.exist_terr_cd,
                        NewTerrCode = a.new_terr_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        RefreshedBy = a.refreshed_by,
                        RefreshedDate = a.refreshed_dt,
                        ChangesAppliedIndicator = a.changes_applied_ind
                    }).ToList();
        }
    }
    public class SetupTempTerrTemplateMgmtADURepository : GenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_updtemp_chgmgrdetail_Result>, ISetupTempTerrTemplateMgmtADURepository
    {
        public SetupTempTerrTemplateMgmtADURepository() : base(ParProcNames.SetupTempTemplateMgmtAUD)
        {
        }
    }
    public class SetupTempTerrTemplateMgmtTerrListRepository : GenericSPRepository<TerritoryShortEntity, npc_sp_par_gettemp_chgmgrdetail_terrflyoff_Result>, ISetupTempTerrTemplateMgmtTerrListRepository
    {
        public SetupTempTerrTemplateMgmtTerrListRepository() : base(ParProcNames.SetupTempTemplateMgmtTerritoryFlyoff)
        {
        }

        protected override List<TerritoryShortEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetail_terrflyoff_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryShortEntity
                    {
                        TerritoryCode = a.terr_cd,
                        ShortName = a.short_nm
                    }).ToList();
        }
    }
    public class SetupTempTerrTemplateMgmtValidateRepository : GenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_validate_Result>, ISetupTempTerrTemplateMgmtValidateRepository
    {
        public SetupTempTerrTemplateMgmtValidateRepository() : base(ParProcNames.SetupTempTemplateMgmtValidate)
        {
        }
    }
    public class SetupTempTemplateMgmtLayoutItemFlyoffRepository : GenericSPRepository<SetupTempTerrTemplateMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_itemflyoff_Result>, ISetupTempTemplateMgmtLayoutItemFlyoffRepository
    {
        public SetupTempTemplateMgmtLayoutItemFlyoffRepository() : base(ParProcNames.SetupTempTemplateMgmtLayoutItemFlyoff, true)
        {
        }
    }
    #endregion

    #region Setup Template List Mgmt
    public class SetupTempListMgmtCountRepository : GenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetaillst_count_Result>, ISetupTempListMgmtCountRepository
    {
        public SetupTempListMgmtCountRepository() : base(ParProcNames.SetupTempTemplateListMgmtRecCount)
        {
        }

        protected override List<SetupTempTemplateListMgmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetaillst_count_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTemplateListMgmtEntity
                    {
                        TotalRecCount = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupTempListMgmtDetailRepository : GenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetail_Result>, ISetupTempListMgmtDetailRepository
    {
        public SetupTempListMgmtDetailRepository() : base(ParProcNames.SetupTempTemplateListMgmtHeaderDetail)
        {
        }

        protected override List<SetupTempTemplateListMgmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTemplateListMgmtEntity
                    {
                        ChangeDescription = a.change_desc,
                        ExistItemCode = a.exist_item_cd,
                        NewItemCode = a.new_item_cd,
                        IncludeExcCompareIndicator = a.incexc_compare_ind,
                        IncludeExcUpdateIndicator = a.incexc_update_ind,
                        MinMaxCompareIndicator = a.minmax_compare_ind,
                        MinMaxUpdateIndicator = a.minmax_update_ind,
                        CellRowLabel = a.cell_row_label,
                        CellColumnLabel = a.cell_column_label,
                        CellItemCode = a.cell_item_cd,
                        CellRowNumber = a.cell_row_nbr,
                        ColumnSequenceNumber = a.column_seq_nbr,
                        ColIncExcCompareIndicator = a.col_incexc_compare_ind,
                        ColIncExcUpdateIndicator = a.col_incexc_update_ind,
                        MatchesAreExcepIndicator = a.matches_are_excep_ind,
                        TerritoryName = a.terr_name,
                        ExistingTerritoryCode = a.exist_terr_cd,
                        NewTerritoryCode = a.new_terr_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        RefreshedBy = a.refreshed_by,
                        RefreshedDate = a.refreshed_dt,
                        ChangesAppliedIndicator = a.changes_applied_ind
                    }).ToList();
        }
    }

    public class SetupTempListMgmtListRepository : GenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_gettemp_chgmgrdetaillst_Result>, ISetupTempListMgmtListRepository
    {
        public SetupTempListMgmtListRepository() : base(ParProcNames.SetupTempTemplateListMgmtList)
        {
        }

        protected override List<SetupTempTemplateListMgmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_chgmgrdetaillst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempTemplateListMgmtEntity
                    {
                        TemplateChgmgrDetailId = a.template_chgmgr_detail_id,
                        SelectedIndicator = a.selected_ind,
                        SelectedIndicatorDB = a.selected_ind,
                        ContractGroupDesc = a.contract_group_desc,
                        ObligNbr = a.oblig_nbr,
                        ParticipantName = a.participant_name,
                        StmtDesc = a.stmt_desc,
                        AddedOn = a.added_on,
                        ExceptionInd = a.exception_ind,
                        ContractId = a.contract_id,
                        StmtId = a.stmt_id,
                        MajorSort = a.major_sort,
                        DisableSelectionInd = a.disable_selection_ind,

                    }).ToList();
        }
    }

    public class SetupTempListMgmtUpdateRepository : GenericSPRepository<SetupTempTemplateListMgmtEntity, npc_sp_par_updtemp_chgmgr_selection_Result>, ISetupTempListMgmtUpdateRepository
    {
        public SetupTempListMgmtUpdateRepository() : base(ParProcNames.SetupTempTemplateListMgmtAUD)
        {
        }
    }
    #endregion

    #region Setup Temp Fee Item
    public class SetupTempFeeItemRepository : GenericSPRepository<SetupTempFeeItemGridModel, npc_sp_par_gettemp_feeitemlst_Result>, ISetupTempFeeItemRepository
    {
        public SetupTempFeeItemRepository() : base(ParProcNames.SetupTempFeeItemList)
        {
        }

        protected override List<SetupTempFeeItemGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_feeitemlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempFeeItemGridModel
                    {
                        StmtItemCode = a.stmt_item_cd,
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc,
                        MfmCode = a.mfm_cd,
                        R2mGroupCode = a.r2m_group_cd,
                        ShortName = a.short_nm,
                        PeriodBegin = a.period_begin,
                        PeriodEnd = a.period_end,
                        FeePercent = a.fee_pct,
                        FeeTemplateId = a.fee_template_id,
                        FeeId = a.fee_id,
                        FeeNumerator = a.fee_numerator,
                        FeeDenominator = a.fee_denominator
                    }).ToList();
        }
    }

    public class SetupTempFeeItemDetailRepository : GenericSPRepository<SetupTempFeeItemEntity, npc_sp_par_gettemp_feeitemdetail_Result>, ISetupTempFeeItemDetailRepository
    {
        public SetupTempFeeItemDetailRepository() : base(ParProcNames.SetupTempFeeItemDetail)
        {
        }

        protected override List<SetupTempFeeItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_gettemp_feeitemdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTempFeeItemEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc,
                        TerrCode = a.terr_cd,
                        MfmCode = a.mfm_cd,
                        R2mGroupCode = a.r2m_group_cd,
                        FeePercent = a.No_Column_Name1,
                        FeeTemplateId = a.fee_template_id,
                        FeeId = a.fee_id,
                        TerrTypeCode = a.terr_type_cd,
                        ShortName = a.short_nm,
                        TerrTemplateId = a.terr_template_id,
                        StmtItemCode = a.stmt_item_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        FeeNumerator = a.fee_numerator,
                        FeeDenominator = a.fee_denominator,
                        PeriodEndDate = a.fee_end_day_id
                    }).ToList();
        }
    }

    public class SetupTempFeeItemAUDRepository : GenericSPRepository<SetupTempFeeItemEntity, npc_sp_par_updtemp_feeitemdetail_Result>, ISetupTempFeeItemAUDRepository
    {
        public SetupTempFeeItemAUDRepository() : base(ParProcNames.SetupTempFeeItemAUD)
        {
        }
    }
    #endregion
}