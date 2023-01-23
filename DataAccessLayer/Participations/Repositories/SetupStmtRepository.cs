using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Setup Stmt Main
    public class SetupStmtHierarchyRepository : GenericSPRepository<SetupStmtHierarchyTreeModel, npc_sp_par_getset_stmtlst_Result>, ISetupStmtHierarchyRepository
    {
        public SetupStmtHierarchyRepository() : base(ParProcNames.SetupStmtHierarchy)
        {
        }
        protected override List<SetupStmtHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtlst_Result> spResult)
        {
            List<SetupStmtHierarchyTreeModel> stmtEntityList = new List<SetupStmtHierarchyTreeModel>();
            stmtEntityList = (from a in spResult
                              select new SetupStmtHierarchyTreeModel
                              {
                                  NodeId = a.child,
                                  NodeParentId = a.parent,
                                  NodeType = System.Text.RegularExpressions.Regex.Replace(a.child, @"\d", string.Empty),
                                  NodeDescription = a.lvl_desc,
                                  StatementId = a.stmtid,
                                  NodeId1 = a.stmtid.ToString(),
                                  StmtSequenceNumber = a.stmt_seq_nbr,
                                  NodeLevelNumber = a.lvl_nbr
                              }).ToList();
            return stmtEntityList;
        }
    }

    public class SetupStmtSearchRepository : GenericSPRepository<SetupStmtSearchEntity, npc_sp_par_getset_stmtsrch_Result>, ISetupStmtSearchRepository
    {
        public SetupStmtSearchRepository() : base(ParProcNames.SetupStmtSearch)
        {
        }
        protected override List<SetupStmtSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtsrch_Result> spResult)
        {
            List<SetupStmtSearchEntity> stmtEntityList = new List<SetupStmtSearchEntity>();
            stmtEntityList = (from a in spResult
                              select new SetupStmtSearchEntity
                              {
                                  ParticipantDepartmentCode = a.part_dept_cd,
                                  GroupId = a.group_id,
                                  PartCode = a.PARTCD,
                                  ContractId = a.contract_id,
                                  StatementId = a.stmt_id,
                                  ObligationNumber = a.Obligation_Nbr,
                                  ContractGroupDescription = a.contract_group_desc,
                                  StatementDescription = a.stmt_desc,
                                  StakeholderName = a.stk_name
                              }).ToList();
            return stmtEntityList;
        }
    }

    public class SetupStmtProductDetailRepository : GenericSPRepository<ContractProductEntity, npc_sp_par_getset_stmtproddetail_Result>, ISetupStmtProductDetailRepository
    {
        public SetupStmtProductDetailRepository() : base(ParProcNames.SetupStmtProductDetail)
        {
        }

        protected override List<ContractProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtproddetail_Result> spResult)
        {
            return (from a in spResult
                    select new ContractProductEntity
                    {
                        ProductTitle = a.product_title,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        AllocatedPercent = a.alloc_pct,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by
                    }).ToList();
        }
    }
    public class SetupStmtProductUpdateDeleteRepository : GenericSPRepository<ContractProductEntity, npc_sp_par_updset_stmtproddetail_Result>, ISetupStmtProductUpdateDeleteRepository
    {
        public SetupStmtProductUpdateDeleteRepository() : base(ParProcNames.SetupStmtProductDetailUpdate)
        {
        }
    }

    public class StmtDocumentAssignDetailRepository : GenericSPRepository<DocumentBaseEntity, npc_sp_par_getset_stmtassigneddocuments_Result>, IStmtDocumentAssignDetailRepository
    {
        public StmtDocumentAssignDetailRepository() : base(ParProcNames.SetupStmtDocumentAssignedDetail)
        {
        }

        protected override List<DocumentBaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtassigneddocuments_Result> spResult)
        {
            return (from a in spResult
                    select new DocumentBaseEntity
                    {
                        Document = a.document,
                        DocumentId = a.stmt_document_cd
                    }).ToList();
        }
    }

    public class StmtDocumentUnAssignDetailRepository : GenericSPRepository<DocumentBaseEntity, npc_sp_par_getset_stmtunassigneddocuments_Result>, IStmtDocumentUnAssignDetailRepository
    {
        public StmtDocumentUnAssignDetailRepository() : base(ParProcNames.SetupStmtDocumentUnAssignedDetail)
        {
        }

        protected override List<DocumentBaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtunassigneddocuments_Result> spResult)
        {
            return (from a in spResult
                    select new DocumentBaseEntity
                    {
                        Document = a.document,
                        DocumentId = a.stmt_document_cd
                    }).ToList();
        }
    }
    public class StmtDocumentAssignRemoveUpdateRepository : GenericSPRepository<DocumentBaseEntity, npc_sp_par_updset_stmtproddetail_Result>, IStmtDocumentAssignRemoveUpdateRepository
    {
        public StmtDocumentAssignRemoveUpdateRepository() : base(ParProcNames.SetupStmtDocumentMappingUpdate)
        {
        }
    }

    public class SetupStmtSelectionRangeAUDRepository : GenericSPRepository<SetupStmtSelectionRangeEntity, npc_sp_par_updset_stmtseldetail_Result>, ISetupStmtSelectionRangeAUDRepository
    {
        public SetupStmtSelectionRangeAUDRepository() : base(ParProcNames.SetupStmtSelectionRangeAUD)
        {
        }
    }
    public class SetupStmtSelectionRangeDetailsRepository : GenericSPRepository<SetupStmtSelectionRangeEntity, npc_sp_par_getset_stmtseldetail_Result>, ISetupStmtSelectionRangeDetailsRepository
    {
        public SetupStmtSelectionRangeDetailsRepository() : base(ParProcNames.SetupStmtSelectionRangeDetails)
        {
        }
        protected override List<SetupStmtSelectionRangeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtseldetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtSelectionRangeEntity
                    {
                        StmtId = a.stmt_id,
                        RangeId = a.range_id,
                        ProductNumberType = a.prod_nbr_type,
                        FromProductNumber = a.from_product_nbr,
                        ToProductNumber = a.to_product_nbr,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class SetupStmtIncludeExcludeAUDRepository : GenericSPRepository<SetupStmtIncludeExcludeEntity, npc_sp_par_updset_stmtincexcdetail_Result>, ISetupStmtIncludeExcludeAUDRepository
    {
        public SetupStmtIncludeExcludeAUDRepository() : base(ParProcNames.SetupStmtInludeExcludeAUD)
        {

        }
    }
    public class SetupStmtIncludeExcludeDetailsRepository : GenericSPRepository<SetupStmtIncludeExcludeEntity, npc_sp_par_getset_stmtincexcdetail_Result>, ISetupStmtIncludeExcludeDetailsRepository
    {
        public SetupStmtIncludeExcludeDetailsRepository() : base(ParProcNames.SetupStmtInludeExcludeDetails)
        {
        }
        protected override List<SetupStmtIncludeExcludeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtincexcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtIncludeExcludeEntity
                    {
                        IncludeIndicator = a.include_ind,
                        R2mGroupCode = a.r2m_group_cd,
                        R2mGroupDesc = a.r2m_group_desc,
                        TerritoryCode = a.terr_cd,
                        ShortName = a.short_nm,
                        SourceCode = a.source_cd,
                        ProductTitle = a.product_title,
                        StmtId = a.stmt_id,
                        VersionId = a.version_id,
                        RowNumber = a.row_nbr,
                        ColumnNumber = a.column_nbr,
                        ProductId = a.product_id,
                        ExcludeDescription = a.exclude_desc,
                        PeriodfromDate = a.period_from_dt,
                        PeriodtoDate = a.period_to_date,
                        VideoIndicator = a.video_ind,
                        StgLabelCode = a.stg_label_cd,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginDescription = a.data_origin_desc,
                        CollectionTypeCode = a.coll_type_cd,
                        RevenueTypeCode = a.rev_type_cd,
                        DistChannelId = a.dist_channel_id,
                        SelectionId = a.selection_id,
                        LabelCode = a.label_cd,
                        DataOriginCode = a.data_origin_cd
                    }).ToList();
        }
    }
    #endregion

    #region Setup Stmt Format
    public class FormatRepository : GenericSPRepository<FormatEntity, npc_sp_par_getset_stmtformatlst_Result>, IFormatRepository
    {
        public FormatRepository() : base(ParProcNames.FormatList, YesNoFlag.No)
        {
        }

        protected override List<FormatEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtformatlst_Result> spResult)
        {
            return (from a in spResult
                    select new FormatEntity
                    {
                        Description = a.descr,
                        PriorITD = a.col3,
                        Current = a.col1,
                        Cumulative = a.col2,
                        Breakeven = a.col4,
                        RowNumber = a.row_nbr
                    }).ToList();
        }
    }

    public class AddRowDetailRepository : GenericSPRepository<AddRowEntity, npc_sp_par_getset_stmtrowdetail_Result>, IAddRowDetailRepository
    {
        public AddRowDetailRepository() : base(ParProcNames.RowDetail, YesNoFlag.No)
        {
        }

        protected override List<AddRowEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtrowdetail_Result> spResult)
        {
            return (from a in spResult
                    select new AddRowEntity
                    {
                        StmtId = a.stmt_id,
                        RowNbr = a.row_nbr,
                        RowSeqNbr = a.row_seq_nbr,
                        RowLabel = a.row_label,
                        StmtSectionCd = a.stmt_section_cd,
                        StmtSectionDesc = a.stmt_section_desc,
                        PrintInd = a.print_ind,
                        InsertItemCd = a.insert_item_cd,
                        InsertItemContentCd = a.insert_item_content_cd,
                        StmtItemDesc = a.stmt_item_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        PageBreakInd = a.page_break_ind,
                        CarryForwardInd = a.carry_forward_ind,
                        StartRecalcInd = a.start_recalc_ind
                    }).ToList();
        }
    }

    public class AddRowAUDRepository : GenericSPRepository<AddRowEntity, npc_sp_par_updset_stmtrowdetail_Result>, IAddRowAUDRepository
    {
        public AddRowAUDRepository() : base(ParProcNames.RowUpdate)
        {
        }
    }

    public class AddColumnDetailRepository : GenericSPRepository<AddColumnEntity, npc_sp_par_getset_stmtcoldetail_Result>, IAddColumnDetailRepository
    {
        public AddColumnDetailRepository() : base(ParProcNames.ColumnDetail, YesNoFlag.No)
        {
        }

        protected override List<AddColumnEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtcoldetail_Result> spResult)
        {
            return (from a in spResult
                    select new AddColumnEntity
                    {
                        StmtId = a.stmt_id,
                        ColumnNbr = a.column_nbr,
                        ColumnSeqNbr = a.column_seq_nbr,
                        ColumnLabel = a.column_label,
                        ColumnContentCd = a.column_content_cd,
                        ColumnContentDesc = a.column_content_desc,
                        DatatypeCd = a.datatype_cd,
                        DatatypeDesc = a.datatype_desc,
                        PrintInd = a.print_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class AddColumnAUDRepository : GenericSPRepository<AddColumnEntity, npc_sp_par_updset_stmtcoldetail_Result>, IAddColumnAUDRepository
    {
        public AddColumnAUDRepository() : base(ParProcNames.ColumnUpdate)
        {
        }
    }

    public class AddFormatDetailRepository : GenericSPRepository<AddFormatEntity, npc_sp_par_getset_stmtcellformatdetail_Result>, IAddFormatDetailRepository
    {
        public AddFormatDetailRepository() : base(ParProcNames.FormatDetail)
        {
        }

        protected override List<AddFormatEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtcellformatdetail_Result> spResult)
        {
            return (from a in spResult
                    select new AddFormatEntity
                    {
                        StmtId = a.stmt_id,
                        RowNbr = a.row_nbr,
                        ColumnNbr = a.column_nbr,
                        FontCd = a.font_cd,
                        FontStyleCd = a.font_style_cd,
                        FontColorCd = a.font_color_cd,
                        HorizontalAlignmentCd = a.horizontal_alignment_cd,
                        VerticalAlignmentCd = a.vertical_alignment_cd,
                        WrapTextInd = a.wrap_text_ind,
                        UnderlineTypeCd = a.underline_type_cd,
                        FontSizeCd = a.font_size_cd,
                        MaskCd = a.mask_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class AddFormatAUDRepository : GenericSPRepository<AddFormatEntity, npc_sp_par_updset_stmtcellformatdetail_Result>, IAddFormatAUDRepository
    {
        public AddFormatAUDRepository() : base(ParProcNames.FormatUpdate)
        {
        }
    }

    public class AssignItemDetailRepository : GenericSPRepository<AssignItemEntity, npc_sp_par_getset_stmtassignitmlst_Result>, IAssignItemDetailRepository
    {
        public AssignItemDetailRepository() : base(ParProcNames.AssignItemDetail)
        {
        }

        protected override List<AssignItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtassignitmlst_Result> spResult)
        {
            return (from a in spResult
                    select new AssignItemEntity
                    {
                        StmtItemCd = a.stmt_item_cd,
                        StmtItemDesc = a.stmt_item_desc
                    }).ToList();
        }
    }

    public class AssignItemAUDRepository : GenericSPRepository<AssignItemEntity, npc_sp_par_updset_stmtassignitmlst_Result>, IAssignItemAUDRepository
    {
        public AssignItemAUDRepository() : base(ParProcNames.AssignItemUpdate)
        {
        }
    }

    public class PreviewHeaderRepository : GenericSPRepository<PreviewHeaderEntity, npc_sp_par_getset_stmtprevhdr_Result>, IPreviewHeaderRepository
    {
        public PreviewHeaderRepository() : base(ParProcNames.PreviewHeader)
        {
        }

        protected override List<PreviewHeaderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtprevhdr_Result> spResult)
        {
            return (from a in spResult
                    select new PreviewHeaderEntity
                    {
                        ObligationNumber = a.oblig_nbr,
                        CompanyName = a.company_nm,
                        ContractGroupDescription = a.contract_group_desc,
                        ContractType = a.contract_type,
                        DivisionCode = a.division_cd,
                        BehalfCode = a.behalf_cd,
                        CrcyCode = a.crcy_cd,
                        CorporateIndicator = a.corporate_ind,
                        ParticipantDescription = a.participant_desc,
                        FlagIndicator = a.flag,
                        ContractId = a.contract_id,
                        GroupId = a.group_id,
                        StmtId = a.stmt_id,
                        StmtTypeCode = a.stmt_type_cd,
                        InitReleaseDate = a.init_release_dt,
                        CurrencyDescription = a.curr_desc,
                        DivisionDescription = a.div_desc,
                        BehalfDescription = a.behalf_desc,
                        StmtType = a.stmt_type,
                        PropertyTitleOverride = a.property_title_override,
                        PeriodFrom = a.periodfrom,
                        PeriodTo = a.periodto,
                        StmtDescription = a.stmt_desc,
                        StmtNumber = a.No_column_name1,
                    }).ToList();
        }
    }

    public class PreviewListRepository : GenericSPRepository<PreviewListEntity, npc_sp_par_getset_stmtformatprev_Result>, IPreviewListRepository
    {
        public PreviewListRepository() : base(ParProcNames.PreviewList, YesNoFlag.No)
        {
        }

        protected override List<PreviewListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtformatprev_Result> spResult)
        {
            return (from a in spResult
                    select new PreviewListEntity
                    {
                        FormatDescription = a.format_desc,
                        UnderlineValue = a.underline_val,
                        FontValue = a.font_val,
                        FontStyleValue = a.font_style_val,
                        FontSizeValue = a.font_size_val,
                        FontColorValue = a.font_color_val,
                        VerticalAlignValue = a.vertical_align_val,
                        HorizontalAlignValue = a.horizontal_align_val,
                        RowNumber = a.row_nbr,
                        RowLabel = a.row_label,
                        ColumnNumber = a.column_nbr,
                        ColumnLabel = a.column_label,
                        Indicator = a.No_column_name1,
                        StmtItemCode = a.stmt_item_cd,
                        CommonCode = a.common_cd,
                        CellFormat = a.cell_format,
                        RowFormat = a.row_format,
                        ColumnFormat = a.column_format,
                        RowWrap = a.row_wrap,
                        ColumnWrap = a.column_wrap,
                        PrintIndicator = a.print_ind,
                    }).ToList();
        }
    }

    public class ExcludesListRepository : GenericSPRepository<ExcludesEntity, npc_sp_par_getset_stmtcolexcludelst_Result>, IExcludesListRepository
    {
        public ExcludesListRepository() : base(ParProcNames.ExcludesList, true)
        {
        }

        protected override List<ExcludesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtcolexcludelst_Result> spResult)
        {
            return (from a in spResult
                    select new ExcludesEntity
                    {
                        ExcludeId = a.exclude_id,
                        VersionId = a.version_id,
                        ExcludeDescription = a.exclude_desc,
                        Perspective = a.Perspective,
                        MarketSource = a.Market_source,
                        TerritoryCode = a.terr_cd,
                        FinancialSource = a.Financial_source,
                        Product = a.Product,
                        LabelDescription = a.label_desc,
                        DataOriginDescription = a.data_origin_desc,
                        Collectiontype = a.common_Cd_1,
                        RevenueType = a.common_cd_2,
                        DistChannelDescription = a.dist_channel_Desc
                    }).ToList();
        }
    }

    public class FormatResequenceRepository : GenericSPRepository<FormatEntity, npc_sp_par_updset_stmtcellformatreseq_Result>, IFormatResequenceRepository
    {
        public FormatResequenceRepository() : base(ParProcNames.FormatResequence)
        {
        }
    }

    public class ItemRefRepository : GenericSPRepository<ItemRefEntity, npc_sp_par_getset_stmtitmreftlst_Result>, IItemRefRepository
    {
        public ItemRefRepository() : base(ParProcNames.ItemRefList)
        {
        }

        protected override List<ItemRefEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmreftlst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemRefEntity
                    {
                        RowLabel = a.row_label,
                        RowNbr = a.row_nbr,
                        ColumNbr = a.column_nbr,
                        StmtInd = a.stmt_ind,
                        RefInd = a.ref_ind,
                        ColumnLabel = a.column_label,
                        ItemCode = a.item_cd,
                    }).ToList();
        }
    }

    public class ItemRefApplyRemoveRepository : GenericSPRepository<ItemRefEntity, npc_sp_par_updset_stmtitmreflst_Result>, IItemRefApplyRemoveRepository
    {
        public ItemRefApplyRemoveRepository() : base(ParProcNames.ItemRefApplyRemove)
        {
        }
    }

    public class ItemRefStmtIdRepository : GenericSPRepository<ItemRefEntity, npc_sp_par_getset_refstmt_Result>, IItemRefStmtIdRepository
    {
        public ItemRefStmtIdRepository() : base(ParProcNames.ItemRefStmtId)
        {
        }

        protected override List<ItemRefEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_refstmt_Result> spResult)
        {
            return (from a in spResult
                    select new ItemRefEntity
                    {
                        RefStmtId = a.ref_stmt_id,
                        Obligation = a.oblig
                    }).ToList();
        }
    }
    #endregion

    #region Stmt item hierarchy
    public class SetupStmtItemHierarchyDetailRepository : GenericSPRepository<SetupStmtItemHierarchyTreeModel, npc_sp_par_getset_stmtitmlst_Result>, ISetupStmtItemHierarchyDetailRepository
    {
        public SetupStmtItemHierarchyDetailRepository() : base(ParProcNames.SetupStmtItemHierarchy)
        {
        }
        protected override List<SetupStmtItemHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtItemHierarchyTreeModel
                    {
                        NodeId = a.child,
                        NodeParentId = a.parent,
                        NodeDescription = a.descr,
                        NodeLevelNumber = a.lvl.GetValueOrDefault(),
                        NodeId1 = a.id1,
                        NodeType = a.flag,
                        MinMaxId = a.minmax_id,
                        RecoupStatementId = a.recoup_stmt_id,
                        RecoupItemCd = a.recoup_item_cd,
                        RecoupSequemceNumber = a.recoup_seq_nbr,
                        VersionId = a.version_id,
                        Indicator = a.ind,
                    }).ToList();
        }
    }

    public class SetupStmtItemHierContractAUDRepository : GenericSPRepository<ItemHierarchyContractEntity, npc_sp_par_updset_stmtitmdetail_Result>, ISetupStmtItemHierContractAUDRepository
    {
        public SetupStmtItemHierContractAUDRepository() : base(ParProcNames.ContractAUD)
        {

        }
        protected override List<ItemHierarchyContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyContractEntity>();
        }
    }

    public class SetupStmtItemHierContractDetailRepository : GenericSPRepository<ItemHierarchyContractEntity, npc_sp_par_getset_stmtitmdetail_Result>, ISetupStmtItemHierContractDetailRepository
    {
        public SetupStmtItemHierContractDetailRepository() : base(ParProcNames.ContractDetail)
        {
        }
        protected override List<ItemHierarchyContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyContractEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        ItemCategoryDesc = a.item_category_desc,
                        StatementItemDesc = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        DbLocationDesc = a.db_location_desc,
                        ItemCategoryCode = a.item_category_cd,
                        DbLocationCode = a.db_location_cd,
                        EventCd = a.event_cd,
                        EventDesc = a.event_desc,
                        ConstantDate = a.DCONSTANT,
                        ConstantAmount = a.NCONSTANT,
                        ConstantString = a.SCONSTANT,
                        ReportAsSchAColumn = a.rpt_as_scha_column,
                        ExcludeFromCalcInd = a.exclude_from_calc_ind,
                        TotalOnlyInd = a.total_only_ind,
                        WizardInd = a.wizard_ind,
                        Expr = a.expr
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalcGrossPartAUDRepository : GenericSPRepository<CalcGrossParticipationEntity, npc_sp_par_updset_stmtitmgrspartdetail_Result>, ISetupStmtItemHierCalcGrossPartAUDRepository
    {
        public SetupStmtItemHierCalcGrossPartAUDRepository() : base(ParProcNames.SetupStmtCalcGrossPartAUD)
        {
        }

        protected override List<CalcGrossParticipationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmgrspartdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<CalcGrossParticipationEntity>();
        }
    }

    public class SetupStmtItemHierCalcGrossPartDetailRepository : GenericSPRepository<CalcGrossParticipationEntity, npc_sp_par_getset_stmtitmgrspartdetail_Result>, ISetupStmtItemHierCalcGrossPartDetailRepository
    {
        public SetupStmtItemHierCalcGrossPartDetailRepository() : base(ParProcNames.SetupStmtCalcGrossPartDetail, true)
        {
        }

        protected override List<CalcGrossParticipationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmgrspartdetail_Result> spResult)
        {
            return (from a in spResult
                    select new CalcGrossParticipationEntity
                    {
                        StmtItemCode = a.stmt_item_cd,
                        StmtItemDescription = a.stmt_item_desc_1,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        ThirdPartyIndicator = a.third_party_ind,
                        DeemedPartBaseAmount = a.deemed_part_base_amt,
                        DeemedBaseItemDescription = a.stmt_item_desc_2,
                        GrsPartPre = a.grspartpre,
                        PreBreakItemDescription = a.stmt_item_desc_3,
                        ExcludeFromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        ReportAsSchdAColumn = a.rpt_as_scha_column
                    }).ToList();
        }
    }

    public class SetupStmtItemHierBonusAUDRepository : GenericSPRepository<ItemHierarchyBonusEntity, npc_sp_par_updset_stmtitmbondetail_Result>, ISetupStmtItemHierBonusAUDRepository
    {
        public SetupStmtItemHierBonusAUDRepository() : base(ParProcNames.BonusAUD)
        {
        }

        protected override List<ItemHierarchyBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmbondetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyBonusEntity>();
        }
    }

    public class SetupStmtItemHierBonusDetailRepository : GenericSPRepository<ItemHierarchyBonusEntity, npc_sp_par_getset_stmtitmbondetail_Result>, ISetupStmtItemHierBonusDetailRepository
    {
        public SetupStmtItemHierBonusDetailRepository() : base(ParProcNames.BonusDetail, true)
        {
        }

        protected override List<ItemHierarchyBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmbondetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyBonusEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        StatementItemDescription1 = a.stmt_item_desc_1,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        AdvanceTypeCode = a.advance_type_cd,
                        AdvanceAmount = a.advance_amt,
                        ParticipantStkRoleId = a.participant_stk_role_id,
                        SName = a.sname,
                        DaystoPayNumber = a.days_to_pay_nbr,
                        AdminFeeIndicator = a.admin_fee_ind,
                        PaymentActionCode = a.pymt_action_cd,
                        ContactStkRoleId = a.contact_stk_role_id,
                        CheckDateFormatted = a.check_dt,
                        StatementItemDescription2 = a.stmt_item_desc_2,
                        ContactName = a.contact_nm,
                        Expression = a.expr
                    }).ToList();
        }
    }

    public class SetupStmtItemHierHomeVideoRoyaltyAUDRepository : GenericSPRepository<ItemHierarchyHomeVideoRoyaltyEntity, npc_sp_par_updset_stmtitmhvrdetail_Result>, ISetupStmtItemHierHomeVideoRoyaltyAUDRepository
    {
        public SetupStmtItemHierHomeVideoRoyaltyAUDRepository() : base(ParProcNames.SetupStmtItemHierHomeVideoRoyaltyAUD)
        { }

        protected override List<ItemHierarchyHomeVideoRoyaltyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmhvrdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyHomeVideoRoyaltyEntity>();
        }
    }

    public class SetupStmtItemHierHomeVideoRoyaltyDetailRepository : GenericSPRepository<ItemHierarchyHomeVideoRoyaltyEntity, npc_sp_par_getset_stmtitmhvrdetail_Result>, ISetupStmtItemHierHomeVideoRoyaltyDetailRepository
    {
        public SetupStmtItemHierHomeVideoRoyaltyDetailRepository() : base(ParProcNames.SetupStmtItemHierHomeVideoRoyaltyDetail)
        {
        }

        protected override List<ItemHierarchyHomeVideoRoyaltyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmhvrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyHomeVideoRoyaltyEntity
                    {
                        StmtItemCode = a.stmt_item_cd,
                        StmtItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt != null ? a.eff_dt.ToString("MM/dd/yyyy") : null,
                        ExpirationDateFormatted = a.exp_dt != null ? a.exp_dt.ToString("MM/dd/yyyy") : null,
                        HvFormatCode = a.HV_format_cd,
                        DeductReservesIndicator = a.deduct_reserves_ind,
                        TaxesIndicator = a.taxes_ind,
                        DutiesIndicator = a.duties_ind,
                        AdvertisingIndicator = a.advertising_ind,
                        HvRevaldevalIndicator = a.hvrevaldeval_ind,
                        HvMfgpkg = a.hvmfgpkg,
                        HvMasteringIndicator = a.hvmastering_ind,
                        HvFreightshipIndicator = a.hvfreightship_ind,
                        LegalIndicator = a.legal_ind,
                        RoyalGuildIndicator = a.royalguild_ind,
                        OtherIndicator = a.other_ind
                    }).ToList();
        }
    }

    public class SetupStmtItemHierHomeVideoRoyaltyItemListRepository : GenericSPRepository<ItemHierHomeVideoGridEntity, npc_sp_par_getset_itmhvrlist_Result>, ISetupStmtItemHierHomeVideoRoyaltyItemListRepository
    {
        public SetupStmtItemHierHomeVideoRoyaltyItemListRepository() : base(ParProcNames.SetupStmtItemHierHomeVideoRoyaltyList)
        {
        }

        protected override List<ItemHierHomeVideoGridEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_itmhvrlist_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierHomeVideoGridEntity
                    {
                        DefIndicator = a.def_ind == "1" ? true : false,
                        ItemCode = a.item_cd,
                        StmtItemDescGrid = a.stmt_item_desc,
                        HvCategory = a.hv_category,
                        ItemCategory = a.item_category,
                        HvCategoryCode = a.hv_category_cd
                    }).ToList();
        }
    }

    public class SetupStmtItemHierAssignItemRepository : GenericSPRepository<ItemHierAssignItemEntity, npc_sp_par_updset_stmtitemassign_Result>, ISetupStmtItemHierAssignItemRepository
    {
        public SetupStmtItemHierAssignItemRepository() : base(ParProcNames.SetupStmtItemHierAssignItem)
        {
        }
        protected override List<ItemHierAssignItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitemassign_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierAssignItemEntity
                    {
                        ItemCode = a.child_item_cd,
                        ItemDescription = a.item_desc,
                        CommonCode = a.common_cd,
                        ParentLevelNumber = a.parent_level_nbr,
                        GLIndicator = a.GLIND
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalculateResidualsAUDRepository : GenericSPRepository<ItemHierCalculateResidualsEntity, npc_sp_par_updset_stmtitmresdetail_Result>, ISetupStmtItemHierCalculateResidualsAUDRepository
    {
        public SetupStmtItemHierCalculateResidualsAUDRepository() : base(ParProcNames.SetupStmtItemHierCalculateResidualsAUD)
        { }

        protected override List<ItemHierCalculateResidualsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmresdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierCalculateResidualsEntity>();
        }
    }

    public class SetupStmtItemHierCalculateResidualsDetailRepository : GenericSPRepository<ItemHierCalculateResidualsEntity, npc_sp_par_getset_stmtitmresdetail_Result>, ISetupStmtItemHierCalculateResidualsDetailRepository
    {
        public SetupStmtItemHierCalculateResidualsDetailRepository() : base(ParProcNames.SetupStmtItemHierCalculateResidualsDetail)
        {
        }

        protected override List<ItemHierCalculateResidualsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmresdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCalculateResidualsEntity
                    {
                        StmtItemCode = a.stmt_item_cd,
                        ItemCategoryCode = a.item_category_cd,
                        ItemCategoryDescription = a.item_category_desc,
                        StmtItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        DbLocationCode = a.db_location_cd,
                        ResidualsAmountTypeCode = a.residuals_amount_type_cd,
                        R2mGroupCode = a.r2m_group_cd,
                        ResidualsPaidIndicator = a.residuals_paid_ind,
                        ResidualsGuildStkRoleId = a.residuals_guild_stk_role_id,
                        ParticipantIndicator = a.participant_ind,
                        ExcludeFromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        ReportAsSchAColumn = a.rpt_as_scha_column
                    }).ToList();
        }
    }

    public class SetupStmtItemHierGetCellAUDRepository : GenericSPRepository<ItemHierarchyGetCellEntity, npc_sp_par_updset_stmtitmcelldetail_Result>, ISetupStmtItemHierGetCellAUDRepository
    {
        public SetupStmtItemHierGetCellAUDRepository() : base(ParProcNames.SetupStmtGetCellAUD)
        {
        }
        protected override List<ItemHierarchyGetCellEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmcelldetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyGetCellEntity>();
        }
    }

    public class SetupStmtItemHierGetCellDetailRepository : GenericSPRepository<ItemHierarchyGetCellEntity, npc_sp_par_getset_stmtitmcelldetail_Result>, ISetupStmtItemHierGetCellDetailRepository
    {
        public SetupStmtItemHierGetCellDetailRepository() : base(ParProcNames.SetupStmtGetCellDetail)
        {
        }

        protected override List<ItemHierarchyGetCellEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmcelldetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyGetCellEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        StatementItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        ColumnLabel = a.column_label,
                        CellItemCode = a.cell_item_cd,
                        CellColumnContentCode = a.cell_column_content_cd,
                        ExcludeFromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        ReportAsSchdAColumn = a.rpt_as_scha_column,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        CellStatementId = a.cell_stmt_id,
                        AsofMonth = a.asof_month,
                        CellStatementGroupId = a.cell_stmt_group_id,
                        CellStatementGroupDescription = a.cell_stmt_group_desc
                    }).ToList();
        }
    }

    public class SetupStmtItemHierExpressionDetailRepository : GenericSPRepository<ItemHierExpressionEntity, sp_par_expression_Result>, ISetupStmtItemHierExpressionDetailRepository
    {
        public SetupStmtItemHierExpressionDetailRepository() : base(ParProcNames.ExpressionDetail)
        {
        }

        protected override List<ItemHierExpressionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<sp_par_expression_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierExpressionEntity
                    {
                        Expression = a.No_column_name1,
                        ExpressionId = a.No_column_name2
                    }).ToList();
        }
    }

    public class SetupStmtItemHierExpressionValidateRepository : GenericSPRepository<ItemHierExpressionEntity, npc_sp_par_getSet_stmtitmexpression_validate_Result>, ISetupStmtItemHierExpressionValidateRepository
    {
        public SetupStmtItemHierExpressionValidateRepository() : base(ParProcNames.ExpressionValidate)
        {
        }

        protected override List<ItemHierExpressionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getSet_stmtitmexpression_validate_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierExpressionEntity
                    {
                        FailedItemCode = a.failed_item_codes
                    }).ToList();
        }
    }
    public class SetupStmtItemHierExpressionAUDRepository : GenericSPRepository<ItemHierExpressionEntity, npc_sp_par_updSet_stmtitmexpression_Result>, ISetupStmtItemHierExpressionAUDRepository
    {
        public SetupStmtItemHierExpressionAUDRepository() : base(ParProcNames.ExpressionAUD)
        {
        }
    }

    public class SetupStmtItemHierCalculateTermsDealShareDetailRepository : GenericSPRepository<ItemHierCalculateTermDealShareEntity, npc_sp_par_getset_stmtitmtermdealdetail_Result>, ISetupStmtItemHierCalculateTermsDealShareDetailRepository
    {
        public SetupStmtItemHierCalculateTermsDealShareDetailRepository() : base(ParProcNames.SetupStmtItemHierCalculateTermDealShareDetail)
        {
        }

        protected override List<ItemHierCalculateTermDealShareEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmtermdealdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCalculateTermDealShareEntity
                    {
                        StmtItemCode = a.stmt_item_cd,
                        StmtItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        TermDealShareItemCode = a.td_share_item_cd,
                        DbLocationCode = a.db_location_cd,
                        ExcludeFromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        ReportAsSchAColumn = a.rpt_as_scha_column,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalculateTermsDealShareAUDRepository : GenericSPRepository<ItemHierCalculateTermDealShareEntity, npc_sp_par_updset_stmtitmtermdealdetail_Result>, ISetupStmtItemHierCalculateTermsDealShareAUDRepository
    {
        public SetupStmtItemHierCalculateTermsDealShareAUDRepository() : base(ParProcNames.SetupStmtItemHierCalculateTermDealShareAUD)
        {
        }

        protected override List<ItemHierCalculateTermDealShareEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmtermdealdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierCalculateTermDealShareEntity>();
        }
    }

    public class SetupStmtItemHierRoyaltyRateListRepository : GenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_getset_stmtitmhvrratelst_Result>, ISetupStmtItemHierRoyaltyRateListRepository
    {
        public SetupStmtItemHierRoyaltyRateListRepository() : base(ParProcNames.SetupStmtItemHierRoyaltyRatesList)
        {
        }

        protected override List<ItemHierRoyaltyRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmhvrratelst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierRoyaltyRateEntity
                    {
                        HVFormatCode = a.HV_format_cd,
                        CommonCode = a.common_cd,
                        TerritoryCode = a.terr_cd,
                        BreakoutbyTerritory = a.TerrBrk,
                        BreakoutbyLicensee = a.LicBrk,
                        VHSSellThrough = a.No_column_name1,
                        VHSRental = a.No_column_name2,
                        VHSRentalRevenue = a.No_column_name3,
                        DVDDiscSellThrough = a.No_column_name4,
                        DVDDiscRental = a.No_column_name5,
                        NetLicensingReceiptsSellThrough = a.No_column_name6,
                        NetLicensingReceiptsRental = a.No_column_name7,
                        NetLicensingReceiptsUnalloc = a.No_column_name8,
                        NetLicensingReceiptsRentalRevenue = a.No_column_name9,
                        NoColumnName10 = a.No_column_name10,
                        NoColumnName11 = a.No_column_name11,
                        NoColumnName12 = a.No_column_name12
                    }).ToList();
        }
    }

    public class SetupStmtItemHierRoyaltyRateDetailRepository : GenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_getset_stmtitmhvrratedetail_Result>, ISetupStmtItemHierRoyaltyRateDetailRepository
    {
        public SetupStmtItemHierRoyaltyRateDetailRepository() : base(ParProcNames.SetupStmtItemHierRoyaltiRatesDetail)
        {
        }

        protected override List<ItemHierRoyaltyRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmhvrratedetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierRoyaltyRateEntity
                    {
                        TerritoryCode = a.terr_cd,
                        BreakoutbyTerritoryIndicator = a.terr_break_ind,
                        BreakoutbyLicenseeIndicator = a.license_break_ind,
                        VHSSellThrough = a.No_column_name1,
                        VHSRental = a.No_column_name2,
                        VHSRentalRevenue = a.No_column_name3,
                        DVDDiscSellThrough = a.No_column_name4,
                        DVDDiscRental = a.No_column_name5,
                        NetLicensingReceiptsSellThrough = a.No_column_name6,
                        NetLicensingReceiptsRental = a.No_column_name7,
                        NetLicensingReceiptsUnalloc = a.No_column_name8,
                        NetLicensingReceiptsRentalRevenue = a.No_column_name9,
                        NoColumnName10 = a.No_column_name10,
                        NoColumnName11 = a.No_column_name11,
                        NoColumnName12 = a.No_column_name12
                    }).ToList();
        }
    }
    public class SetupStmtItemHierRoyaltyRateAUDRepository : GenericSPRepository<ItemHierRoyaltyRateEntity, npc_sp_par_updset_stmtitmhvrratedetail_Result>, ISetupStmtItemHierRoyaltyRateAUDRepository
    {
        public SetupStmtItemHierRoyaltyRateAUDRepository() : base(ParProcNames.SetupStmtItemHierRoyaltiRatesAUD)
        {
        }
    }

    public class SetupStmtItemHierDueAUDRepository : GenericSPRepository<ItemHierarchyDueEntity, npc_sp_par_updset_stmtitmduedetail_Result>, ISetupStmtItemHierDueAUDRepository
    {
        public SetupStmtItemHierDueAUDRepository() : base(ParProcNames.SetupStmtItemHierDueAUD)
        {
        }
        protected override List<ItemHierarchyDueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmduedetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyDueEntity>();
        }
    }

    public class SetupStmtItemHierDueDetailRepository : GenericSPRepository<ItemHierarchyDueEntity, npc_sp_par_getset_stmtitmduedetail_Result>, ISetupStmtItemHierDueDetailRepository
    {
        public SetupStmtItemHierDueDetailRepository() : base(ParProcNames.SetupStmtItemHierDueDetail)
        {
        }

        protected override List<ItemHierarchyDueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmduedetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyDueEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        StatementItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        ItemCategoryCode = a.item_category_cd,
                        DblocationCode = a.db_location_cd,
                        AdvbonusIndicator = a.adv_bonus_ind,
                        AdvancetypeCode = a.advance_type_cd,
                        ExcludefromcalcIndicator = a.exclude_from_calc_ind,
                        TotalonlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        Rptasschacolumn = a.rpt_as_scha_column,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalcFeeAUDRepository : GenericSPRepository<ItemHierarchyCalcFeeEntity, npc_sp_par_updset_stmtitmcalcfeedetail_Result>, ISetupStmtItemHierCalcFeeAUDRepository
    {
        public SetupStmtItemHierCalcFeeAUDRepository() : base(ParProcNames.SetupStmtItemHierCalcFeeAUD)
        {
        }

        protected override List<ItemHierarchyCalcFeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmcalcfeedetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierarchyCalcFeeEntity>();
        }
    }

    public class SetupStmtItemHierCalcFeeDetailRepository : GenericSPRepository<ItemHierarchyCalcFeeEntity, npc_sp_par_getset_stmtitmcalcfeedetail_Result>, ISetupStmtItemHierCalcFeeDetailRepository
    {
        public SetupStmtItemHierCalcFeeDetailRepository() : base(ParProcNames.SetupStmtItemHierCalcFeeDetail, true)
        {
        }

        protected override List<ItemHierarchyCalcFeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmcalcfeedetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyCalcFeeEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        StatementItemDescription = a.stmt_item_desc,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        DblocationCode = a.db_location_cd,
                        ExcludefromcalcIndicator = a.exclude_from_calc_ind,
                        TotalonlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        Rptasschacolumn = a.rpt_as_scha_column_1,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierFeesHeaderRepository : GenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_getset_stmtfeehdr_Result>, ISetupStmtItemHierFeesHeaderRepository
    {
        public SetupStmtItemHierFeesHeaderRepository() : base(ParProcNames.SetupStmtItemHierFeesHeader)
        {
        }
        protected override List<ItemHierarchyFeesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfeehdr_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyFeesEntity
                    {
                        RowLabel = a.row_label,
                        ItemCode = a.item_cd,
                        FeeTemplateDesc = a.fee_template_desc,
                        ItemCode1 = a.item_cd1,
                        ColumnLabel = a.column_label
                    }).ToList();
        }
    }

    public class SetupStmtItemHierFeesListRepository : GenericSPRepository<ItemHierarchyFeesListEntity, npc_sp_par_getset_stmtfeelst_Result>, ISetupStmtItemHierFeesListRepository
    {
        public SetupStmtItemHierFeesListRepository() : base(ParProcNames.SetupStmtItemHierFeesList)
        {
        }
        protected override List<ItemHierarchyFeesListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfeelst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyFeesListEntity
                    {
                        FeeItemCode = a.item_cd,
                        MFMCode = a.mfm_cd,
                        R2MGroupCode = a.r2m_group_cd,
                        ShortName = a.short_nm,
                        PeriodBegin = a.period_begin,
                        PeriodEnd = a.period_end,
                        PeriodBeginAmount = a.period_begin_amt == null ? 0.00 : a.period_begin_amt,
                        PeriodEndAmount = a.period_end_amt == null ? 0.00 : a.period_end_amt,
                        FeePercent = a.fee_pct,
                        Indicator = a.indicator,
                        StmtFeeId = a.stmt_fee_id,
                        TerrCode = a.terr_cd,
                        FeeNumerator = a.fee_numerator,
                        FeeDenominator = a.fee_denominator,
                        FeePeriodId = a.fee_period_id,
                        MyIndex = a.stmt_fee_id
                    }).ToList();
        }
    }

    public class SetupStmtItemHierFeesDetailRepository : GenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_getset_stmtfeedetail_Result>, ISetupStmtItemHierFeesDetailRepository
    {
        public SetupStmtItemHierFeesDetailRepository() : base(ParProcNames.SetupStmtItemHierFeesDetail)
        {
        }
        protected override List<ItemHierarchyFeesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfeedetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyFeesEntity
                    {
                        FeeItemCode = a.fee_item_cd == null ? a.item_cd : a.fee_item_cd,
                        TerrCode = a.terr_cd,
                        MFMCode = a.mfm_cd,
                        R2MGroupCode = a.r2m_group_cd,
                        FeePercent = a.fee_pct,
                        StmtId = a.stmt_id,
                        StmtItemDesc = a.stmt_item_desc,
                        StmtFeeId = a.stmt_fee_id == 0 ? a.fee_id : a.stmt_fee_id,
                        TerrTypeCode = a.terr_type_cd,
                        ShortName = a.short_nm,
                        Indicator = a.indicator,
                        FeeTemplateId = a.fee_template_id,
                        ItemId = a.item_id,
                        ItemDesc = a.item_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        FeeNumerator = a.fee_numerator,
                        FeeDenominator = a.fee_denominator,
                        PeriodEndDate = a.period_end,
                        PeriodEndAmount = a.period_end_amt,
                    }).ToList();
        }
    }

    public class SetupStmtItemHierFeesAUDRepository : GenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_updset_stmtfeedetail_Result>, ISetupStmtItemHierFeesAUDRepository
    {
        public SetupStmtItemHierFeesAUDRepository() : base(ParProcNames.SetupStmtItemHierFeesApplyReverse)
        {
        }
    }

    public class SetupStmtItemHierFeesReplaceRepository : GenericSPRepository<ItemHierarchyFeesEntity, npc_sp_par_updset_stmtfeereplace_Result>, ISetupStmtItemHierFeesReplaceRepository
    {
        public SetupStmtItemHierFeesReplaceRepository() : base(ParProcNames.SetupStmtItemHierFeesReplace)
        {
        }
    }

    public class SetupStmtItemHierDrillDownHeaderRepository : GenericSPRepository<ItemHierDrillDownEntity, npc_sp_par_getset_stmtdrilldownheader_Result>, ISetupStmtItemHierDrillDownHeaderRepository
    {
        public SetupStmtItemHierDrillDownHeaderRepository() : base(ParProcNames.DrillDownHeader)
        {
        }
        protected override List<ItemHierDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtdrilldownheader_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierDrillDownEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDescription = a.item_desc,
                        Expression = a.expression,
                        DollarAmount = a.dollar_amt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierDrillDownDetailRepository : GenericSPRepository<ItemHierDrillDownEntity, npc_sp_par_getset_stmtdrilldowndetail_Result>, ISetupStmtItemHierDrillDownDetailRepository
    {
        public SetupStmtItemHierDrillDownDetailRepository() : base(ParProcNames.DrillDownDetail)
        {
        }
        protected override List<ItemHierDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtdrilldowndetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierDrillDownEntity
                    {
                        ItemType = a.item_type,
                        ItemCode = a.item_cd,
                        ItemDescription = a.item_desc,
                        ItemValue = a.item_value,
                        Sort = a.sort
                    }).ToList();
        }
    }

    public class SetupStmtItemHierDrillDownExtractRepository : GenericSPRepository<ItemHierDrillDownExtractEntity, npc_sp_par_getset_stmtsumtabledetail_Result>, ISetupStmtItemHierDrillDownExtractRepository
    {
        public SetupStmtItemHierDrillDownExtractRepository() : base(ParProcNames.DrillDownExtract, true)
        {
        }
        protected override List<ItemHierDrillDownExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtsumtabledetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierDrillDownExtractEntity
                    {
                        ProductTitle_1 = a.product_title_1,
                        ItemType = a.item_type,
                        ItemCode = a.item_cd,
                        SourceCode = a.source_cd,
                        GlCode = a.gl_code,
                        TerritoryDescription = a.terr_desc,
                        R2mCode = a.r2m_cd,
                        DollarAmount = a.dollar_amt,
                        Selection = a.sel,
                        DistChannelCode = a.dist_channel_cd,
                        License = a.lic,
                        CollectionType = a.coll_type,
                        RevenueType = a.rev_type,
                        DataOrigin = a.data_origin,
                        ProductTitle_2 = a.product_title_2,
                        ProductTitle = a.product_title,
                        R2mDescription = a.r2m_desc,
                        DayDate = a.day_id
                    }).ToList();
        }
    }

    public class SetupStmtItemHierDrillDownExtractDetailRepository : GenericSPRepository<ItemHierDrillDownExtractEntity, npc_sp_par_getset_stmtsumtableitemdetail_Result>, ISetupStmtItemHierDrillDownExtractDetailRepository
    {
        public SetupStmtItemHierDrillDownExtractDetailRepository() : base(ParProcNames.DrillDownExtractDetail)
        {
        }

        protected override List<ItemHierDrillDownExtractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtsumtableitemdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierDrillDownExtractEntity
                    {
                        DayId = a.day_id,
                        ProductTitle = a.product_title,
                        EpisodeNumber = a.episode_nbr,
                        ProductId = a.product_id,
                        Sysprod = a.sysprod,
                        Pit1800Id = a.pit1800_id,
                        OpProductNumber = a.op_prod_num,
                        R2mCode = a.r2m_cd,
                        R2mDescription = a.r2m_desc,
                        OpMarket = a.op_market,
                        SapMarketDescription = a.sap_mrkt_desc,
                        TerritoryCode = a.terr_cd,
                        TerritoryName = a.terr_nm,
                        OpCountry = a.op_country,
                        SapTerritoryDescription = a.sap_terr_desc,
                        BlockedIndiator = a.blocked_ind,
                        ItemCode = a.item_cd,
                        DollarAmount = a.dollar_amt,
                        AdjustmentDollarAmount = a.adj_dollar_amt,
                        GlSourceCode = a.gl_source_cd,
                        GlCode = a.gl_cd,
                        GlDescription = a.gl_desc,
                        SourceScheduleId = a.source_schedule_id,
                        EffectiveDayId = a.eff_day_id,
                        ExpirationDayId = a.exp_day_id,
                        AdjustmentNoteText = a.adj_note_txt,
                        OpLoadDayId = a.op_load_day_id,
                        OpAdjustmentTrxDt = a.op_adj_trx_dt,
                        Createdby = a.created_by,
                        CreatedDt = a.created_dt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCopyItemGetStmtListRepository : GenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_getset_stmtitm_updateseldet_Result>, ISetupStmtItemHierCopyItemGetStmtListRepository
    {
        public SetupStmtItemHierCopyItemGetStmtListRepository() : base(ParProcNames.SetupStmtItemHierCopyItemStmtList)
        {
        }
        protected override List<ItemHierCopyItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitm_updateseldet_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCopyItemEntity
                    {
                        StatementId = a.stmt_id,
                        Indicator = a.No_column_name1,
                        ObligationNumber = a.obligation_nbr,
                        StackholderName = a.sname,
                        StatementDescription = a.stmt_desc,
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCopyAttributeUpdateRepository : GenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_copy_attr_Result>, ISetupStmtItemHierCopyAttributeUpdateRepository
    {
        public SetupStmtItemHierCopyAttributeUpdateRepository() : base(ParProcNames.SetupStmtItemHierCopyAttributeUpdate)
        {
        }
        protected override List<ItemHierCopyItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmt_copy_attr_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCopyItemEntity
                    {
                        StatementDescription = a.StatementDesc,
                        ItemDescription = a.Item_Description,
                        Comments = a.Comments != null ? a.Comments : a.No_column_name3,
                        ErrorIndicatorDescr = a.error_ind != null ? a.error_ind : a.No_column_name4,
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCopyItemRepository : GenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_Item_copy_Result>, ISetupStmtItemHierCopyItemRepository
    {
        public SetupStmtItemHierCopyItemRepository() : base(ParProcNames.SetupStmtItemHierCopyItem)
        {
        }
        protected override List<ItemHierCopyItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmt_Item_copy_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCopyItemEntity
                    {
                        StatementDescription = a.obligation_nbr != null ? a.obligation_nbr : a.Statement,
                        ItemDescription = a.obligation_nbr != null ? a.child_item : a.Item_Description,
                        Comments = a.obligation_nbr != null ? a.Validation_result : a.Comments,
                        ErrorIndicatorDescr = a.obligation_nbr != null ? a.No_column_name1 : a.error_ind
                    }).ToList();
        }
    }


    public class SetupStmtItemHierCopyItemUpdateRepository : GenericSPRepository<ItemHierCopyItemEntity, npc_sp_par_updset_stmt_Item_copy_update_Result>, ISetupStmtItemHierCopyItemUpdateRepository
    {
        public SetupStmtItemHierCopyItemUpdateRepository() : base(ParProcNames.SetupStmtItemHierCopyItemUpdate)
        {
        }
    }

    public class SetupStmtItemHierCalculateProductionCostInterestDetailRepository : GenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_getset_stmtItemIntdetail_Result>, ISetupStmtItemHierCalculateProductionCostInterestDetailRepository
    {
        public SetupStmtItemHierCalculateProductionCostInterestDetailRepository() : base(ParProcNames.SetupStmtItemHierCalculateProductionCostInterestDetail)
        {
        }

        protected override List<ItemHierCalculateProductCostInterestEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtItemIntdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCalculateProductCostInterestEntity
                    {
                        VersionId = a.version_id,
                        StmtId = a.stmt_id,
                        ItemCode = a.item_cd,
                        StmtItemDescription = a.stmt_item_desc,
                        ItemCategoryCode = a.item_Category_cd,
                        EffectiveDateFormatted = a.No_column_name1,
                        ExpirationDateFormatted = a.No_column_name2,
                        CompanyStkRoleId = a.company_stk_role_id,
                        ReportFormatCode = a.report_format_cd,
                        InterestFormulaMidIndicator = a.interest_formula_mid_ind,
                        DaysInYear360Indicator = a.days_in_year_360_ind,
                        FinancialIndexCode = a.financial_index_cd,
                        IndexRateFreqCode = a.index_rate_freq_cd,
                        IndexRateSourceCode = a.index_rate_source_cd,
                        MarginOperator1 = a.margin_operator1,
                        MarginRate1 = a.margin_rate1,
                        MarginOperator2 = a.margin_operator2,
                        MarginRate2 = a.margin_rate2,
                        AdjRate = a.adjrate,
                        DirectCost = a.dircost,
                        NoColumnName3 = a.No_column_name3,
                        DirectCostAdministrativeFee = a.dircostadmfee,
                        GrossPart = a.grspart,
                        IncludeGrossPartIndicator = a.include_grosspart_ind,
                        GrossPartAdministrativeFee = a.grspartadmfee,
                        ProducerShare = a.producershr,
                        ProducerShareAdj = a.producershradj,
                        NoColumnName4 = a.No_column_name4,
                        OverBudgetCostNoInt = a.overbudcostnoint,
                        CorporateName = a.corporate_nm,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        CommonCode = a.common_cd,
                        ExcludeFromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        DirectCostAdministrativeRate = a.dircostadm_rate,
                        GrossPartAdministrativeRate = a.grosspartadm_rate,
                        TermDealCosts = a.termdealcosts,
                        TermDealAdministrativeFee = a.termdealadmfee,
                        TermDealAdministrativeRate = a.termdealadm_rate,
                        IncludeDirectCostIndicator = a.include_dircost_ind,
                        IncludeDirectCostFeeIndicator = a.include_dircostfee_ind,
                        IncludeGrossPartFeeIndicator = a.include_grosspartfee_ind,
                        IncludeTermDealIndicator = a.include_termdeal_ind,
                        IncludeTermDealFeeIndicator = a.include_termdealfee_ind,
                        MinimumRate = a.minimum_rate,
                        MaximumRate = a.maximum_rate,
                        FlatRate = a.flat_rate,
                        RecoupedInd = a.No_column_name5,
                        RecoupedDateFormatted = a.No_column_name6,
                        MaxRate1 = a.max_Rate1,
                        MaxRate2 = a.max_Rate2,
                        Maxoperator1 = a.max_operator1,
                        Maxoperator2 = a.max_operator2,
                        TVInd = a.No_column_name7,
                        IntStartDateFormatted = a.No_column_name8,
                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalculateProductionCostInterestDetailAddRepository : GenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_getset_stmtItemIntdetail_Result>, ISetupStmtItemHierCalculateProductionCostInterestDetailAddRepository
    {
        public SetupStmtItemHierCalculateProductionCostInterestDetailAddRepository() : base(ParProcNames.SetupStmtItemHierCalculateProductionCostInterestDetail)
        {
        }

        protected override List<ItemHierCalculateProductCostInterestEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtItemIntdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierCalculateProductCostInterestEntity
                    {
                        ItemCategoryCode = a.No_column_name5,
                        CompanyStkRoleId = a.No_column_name8,
                        IndexRateFreqCode = a.No_column_name13,
                        AdjRate = a.No_column_name19,
                        DirectCost = a.No_column_name20,
                        DirectCostAdministrativeFee = a.No_column_name22,
                        GrossPart = a.No_column_name23,
                        GrossPartAdministrativeFee = a.No_column_name25,
                        ProducerShare = a.No_column_name26,
                        ProducerShareAdj = a.No_column_name27,
                        OverBudgetCostNoInt = a.No_column_name29,
                        CorporateName = a.No_column_name30,
                        CommonCode = a.No_column_name33,
                        DirectCostAdministrativeRate = a.No_column_name36,
                        GrossPartAdministrativeRate = a.No_column_name37,
                        TermDealCosts = a.No_column_name38,
                        TermDealAdministrativeFee = a.No_column_name39,
                        TermDealAdministrativeRate = a.No_column_name40,
                        RecoupedInd = a.No_column_name49,
                        TVInd = a.No_column_name55

                    }).ToList();
        }
    }

    public class SetupStmtItemHierCalculateProductionCostInterestAUDRepository : GenericSPRepository<ItemHierCalculateProductCostInterestEntity, npc_sp_par_updset_stmtitemintdetail_Result>, ISetupStmtItemHierCalculateProductionCostInterestAUDRepository
    {
        public SetupStmtItemHierCalculateProductionCostInterestAUDRepository() : base(ParProcNames.SetupStmtItemHierCalculateProductionCostInterestAUD)
        {
        }

        protected override List<ItemHierCalculateProductCostInterestEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitemintdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierCalculateProductCostInterestEntity>();
        }
    }

    public class SetupStmtItemHierMinMaxAUDRepository : GenericSPRepository<ItemHierarchyMinMaxEntity, npc_sp_par_updset_stmtitmminmaxdetail_Result>, ISetupStmtItemHierMinMaxAUDRepository
    {
        public SetupStmtItemHierMinMaxAUDRepository() : base(ParProcNames.SetupStmtItemHierMinMaxAUD)
        {
        }
    }

    public class SetupStmtItemHierMinMaxDetailRepository : GenericSPRepository<ItemHierarchyMinMaxEntity, npc_sp_par_getset_stmtitmminmaxdetail_Result>, ISetupStmtItemHierMinMaxDetailRepository
    {
        public SetupStmtItemHierMinMaxDetailRepository() : base(ParProcNames.SetupStmtItemHierMinMaxDetail)
        {
        }

        protected override List<ItemHierarchyMinMaxEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmminmaxdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierarchyMinMaxEntity
                    {
                        MinMaxId = a.minmax_id,
                        StmtId = a.stmt_id,
                        ItemCode = a.item_cd,
                        MinMaxDescription = a.minmax_desc,
                        AllocationTypeCode = a.alloc_rule_cd,
                        MinIndicator = a.min_ind,
                        ExpressionId = a.expression_id,
                        Expression = a.expression,
                        MinMaxFlatAmount = a.minmax_flat_amt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierAdjustmentItemDetailRepository : GenericSPRepository<ItemHierAdjustmentItemDetailEntity, npc_sp_par_getstmt_adjitmdetail_Result>, ISetupStmtItemHierAdjustmentItemDetailRepository
    {
        public SetupStmtItemHierAdjustmentItemDetailRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentadjItmDetail)
        {
        }
        protected override List<ItemHierAdjustmentItemDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjitmdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierAdjustmentItemDetailEntity
                    {
                        TotalOnlyIndicator = a.total_only_ind,
                        AdjustId = a.adjust_id,
                        StmtId = a.stmt_id,
                        AdjustItemCode = a.adjust_item_cd,
                        CalSourceCode = a.cal_source_cd,
                        AdjustEffDayIdFormatted = a.adjust_eff_day_id,
                        AdjustExpDayIdFormatted = a.adjust_exp_day_id,
                        ProcessEffDayIdFormatted = a.process_eff_day_id,
                        TempIndicator = a.temp_ind,
                        AdjustReasonCode = a.adjust_reason_cd,
                        AdjustReasonCodeData = a.adjust_reason_desc,
                        AdjustAmount = a.adjust_amt,
                        AdjustUnits = a.adjust_units,
                        ProductId = a.product_id,
                        ProductIdData = a.product_title,
                        TerrCode = a.terr_cd,
                        TerrCodeData = a.short_nm,
                        R2MCode = a.r2m_cd,
                        R2MCodeData = a.r2m_desc,
                        SourceCode = a.source_cd,
                        AdjustComment = a.adjust_comment,
                        VideoIndicator = a.video_ind,
                        SelectionId = a.selection_id,
                        LabelCode = a.label_cd,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        dataOriginSourceCodeData = a.data_origin_desc,
                        CollTypeCode = a.coll_type_cd,
                        RevTypeCode = a.rev_type_cd,
                        DistChannelId = a.dist_channel_id,
                        DataOriginCode = a.data_origin_cd
                    }).ToList();
        }
    }
    public class SetupStmtItemHierAdjustmentItemDetailAUDRepository : GenericSPRepository<ItemHierAdjustmentItemDetailEntity, npc_sp_par_updstmt_adjitmdetail_Result>, ISetupStmtItemHierAdjustmentItemDetailAUDRepository
    {
        public SetupStmtItemHierAdjustmentItemDetailAUDRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentadjItmDetailAUD)
        {
        }
        protected override List<ItemHierAdjustmentItemDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updstmt_adjitmdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierAdjustmentItemDetailEntity>();
        }
    }

    public class SetupStmtItemHierAdjustmentHistoryListRepository : GenericSPRepository<ItemHierAdjustmentHistoryEntity, npc_sp_par_getstmt_adjitmhistlst_Result>, ISetupStmtItemHierAdjustmentHistoryListRepository
    {
        public SetupStmtItemHierAdjustmentHistoryListRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentHistoryList)
        {
        }
        protected override List<ItemHierAdjustmentHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjitmhistlst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierAdjustmentHistoryEntity
                    {
                        AdjustId = a.adjust_id,
                        StmtId = a.stmt_id,
                        AdjustmentItemCode = a.adjust_item_cd,
                        CalSourceCode = a.cal_source_cd,
                        AdjustmentEffectiveDayId = a.adjust_eff_day_id,
                        AdjustmentExpirationDayId = a.adjust_exp_day_id,
                        ProcessEffDayId = a.process_eff_day_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        TerritoryCode = a.terr_cd,
                        ShortName = a.short_nm,
                        R2mCode = a.r2m_cd,
                        R2mDescription = a.r2m_desc,
                        SourceCode = a.source_cd,
                        TempIndicator = a.temp_ind,
                        AdjustmentAmount = a.No_column_name1,
                        AdjustmentUnits = a.No_column_name2,
                        VideoIndicator = a.video_ind,
                        AdjustmentComment = a.adjust_comment,
                        DSIndicator = a.D_S_ind,
                        AdjustmentReason = a.adj_reason,
                        RevenueType = a.revenue_type,
                        CollectionType = a.collection_type,
                        LicenseSource = a.license_source,
                        DistChannel = a.dist_channel,
                        HRPIndicator = a.HRP_ind
                    }).ToList();
        }
    }

    public class SetupStmtItemHierAdjustmentCopyToListRepository : GenericSPRepository<ItemHierAdjustmentCopyToEntity, npc_sp_par_getstmt_adjitmmasslst_Result>, ISetupStmtItemHierAdjustmentCopyToListRepository
    {
        public SetupStmtItemHierAdjustmentCopyToListRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentCopyToList)
        {
        }

        protected override List<ItemHierAdjustmentCopyToEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjitmmasslst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierAdjustmentCopyToEntity
                    {
                        StmtId = a.stmt_id,
                        ItemCode = a.item_cd,
                        FullStmtNumber = a.full_stmt_nbr,
                        StmtCategoryDescription = a.stmt_category_desc,
                        ParticipantDescription = a.part_desc,
                        StmtCategoryCode = a.stmt_category_cd,
                        AdjustmentIndicator = a.adjust_ind
                    }).ToList();
        }
    }

    public class SetupStmtItemHierAdjustmentCopyToUpdateRepository : GenericSPRepository<ItemHierAdjustmentCopyToEntity, npc_sp_par_updstmt_adjitmmasslst_Result>, ISetupStmtItemHierAdjustmentCopyToUpdateRepository
    {
        public SetupStmtItemHierAdjustmentCopyToUpdateRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentCopyToUpdate)
        {
        }
    }

    public class SetupStmtItemHierAdjustmentPermanentRepository : GenericSPRepository<ItemHierAdjustmentHistoryEntity, npc_sp_par_updstmt_adjitmhistmakeperm_Result>, ISetupStmtItemHierAdjustmentPermanentRepository
    {
        public SetupStmtItemHierAdjustmentPermanentRepository() : base(ParProcNames.SetupStmtItemHierAdjustmentPermananet)
        {
        }
    }

    public class EventCodeRepository : GenericSPRepository<EventCodeEntity, npc_sp_com_getmkt_itemeventlist_Result>, IEventCodeRepository
    {
        public EventCodeRepository() : base(ParProcNames.EventCode)
        {
        }

        protected override List<EventCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemeventlist_Result> spResult)
        {
            return (from a in spResult
                    select new EventCodeEntity
                    {
                        EventCode = a.event_cd,
                        EventDescription = a.event_desc,
                        TypeCode = a.TypeCd,
                        TypeDescription = a.TypeDesc,
                        FreqCode = a.FreqCd,
                        FreqDescription = a.FreqDesc,
                        EventId = a.EVENT_ID
                    }).ToList();
        }
    }

    public class SetupStmtItemHierEventAUDRepository : GenericSPRepository<ItemHierEventEntity, npc_sp_par_updset_stmtitmeventdetail_Result>, ISetupStmtItemHierEventAUDRepository
    {
        public SetupStmtItemHierEventAUDRepository() : base(ParProcNames.SetupStmtItemHierEventAUD)
        {
        }
    }

    public class SetupStmtItemHierEventDetailRepository : GenericSPRepository<ItemHierEventEntity, npc_sp_par_getset_stmtitmeventdetail_Result>, ISetupStmtItemHierEventDetailRepository
    {
        public SetupStmtItemHierEventDetailRepository() : base(ParProcNames.SetupStmtItemHierEventDetail)
        {
        }

        protected override List<ItemHierEventEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmeventdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierEventEntity
                    {
                        EventCode = a.event_cd,
                        EventDescription = a.event_desc,
                        EventTypeCode = a.event_type_cd,
                        EventFrequencyCode = a.event_freq_cd,
                        InputReqIndicator = a.input_req_ind,
                        ExpressionDescription = a.expression_desc,
                        EveryNumber = a.every_nbr
                    }).ToList();
        }
    }

    public class SetupStmtItemHierMinMaxAllocationsAUDRepository : GenericSPRepository<ItemHierMinMaxAllocationsEntity, npc_sp_par_updset_stmtitmallocdetail_Result>, ISetupStmtItemHierMinMaxAllocationsAUDRepository
    {
        public SetupStmtItemHierMinMaxAllocationsAUDRepository() : base(ParProcNames.SetupStmtItemHierMinMaxAllocationsAUD)
        {
        }
    }

    public class SetupStmtItemHierMinMaxAllocationsDetailRepository : GenericSPRepository<ItemHierMinMaxAllocationsEntity, npc_sp_par_getset_stmtitmallocdetail_Result>, ISetupStmtItemHierMinMaxAllocationsDetailRepository
    {
        public SetupStmtItemHierMinMaxAllocationsDetailRepository() : base(ParProcNames.SetupStmtItemHierMinMaxAllocationsDetail)
        {
        }

        protected override List<ItemHierMinMaxAllocationsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmallocdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierMinMaxAllocationsEntity
                    {
                        MinMaxDescription = a.minmax_desc,
                        TitleId = a.product_id,
                        ReleaseCode = a.r2m_group_cd,
                        TerritoryCode = a.terr_cd,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        AllocationPercentage = a.fee_pct,
                        AllocationAmount = a.alloc_amt,
                        TerritoryTypeCode = a.terr_type_cd,
                        TerritoryName = a.terr_nm,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupStmtItemHierAdvanceAUDRepository : GenericSPRepository<ItemHierAdvanceEntity, npc_sp_par_updset_stmtitmadvdetail_Result>, ISetupStmtItemHierAdvanceAUDRepository
    {
        public SetupStmtItemHierAdvanceAUDRepository() : base(ParProcNames.SetupStmtItemHierAdvanceAUD)
        {
        }

        protected override List<ItemHierAdvanceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmadvdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierAdvanceEntity>();
        }
    }

    public class SetupStmtItemHierAdvanceDetailRepository : GenericSPRepository<ItemHierAdvanceEntity, npc_sp_par_getset_stmtitmadvdetail_Result>, ISetupStmtItemHierAdvanceDetailRepository
    {
        public SetupStmtItemHierAdvanceDetailRepository() : base(ParProcNames.SetupStmtItemHierAdvanceDetail, true)
        {
        }

        protected override List<ItemHierAdvanceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmadvdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierAdvanceEntity
                    {
                        EventCode = a.event_cd,
                        StmtItemCode = a.stmt_item_cd,
                        StmtItemDescription1 = a.stmt_item_desc_1 == null ? a.stmt_item_desc : a.stmt_item_desc_1,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        AdvanceTypeCode = a.advance_type_cd,
                        AdvanceAmount = a.advance_amt,
                        ParticipantStkRoleId = a.participant_stk_role_id,
                        ParticipantName = a.sname,
                        PartShareItemCode = a.part_share_item_cd == null ? null : a.part_share_item_cd,
                        DaysToPayNumber = a.days_to_pay_nbr,
                        AdminFeeIndicator = a.admin_fee_ind,
                        RecoupInterestIndicator = a.recoup_interest_ind,
                        PaymentActionCode = a.pymt_action_cd,
                        StaticRate = a.static_rate,
                        FinancialIndexCode = a.financial_index_cd,
                        IndexRateSourceCode = a.index_rate_source_cd,
                        CalSourceCode = a.cal_source_cd,
                        DayId = a.day_id,
                        MarginOperator1 = a.margin_operator1,
                        MarginRate1 = a.margin_rate1,
                        MarginOperator2 = a.margin_operator2,
                        MarginRate2 = a.margin_rate2,
                        ReportText = a.report_text,
                        DaysInYearNumber = a.days_in_year_nbr,
                        ContactStkRoleId = a.contact_stk_role_id,
                        DaysBeforePenalty = a.days_before_penalty,
                        CheckDateFormatted = a.check_dt,
                        StmtItemDescription2 = a.stmt_item_desc_2 == null ? null : a.stmt_item_desc_2,
                        ContactName = a.contact_nm,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }
    public class SetupStmtItemHierTotalAUDRepository : GenericSPRepository<ItemHierTotalEntity, npc_sp_par_updset_stmtitmtotaldetail_Result>, ISetupStmtItemHierTotalAUDRepository
    {
        public SetupStmtItemHierTotalAUDRepository() : base(ParProcNames.SetupStmtItemHierTotalAUD)
        {
        }
        protected override List<ItemHierTotalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_stmtitmtotaldetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<ItemHierTotalEntity>();
        }
    }

    public class SetupStmtItemHierTotalDetailRepository : GenericSPRepository<ItemHierTotalEntity, npc_sp_par_getset_stmtitmtotaldetail_Result>, ISetupStmtItemHierTotalDetailRepository
    {
        public SetupStmtItemHierTotalDetailRepository() : base(ParProcNames.SetupStmtItemHierTotalDetail)
        {
        }

        protected override List<ItemHierTotalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmtotaldetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierTotalEntity
                    {
                        StatementItemCode = a.stmt_item_cd,
                        StatementItemDescription = a.stmt_item_desc,
                        ItemCategoryCode = a.item_category_cd,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        ExcludefromCalcIndicator = a.exclude_from_calc_ind,
                        TotalOnlyIndicator = a.total_only_ind,
                        WizardIndicator = a.wizard_ind,
                        RptAsSchaColumn = a.rpt_as_scha_column,
                        VersionId = a.version_id,
                        RowOperationCode = a.row_operation_cd,
                        RowNumber = a.row_nbr,
                        FromSequenceNumber = a.from_Seq_nbr,
                        FromRowLabel = a.from_row_label,
                        ToSequenceNumber = a.to_seq_nbr,
                        ToRowLabel = a.to_row_label
                    }).ToList();
        }
    }

    public class SetupStmtItemHierTotalAvailableRepository : GenericSPRepository<ItemHierTotalEntity, npc_sp_par_getset_stmtitmtotalformatlst_Result>, ISetupStmtItemHierTotalAvailableRepository
    {
        public SetupStmtItemHierTotalAvailableRepository() : base(ParProcNames.SetupStmtItemHierTotalAvailable)
        {
        }
        protected override List<ItemHierTotalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmtotalformatlst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierTotalEntity
                    {
                        StatementId = a.stmt_id,
                        StatementSection = a.stmt_section,
                        RowLabel = a.row_label,
                        RowSequenceNumber = a.row_seq_nbr,
                        RowNumber = a.row_nbr
                    }).ToList();
        }
    }

    public class SetupStmtItemHierRecoupableStmtAssignRepository : GenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_updset_stmtitmrecoupassign_Result>, ISetupStmtItemHierRecoupableStmtAssignRepository
    {
        public SetupStmtItemHierRecoupableStmtAssignRepository() : base(ParProcNames.SetupStmtItemHierRecoupableStmtAssign)
        {
        }
    }

    public class SetupStmtItemHierRecoupableStmtDetailRepository : GenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_getset_stmtitmrecoupdetail_Result>, ISetupStmtItemHierRecoupableStmtDetailRepository
    {
        public SetupStmtItemHierRecoupableStmtDetailRepository() : base(ParProcNames.SetupStmtItemHierRecoupableStmtDetail)
        {
        }

        protected override List<ItemHierRecoupableStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmrecoupdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierRecoupableStmtEntity
                    {
                        ItemDescription = a.item_desc,
                        ObligationNumber = a.oblig_nbr,
                        RecoupDescription = a.recoup_desc,
                        RecoupPercent = a.recoup_pct,
                        StmtId = a.stmt_id,
                        StmtItemCode = a.stmt_item_cd,
                        RecoupStmtId = a.recoup_stmt_id,
                        RecoupItemCode = a.recoup_item_cd
                    }).ToList();
        }
    }

    public class SetupStmtItemHierRecoupableStmtAUDRepository : GenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_updset_stmtitmrecoupdetail_Result>, ISetupStmtItemHierRecoupableStmtAUDRepository
    {
        public SetupStmtItemHierRecoupableStmtAUDRepository() : base(ParProcNames.SetupStmtItemHierRecoupableStmtAUD)
        {
        }
    }

    public class SetupStmtItemHierRecoupableStmtListRepository : GenericSPRepository<ItemHierRecoupableStmtEntity, npc_sp_par_getset_stmtitmreftlst_Result>, ISetupStmtItemHierRecoupableStmtListRepository
    {
        public SetupStmtItemHierRecoupableStmtListRepository() : base(ParProcNames.ItemRefList)
        {
        }

        protected override List<ItemHierRecoupableStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmreftlst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierRecoupableStmtEntity
                    {
                        RowLabel = a.row_label,
                        RowNumber = a.row_nbr,
                        ColumnNumber = a.column_nbr,
                        StmtIndicator = a.stmt_ind,
                        RefIndicator = a.ref_ind,
                        ColumnLabel = a.column_label,
                        ItemCode = a.item_cd
                    }).ToList();
        }
    }

    public class SetupStmtItemHierItemDeletionListRepository : GenericSPRepository<ItemHierDeletionDependencyEntity, npc_sp_par_getstmt_itmdellst_Result>, ISetupStmtItemHierItemDeletionListRepository
    {
        public SetupStmtItemHierItemDeletionListRepository() : base(ParProcNames.SetupStmtItemHierItemDeletionList)
        {
        }
        protected override List<ItemHierDeletionDependencyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_itmdellst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierDeletionDependencyEntity
                    {
                        FullStmtNumber = a.full_stmt_nbr,
                        StmtDescription = a.stmt_desc,
                        ItemCode = a.item_cd,
                        ItemDescription = a.item_desc,
                        Destination = a.destination
                    }).ToList();
        }
    }

    public class SetupStmtItemHierRoyaltyItemsDetailRepository : GenericSPRepository<ItemHierRoyaltyItemsEntity, npc_sp_par_getset_itmhvrdetail_Result>, ISetupStmtItemHierRoyaltyItemsDetailRepository
    {
        public SetupStmtItemHierRoyaltyItemsDetailRepository() : base(ParProcNames.SetupStmtItemHierRoyaltyItemsDetail)
        {
        }

        protected override List<ItemHierRoyaltyItemsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_itmhvrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ItemHierRoyaltyItemsEntity
                    {
                        ContractItemCode = a.contract_item_cd,
                        GLItemCode = a.gl_item_cd,
                        HvCategoryCode = a.hv_category_cd
                    }).ToList();
        }
    }

    public class SetupStmtItemHierRoyaltyItemsAUDRepository : GenericSPRepository<ItemHierRoyaltyItemsEntity, npc_sp_par_updset_stmtitmrecoupdetail_Result>, ISetupStmtItemHierRoyaltyItemsAUDRepository
    {
        public SetupStmtItemHierRoyaltyItemsAUDRepository() : base(ParProcNames.SetupStmtItemHierRoyaltyItemsAUD)
        {
        }
    }
    #endregion

    #region Setup Stmt Schedule A Hierarchy
    public class SetupStmtSchdAHierarchyRepository : GenericSPRepository<SetupStmtScheduleAHierarchyTreeModel, npc_sp_par_getset_schA_tree_Result>, ISetupStmtSchdAHierarchyRepository
    {
        public SetupStmtSchdAHierarchyRepository() : base(ParProcNames.SetupStmtSchAHierarchy)
        {
        }
        protected override List<SetupStmtScheduleAHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_schA_tree_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtScheduleAHierarchyTreeModel
                    {
                        NodeId = a.child,
                        NodeParentId = a.parent,
                        NodeDescription = a.desc1,
                        ParentDescription = a.No_column_name1,
                        NodeId1 = a.id1,
                        NodeLevelNumber = a.lvl,
                        ColumnSeqNumber = a.column_seq_nbr
                    }).ToList();
        }
    }

    public class SetupStmtSchdAHierarchyDetailRepository : GenericSPRepository<SetupStmtScheduleAHierarchyEntity, npc_sp_par_getset_schacoldetail_Result>, ISetupStmtSchdAHierarchyDetailRepository
    {
        public SetupStmtSchdAHierarchyDetailRepository() : base(ParProcNames.SetupStmtSchAHierarchyDetail) { }

        protected override List<SetupStmtScheduleAHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_schacoldetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtScheduleAHierarchyEntity
                    {
                        ColumnId = a.column_id,
                        ColumnTypeCode = a.column_type_cd,
                        ColumnHeading1 = a.column_heading_1,
                        ColumnHeading2 = a.column_heading_2,
                        ColumnHeading3 = a.column_heading_3,
                        ColumnCode = a.column_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupStmtSchdAHierarchyAUDRepository : GenericSPRepository<SetupStmtScheduleAHierarchyEntity, npc_sp_par_updset_schacoldetail_Result>, ISetupStmtSchdAHierarchyAUDRepository
    {
        public SetupStmtSchdAHierarchyAUDRepository() : base(ParProcNames.SetupStmtSchAHierarchyAUD)
        {
        }
    }

    public class SetupStmtSchdAHierarchyColumnOrderRepository : GenericSPRepository<ScheduleAHierarchyColumnOrderEntity, npc_sp_par_getset_schAlst_Result>, ISetupStmtSchdAHierarchyColumnOrderRepository
    {
        public SetupStmtSchdAHierarchyColumnOrderRepository() : base(ParProcNames.SetupStmtSchAHierarchyColumnOrder)
        {
        }
        protected override List<ScheduleAHierarchyColumnOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_schAlst_Result> spResult)
        {
            return (from a in spResult
                    select new ScheduleAHierarchyColumnOrderEntity
                    {
                        ColumnId = a.COLUMN_ID,
                        ColumnHeading3 = a.COLUMN_HEADING_3,
                        ColumnSeqNumber = a.column_seq_nbr,
                        ColumnCode = a.column_Cd
                    }).ToList();
        }
    }

    public class SetupStmtSchdAHierarchyResequenceRepository : GenericSPRepository<ScheduleAHierarchyColumnOrderEntity, npc_sp_par_updset_schareseq_Result>, ISetupStmtSchdAHierarchyResequenceRepository
    {
        public SetupStmtSchdAHierarchyResequenceRepository() : base(ParProcNames.SetupStmtSchAHierarchyResequence)
        {
        }
    }

    public class SetupStmtSchdAHierarchyRowOrderRepository : GenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_getset_scha_rptlvl_Result>, ISetupStmtSchdAHierarchyRowOrderRepository
    {
        public SetupStmtSchdAHierarchyRowOrderRepository() : base(ParProcNames.SetupStmtSchAHierarchyRowOrder)
        {
        }
        protected override List<ScheduleAHierarchyRowOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_scha_rptlvl_Result> spResult)
        {
            return (from a in spResult
                    select new ScheduleAHierarchyRowOrderEntity
                    {
                        RowId = a.row_id,
                        RowSeqNumber = a.row_seq_nbr,
                        Level1R2MGroupDesc = a.lvl1_r2m_group_desc,
                        Level2TerrName = a.lvl2_terr_nm,
                        Level2R2MGroupDesc = a.lvl2_r2m_group_desc,
                        Level3TerrName = a.lvl3_terr_nm,
                        Level3R2MGroupDesc = a.lvl3_r2m_group_desc,
                        DefaultLevel = a.det_lvl
                    }).ToList();
        }
    }

    public class SetupStmtSchdAHierarchyRowOrderDetailRepository : GenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_getset_scha_rowdetail_Result>, ISetupStmtSchdAHierarchyRowOrderDetailRepository
    {
        public SetupStmtSchdAHierarchyRowOrderDetailRepository() : base(ParProcNames.SetupStmtSchAHierarchyRowOrderDetail) { }

        protected override List<ScheduleAHierarchyRowOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_scha_rowdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ScheduleAHierarchyRowOrderEntity
                    {
                        RowId = a.row_id,
                        Level1R2MGroupCode = a.lvl1_r2m_group_cd,
                        Level2R2MGroupCode = a.lvl2_r2m_group_cd,
                        Level3R2MGroupCode = a.lvl3_r2m_group_cd,
                        Level1TerrCode = a.lvl1_terr_cd,
                        Level2TerrCode = a.lvl2_terr_cd,
                        TerrDetailIndicator = a.terr_detail_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupStmtSchdAHierarchyRowOrderAUDRepository : GenericSPRepository<ScheduleAHierarchyRowOrderEntity, npc_sp_par_updset_scharowdetail_Result>, ISetupStmtSchdAHierarchyRowOrderAUDRepository
    {
        public SetupStmtSchdAHierarchyRowOrderAUDRepository() : base(ParProcNames.SetupStmtSchAHierarchyRowOrderAUD)
        {
        }
    }
    #endregion

    #region Setup Adjustment Report Document Selection
    public class SetupAdjustmenDocumentSelectionOverriddenRepository : GenericSPRepository<SetupDocumentSelectionEntity, npc_sp_par_getset_stmtassigneddocuments_ovridind_Result>, ISetupAdjustmenDocumentSelectionOverriddenRepository
    {
        public SetupAdjustmenDocumentSelectionOverriddenRepository() : base(ParProcNames.SetupAdjustmenDocumentSelectionOverridden)
        {
        }
        protected override List<SetupDocumentSelectionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtassigneddocuments_ovridind_Result> spResult)
        {
            return (from a in spResult
                    select new SetupDocumentSelectionEntity
                    {
                        OverRiddenIndicator = a.overridden_ind
                    }).ToList();
        }
    }

    public class SetupAdjustmentDocumentSelectionStmtDocumentRepository : GenericSPRepository<SetupDocumentSelectionEntity, npc_sp_par_updset_stmtdocumentperiod_Result>, ISetupAdjustmentDocumentSelectionStmtDocumentRepository
    {
        public SetupAdjustmentDocumentSelectionStmtDocumentRepository() : base(ParProcNames.SetupAdjustmentDocumentSelectionStmtDocument) { }
    }
    #endregion

    #region Territory List Flyoff
    public class TerritoryListRepository : GenericSPRepository<TerritoryListEntity, npc_sp_par_getcont_terrlst_Result>, ITerritoryListRepository
    {
        public TerritoryListRepository() : base(ParProcNames.TerritoryList)
        {
        }
        protected override List<TerritoryListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcont_terrlst_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryListEntity
                    {
                        TerrCode = a.terr_cd,
                        ShortName = a.short_nm
                    }).ToList();
        }
    }
    #endregion

    #region Setup Stmt 3rd Party Participations
    public class SetupStmtThirdPartyParticipationListRepository : GenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Getstmt_3rdpartlst_Result>, ISetupStmtThirdPartyParticipationListRepository
    {
        public SetupStmtThirdPartyParticipationListRepository() : base(ParProcNames.SetupStmtThirdPartyPartList) { }

        protected override List<SetupStmtThirdPartyParticipationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_Getstmt_3rdpartlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtThirdPartyParticipationEntity
                    {
                        ExcludeIndicator = a.Exclude_ind,
                        ProcessStmtId = a.process_stmt_id,
                        PartName = a.part_name,
                        ObligationNumber = a.obligation_nmbr,
                        DeemedIndicator = a.Deemed_ind,
                        DeemedStmtId = a.Deemed_stmt_id,
                        DeemedParticipantName = a.Deemed_Participant_name,
                        DeemedItemCode = a.Deemed_item_cd,
                        DeemedPreBreakPct = a.Prebreak_pct,
                        DeemedPostBreakPct = a.Postbreak_pct,
                        DeemedInitialComp = a.deemed_initial_comp,
                        PartShareStmtId = a.Part_shr_stmt_id,
                        PartShareParticipantName = a.Part_Shr_Participant_name,
                        PartShareItemCode = a.part_shr_item_cd,
                        PartSharePct = a.Part_Shr_pct,
                        StmtEpisodesCount = a.stmt_episodes_cnt,
                        ThirdPartyEpisodesCount = a.ThirdParty_episodes_cnt,
                        StmtEpisodesItemCode = a.stmt_episodes_item_cd,
                        ThirdPartyEpisodesItemCode = a.ThirdParty_episodes_item_cd,
                        ContractId = a.contract_id
                    }).ToList();
        }
    }

    public class SetupStmtThirdPartyParticipationDetailRepository : GenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Getstmt_3rdpartDetail_Result>, ISetupStmtThirdPartyParticipationDetailRepository
    {
        public SetupStmtThirdPartyParticipationDetailRepository() : base(ParProcNames.SetupStmtThirdPartyPartDetail) { }

        protected override List<SetupStmtThirdPartyParticipationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_Getstmt_3rdpartDetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtThirdPartyParticipationEntity
                    {
                        StatementId = a.Stmt_id,
                        ThirdPartyContractId = a.ThirdParty_contract_id,
                        ThirdpartyStmtId = a.Thirdparty_stmt_id,
                        ExcludeIndicator = a.Exclude_ind,
                        BonusOnlyIndicator = a.Bonus_only_ind,
                        DeemedIndicator = a.Deemed_ind,
                        DeemedPreBreakPct = a.Deemed_prebreak_pct,
                        DeemedPostBreakPct = a.Deemed_postbreak_pct,
                        DeemedStmtId = a.Deemed_stmt_id,
                        DeemedItemCode = a.Deemed_item_cd,
                        PartShareStmtId = a.Part_shr_stmt_id,
                        PartShareItemCode = a.part_shr_item_cd,
                        PartSharePct = a.Part_Shr_pct,
                        StmtEpisodesCount = a.stmt_episodes_cnt,
                        ThirdPartyEpisodesCount = a.ThirdParty_episodes_cnt,
                        StmtEpisodesItemCode = a.stmt_episodes_item_cd,
                        ThirdPartyEpisodesItemCode = a.ThirdParty_episodes_item_cd,
                        DeemedInitialComp = a.deemed_initial_comp
                    }).ToList();
        }
    }

    public class SetupStmtThirdPartyParticipationAUDRepository : GenericSPRepository<SetupStmtThirdPartyParticipationEntity, npc_sp_par_Updstmt_3rdpartDetail_Result>, ISetupStmtThirdPartyParticipationAUDRepository
    {
        public SetupStmtThirdPartyParticipationAUDRepository() : base(ParProcNames.SetupStmtThirdPartyPartAUD)
        {
        }
    }
    #endregion
}
