using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class SetupAdjustmentUpdateReportRepository : GenericSPRepository<SetupAdjustmentStmtEntity, npc_sp_par_updstmt_adjitmreport_Result>, ISetupAdjustmentUpdateReportRepository
    {
        public SetupAdjustmentUpdateReportRepository() : base(ParProcNames.SetupAdjustmentUpdateReport) { }
    }

    public class SetupAdjustmentStmtViewHierarchyRepository : GenericSPRepository<SetupAdjustmentReportTreeModel, npc_sp_par_getstmt_viewhierlst_Result>, ISetupAdjustmentStmtViewHierarchyRepository
    {
        public SetupAdjustmentStmtViewHierarchyRepository() : base(ParProcNames.SetupAdjustmentStmtViewHierarchy)
        {
        }
        protected override List<SetupAdjustmentReportTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_viewhierlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentReportTreeModel
                    {
                        NodeId = a.child,
                        NodeParentId = a.parent,
                        NodeDescription = a.row_desc,
                        FlagDescription = a.flag,
                        DateType = a.date_type,
                        NodeData = a.node_data,
                        No_column_name1 = a.No_column_name1,
                        NodeLevelNumber = a.lvl,
                        ContractId = a.contract_id,
                        No_column_name2 = a.No_column_name2,
                        No_column_name3 = a.No_column_name3,
                        DayId = a.day_id,
                        No_column_name4 = a.No_column_name4,
                        NewFileFormat = a.new_file_format
                    }).ToList();
        }
    }

    public class SetupAdjustmentViewHvarRepository : GenericSPRepository<SetupAdjustmentViewHvarEntity, npc_sp_par_HVARDetailReport_Result>, ISetupAdjustmentViewHvarRepository
    {
        public SetupAdjustmentViewHvarRepository() : base(ParProcNames.SetupAdjustmentViewHvar)
        {
        }
        protected override List<SetupAdjustmentViewHvarEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_HVARDetailReport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentViewHvarEntity
                    {
                        ProductId = a.product_id,
                        ContractId = a.contract_id,
                        DayId = a.day_id,
                        StmtId = a.stmt_id,
                        Name = a.Name,
                    }).ToList();
        }
    }

    public class SetupAdjustmentStmtViewHvarRepository : GenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_getstmt_adjHVreport_Result>, ISetupAdjustmentStmtViewHvarRepository
    {
        public SetupAdjustmentStmtViewHvarRepository() : base(ParProcNames.SetupAdjustmentStmtViewHvar)
        {
        }
        protected override List<SetupAdjustmentReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjHVreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentReportEntity
                    {
                        Photoplay = a.photoplay,
                        RunDate = a.run_dt,
                        Contract = a.contract,
                        Stmt = a.statement,
                        CompanyName = a.company_nm,
                        StmtItem = a.stmt_item,
                        DetailItem = a.detail_item,
                        CurrentIndicator = a.current_ind,
                        PeriodFrom = a.period_from,
                        PeriodTo = a.period_to,
                        ProductTitle = a.product_title,
                        AdjustmentComment = a.adj_comments,
                        SelectionId = a.selection_id,
                        ShortName = a.short_nm,
                        GlCode = a.gl_cd,
                        No_column_name1 = a.No_column_name1,
                        No_column_name2 = a.No_column_name2,
                        PermTemp = a.perm_temp,
                        Star = a.star,
                        AdjustmentOriginCode = a.adj_origin_cd,
                        SystemCodeDesc1 = a.system_code_desc1,
                        SystemCodeDesc2 = a.system_code_desc2,
                        DataOriginCode = a.data_origin_cd,
                        DataOriginDesc = a.data_origin_desc,
                        DistChannelDesc = a.dist_channel_desc,
                        CommonCode = a.common_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        SortOrder = a.sort_order,
                        MainSortOrder = a.main_sort_order,
                        RowSequenceNunber = a.row_seq_nbr,
                        R2mDescription = a.r2m_desc,
                        GenCompName = a.gen_comp_name,
                        Obligation = a.oblig,
                    }).ToList();
        }
    }

    public class SetupAdjustmentReportRepository : GenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_getstmt_adjreport_Result>, ISetupAdjustmentReportRepository
    {
        public SetupAdjustmentReportRepository() : base(ParProcNames.SetupAdjustmentReport)
        {
        }
        protected override List<SetupAdjustmentReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentReportEntity
                    {
                        Photoplay = a.photoplay,
                        RunDate = a.run_dt,
                        Contract = a.contract,
                        Stmt = a.statement,
                        CompanyName = a.company_nm,
                        StmtItem = a.stmt_item,
                        DetailItem = a.detail_item,
                        CurrentIndicator = a.current_ind,
                        PeriodFrom = a.period_from,
                        PeriodTo = a.period_to,
                        ProductTitle = a.product_title,
                        AdjustmentComment = a.adj_comments,
                        SgenNo = a.sgenno,
                        R2mDescription = a.r2m_desc,
                        ShortName = a.short_nm,
                        SourceCode = a.source_cd,
                        GlCode = a.gl_cd,
                        No_column_name1 = a.No_column_name1,
                        PermTemp = a.perm_temp,
                        Star = a.star,
                        AdjustmentOriginCode = a.adj_origin_cd,
                        CommonCode = a.common_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        SortOrder = a.sort_order,
                        MainSortOrder = a.main_sort_order,
                        RowSequenceNunber = a.row_seq_nbr,
                        Obligation = a.oblig,
                    }).ToList();
        }
    }

    #region Recreate Excel
    public class RecreateExcelDocumentRepository : GenericSPRepository<SetupAdjustmentReportBase, npc_sp_par_updrep_build_document_worksheet_Result>, IRecreateExcelDocumentRepository
    {
        public RecreateExcelDocumentRepository() : base(ParProcNames.RecreateExcelDocument)
        {
        }
    }

    public class RecreateExcelStmtRepository : GenericSPRepository<SetupAdjustmentReportBase, npc_sp_par_getrep_buildstmt_Result>, IRecreateExcelStmtRepository
    {
        public RecreateExcelStmtRepository() : base(ParProcNames.RecreateExcelStmt, 2)
        {

        }

        protected override List<SetupAdjustmentReportBase> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getrep_buildstmt_Result> spResult)
        {
            return new List<SetupAdjustmentReportBase>();
        }
    }
    #endregion

    #region Reports
    public class SetupAdjustmentINTReportRepository : GenericSPRepository<SetupAdjustmentINTReportEntity, npc_sp_par_getstmt_intreport_Result>, ISetupAdjustmentINTReportRepository
    {
        public SetupAdjustmentINTReportRepository() : base(ParProcNames.SetupAdjustmentINTReport)
        {
        }
        protected override List<SetupAdjustmentINTReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_intreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentINTReportEntity
                    {
                        HdrPhotoplay = a.hdr_photoplay,
                        Hdrparticipant = a.hdr_participant,
                        Hdrobligationid = a.hdr_obligation_id,
                        Hdrinterestat = a.hdr_interest_at,
                        Hdrcalculation = a.hdr_calculation,
                        Indexperiodenddt = a.index_period_end_dt,
                        Idxrate = a.idx_rate,
                        Adjrate = a.adj_rate,
                        Nbrofdays = a.nbr_of_days,
                        Periodtype = a.period_type,
                        Factoramt = a.factor_amt,
                        Participationsamt = a.participations_amt,
                        Directcostamt = a.direct_cost_amt,
                        Termdealamt = a.term_deal_amt,
                        Directcostsupvamt = a.direct_cost_supv_amt,
                        Totalprodcostamt = a.total_prodcost_amt,
                        Periodinterestamt = a.period_interest_amt,
                        Cumminterestamt = a.cumm_interest_amt,
                        Producershareamt = a.producer_share_amt,
                        Producershareadjamt = a.producer_share_adj_amt,
                        Cummproducershareamt = a.cumm_producer_share_amt,
                        Interestrecoupedamt = a.interest_recouped_amt,
                        Cumminterestrecoupedamt = a.cumm_interest_recouped_amt,
                        Cumminterestunrecoupedamt = a.cumm_interest_unrecouped_amt,
                        Cummprincipalrecoupedamt = a.cumm_principal_recouped_amt,
                        Cummprincipalunrecoupedamt = a.cumm_principal_unrecouped_amt,
                        Companyname = a.company_name,
                        Hrdind = a.hrd_ind,
                        Participantind = a.participant_ind,
                        Directcostsupvfee = a.direct_cost_supv_fee,
                        NoColumnName1 = a.No_Column_Name1,
                        Rownbr = a.row_nbr,
                        Termdealsupvfee = a.term_deal_supv_fee,
                        Termdealsupvamt = a.term_deal_supv_amt,
                        FtgTermDealNoIntamt = a.ftg_TermDealNoInt_amt,
                        FtgOverBudgetPenaltyNoIntamt = a.ftg_OverBudgetPenaltyNoInt_amt,
                        Dircostadmrate = a.dircostadm_rate,
                        Grosspartadmrate = a.grosspartadm_rate,
                        Termdealadmrate = a.termdealadm_rate,
                        Interestcreditamt = a.interest_credit_amt,
                        FtgAdminNoIntamt = a.ftg_AdminNoInt_amt,
                        Prodcostfromstmt = a.prodcost_from_stmt,
                        Reportformatcddesc = a.report_format_cd_desc,
                        Ftgpostbreakcopamt = a.ftg_postbreak_cop_amt
                    }).ToList();
        }
    }

    public class SetupAdjustmentSTMTHeaderRepository : GenericSPRepository<SetupAdjustmentSTMTReportEntity, npc_sp_par_getset_stmtprevhdr_Result>, ISetupAdjustmentSTMTHeaderRepository
    {
        public SetupAdjustmentSTMTHeaderRepository() : base(ParProcNames.SetupAdjustmentSTMTHeader)
        {
        }
        protected override List<SetupAdjustmentSTMTReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtprevhdr_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentSTMTReportEntity
                    {
                        ObligNbr = a.oblig_nbr,
                        Companynm = a.company_nm,
                        Contractgroupdesc = a.contract_group_desc,
                        Contracttype = a.contract_type,
                        Divisioncd = a.division_cd,
                        Behalfcd = a.behalf_cd,
                        Crcycd = a.crcy_cd,
                        Corporateind = a.corporate_ind,
                        Participantdesc = a.participant_desc,
                        FlagDescription = a.flag,
                        Contractid = a.contract_id,
                        Groupid = a.group_id,
                        Stmtid = a.stmt_id,
                        Stmttypecd = a.stmt_type_cd,
                        Initreleasedt = a.init_release_dt,
                        Currdesc = a.curr_desc,
                        Divdesc = a.div_desc,
                        Stmttype = a.stmt_type,
                        Propertytitleoverride = a.property_title_override,
                        Periodfrom = a.periodfrom,
                        Periodto = a.periodto,
                        Stmtdesc = a.stmt_desc,
                    }).ToList();
        }
    }

    public class SetupAdjustmentSTMTReportRepository : GenericSPRepository<SetupAdjustmentSTMTReportEntity, npc_sp_par_stmt_view_report_Result>, ISetupAdjustmentSTMTReportRepository
    {
        public SetupAdjustmentSTMTReportRepository() : base(ParProcNames.SetupAdjustmentSTMTReport)
        {
        }
        protected override List<SetupAdjustmentSTMTReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_stmt_view_report_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentSTMTReportEntity
                    {
                        RowNbr = a.row_nbr,
                        NoColumnName1 = a.No_Column_Name1,
                        Columnnbr = a.column_nbr,
                        Columnlabel = a.column_label,
                        Stmtind = a.stmt_ind,
                        Stmtitemcd = a.stmt_item_cd,
                        Commoncd = a.common_cd,
                        Cellformat = a.cell_format,
                        Rowformat = a.row_format,
                        ColumnFormat = a.column_Format,
                        Rowwrap = a.row_wrap,
                        Columnwrap = a.column_wrap,
                        MaskCd = a.mask_Cd,
                        Stmtsectioncd = a.stmt_section_cd,
                        ITD = a.ITD,
                        Currentperiodamt = a.current_period_amt,
                        Sectioncd = a.section_cd,
                        Printind = a.print_ind,
                        Columntype = a.column_type,
                        Priorperiodamt = a.prior_period_amt,
                        NoColumnName2 = a.No_Column_Name2,
                        Cashbreakevenamt = a.cash_break_even_amt
                    }).ToList();
        }
    }

    public class SetupAdjustmentSchDeatilRepository : GenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getpa_sch1detail_Result>, ISetupAdjustmentSchDeatilRepository
    {
        public SetupAdjustmentSchDeatilRepository() : base(ParProcNames.SetupAdjustmentSch1Detail)
        {
        }
        protected override List<SetupAdjustmentS1AS1BS1PReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_sch1detail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentS1AS1BS1PReportEntity
                    {
                        ProductId = a.product_id,
                        Producttitle = a.product_title,
                        Bdayid = a.bday_id,
                        Edayid = a.eday_id,
                        Currentperiodind = a.current_period_ind,
                        Workind = a.work_ind,
                        Bysourceind = a.bysource_ind,
                        Selectionidstr = a.selection_id_str,
                        Filterid = a.filter_id,
                        Inclchildprodind = a.incl_child_prod_ind,
                        Updnbr = a.updnbr
                    }).ToList();
        }
    }

    public class SetupAdjustmentSchDescRepository : GenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getset_stmtitmincexc_salescatdesc_Result>, ISetupAdjustmentSchDescRepository
    {
        public SetupAdjustmentSchDescRepository() : base(ParProcNames.SetupAdjustmentSch1Desc)
        {
        }
        protected override List<SetupAdjustmentS1AS1BS1PReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtitmincexc_salescatdesc_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentS1AS1BS1PReportEntity
                    {
                        Salescategorycd = a.sales_category_cd,
                        Commoncd = a.common_cd
                    }).ToList();
        }
    }

    public class SetupAdjustmentSchReportRepository : GenericSPRepository<SetupAdjustmentS1AS1BS1PReportEntity, npc_sp_par_getset_sch1aprev_Result>, ISetupAdjustmentSchReportRepository
    {
        public SetupAdjustmentSchReportRepository() : base(ParProcNames.SetupAdjustmentSch1Report)
        {
        }
        protected override List<SetupAdjustmentS1AS1BS1PReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1aprev_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentS1AS1BS1PReportEntity
                    {
                        Desc1 = a.desc1,
                        Col2 = a.col_2,
                        Col3 = a.col_3,
                        Col3id = a.col3_id
                    }).ToList();
        }
    }

    public class SetupAdjustmentDReportRepository : GenericSPRepository<SetupAdjustmentDReportEntity, npc_sp_stg_getsum_dsparpt_Result>, ISetupAdjustmentDReportRepository
    {
        public SetupAdjustmentDReportRepository() : base(ParProcNames.SetupAdjustmentDReport)
        {
        }
        protected override List<SetupAdjustmentDReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsum_dsparpt_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentDReportEntity
                    {
                        ProductId = a.product_id,
                        NoColumnName1 = a.No_Column_Name1,
                        Producttitle = a.product_title
                    }).ToList();
        }
    }

    public class SetupAdjustmentDITReportRepository : GenericSPRepository<SetupAdjustmentDITReportEntity, npc_sp_par_getstmt_advintreport_Result>, ISetupAdjustmentDITReportRepository
    {
        public SetupAdjustmentDITReportRepository() : base(ParProcNames.SetupAdjustmentDITReport)
        {
        }
        protected override List<SetupAdjustmentDITReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_advintreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentDITReportEntity
                    {
                        HdrPhotoplay = a.hdr_photoplay,
                        Hdrparticipant = a.hdr_participant,
                        Hdrobligationid = a.hdr_obligation_id,
                        Hdrinterestat = a.hdr_interest_at,
                        Hdrcalculation = a.hdr_calculation,
                        Dayid = a.day_id,
                        Periodenddt = a.period_end_dt,
                        Periodindexrate = a.period_index_rate,
                        Periodadjrate = a.period_adj_rate,
                        Nbrofdays = a.nbr_of_days,
                        Partialfull = a.partial_full,
                        Factor = a.factor,
                        Advanceamt = a.advance_amt,
                        Advanceadjamt = a.advance_adj_amt,
                        Totalprincipalamt = a.total_principal_amt,
                        Periodinterestamt = a.period_interest_amt,
                        Cumminterestamt = a.cumm_interest_amt,
                        Participantshramt = a.participant_shr_amt,
                        Participantshradjamt = a.participant_shr_adj_amt,
                        Adjustedparticipantshramt = a.adjusted_participant_shr_amt,
                        Cummparticipantshramt = a.cumm_participant_shr_amt,
                        Cummparticipantshradjamt = a.cumm_participant_shr_adj_amt,
                        Cummadjustedparticipantshramt = a.cumm_adjusted_participant_shr_amt,
                        Interestrecoupedamt = a.interest_recouped_amt,
                        Cumminterestrecoupedamt = a.cumm_interest_recouped_amt,
                        Cumminterestunrecoupedamt = a.cumm_interest_unrecouped_amt,
                        Principalrecoupedamt = a.principal_recouped_amt,
                        Cummprincipalrecoupedamt = a.cumm_principal_recouped_amt,
                        Cummprincipalunrecoupedamt = a.cumm_principal_unrecouped_amt,
                        Companyname = a.company_name,
                        Rownbr = a.row_nbr
                    }).ToList();
        }
    }

    public class SetupAdjustmentRESReportRepository : GenericSPRepository<SetupAdjustmentRESReportEntity, npc_sp_par_getstmt_resintreport_Result>, ISetupAdjustmentRESReportRepository
    {
        public SetupAdjustmentRESReportRepository() : base(ParProcNames.SetupAdjustmentRESReport)
        {
        }
        protected override List<SetupAdjustmentRESReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_resintreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentRESReportEntity
                    {
                        Photoplay = a.photoplay,
                        Column1 = a.Column1,
                        Contract = a.contract,
                        Statement = a.statement,
                        Paidaccrued = a.paid_accrued,
                        Guildstkroleid = a.guild_stk_role_id,
                        Talentname = a.talent_name,
                        Column2 = a.Column2,
                        Column3 = a.Column3,
                        Column4 = a.Column4,
                        Companyname = a.company_name,
                        Showind = a.show_ind,
                        Sort = a.sort
                    }).ToList();
        }
    }

    public class SetupAdjustmentSchAReportRepository : GenericSPRepository<SetupAdjustmentSchAReportEntity, npc_sp_par_getpa_schadetail_Result>, ISetupAdjustmentSchAReportRepository
    {
        public SetupAdjustmentSchAReportRepository() : base(ParProcNames.SetupAdjustmentSchAReport)
        {
        }
        protected override List<SetupAdjustmentSchAReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_schadetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentSchAReportEntity
                    {
                        Photoplay = a.photoplay,
                        Participant = a.participant,
                        Fullstmtnbr = a.full_stmt_nbr,
                        Column1 = a.Column1
                    }).ToList();
        }
    }

    public class SetupAdjustmentSchBReportRepository : GenericSPRepository<SetupAdjustmentSchBReportEntity, npc_sp_par_getstmt_schBreport_Result>, ISetupAdjustmentSchBReportRepository
    {
        public SetupAdjustmentSchBReportRepository() : base(ParProcNames.SetupAdjustmentSchBReport)
        {
        }
        protected override List<SetupAdjustmentSchBReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_schBreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentSchBReportEntity
                    {
                        Photoplay = a.photoplay,
                        Participant = a.participant,
                        Obligation = a.obligation,
                        Participantname = a.participant_name,
                        Advancebonus = a.advance_bonus,
                        Advancetype = a.advance_type,
                        Description = a.description,
                        Amount = a.amount,
                        Datepaid = a.date_paid,
                        Amountearned = a.amount_earned,
                        RunDateTime = a.runDateTime,
                        Companyname = a.company_name
                    }).ToList();
        }
    }

    public class SetupAdjustmentHVReportRepository : GenericSPRepository<SetupAdjustmentHVReportEntity, npc_sp_par_getstmt_hvrreport_Result>, ISetupAdjustmentHVReportRepository
    {
        public SetupAdjustmentHVReportRepository() : base(ParProcNames.SetupAdjustmentHVReport)
        {
        }
        protected override List<SetupAdjustmentHVReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_hvrreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentHVReportEntity
                    {
                        PeriodId = a.period_id,
                        Selectionid = a.selection_id,
                        NoColumnName1 = a.No_Column_Name1,
                        NoColumnName2 = a.No_Column_Name2,
                        NoColumnName3 = a.No_Column_Name3,
                        NoColumnName4 = a.No_Column_Name4,
                        NoColumnName5 = a.No_Column_Name5,
                        NoColumnName6 = a.No_Column_Name6,
                        NoColumnName7 = a.No_Column_Name7,
                        NoColumnName8 = a.No_Column_Name8,
                        NoColumnName9 = a.No_Column_Name9,
                        NoColumnName10 = a.No_Column_Name10,
                        NoColumnName11 = a.No_Column_Name11,
                        NoColumnName12 = a.No_Column_Name12
                    }).ToList();
        }
    }

    public class SetupAdjustmentGRSReportRepository : GenericSPRepository<SetupAdjustmentGRSReportEntity, npc_sp_par_getstmt_grspartreport_Result>, ISetupAdjustmentGRSReportRepository
    {
        public SetupAdjustmentGRSReportRepository() : base(ParProcNames.SetupAdjustmentGRSReport)
        {
        }
        protected override List<SetupAdjustmentGRSReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_grspartreport_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentGRSReportEntity
                    {
                        Photoplay = a.photoplay,
                        Participant = a.participant,
                        Obligation = a.obligation,
                        Participantname = a.participant_name,
                        Statement = a.statement,
                        Prepostind = a.pre_postind,
                        Column1 = a.Column1,
                        Column2 = a.Column2,
                        Column3 = a.Column3,
                        Column4 = a.Column4,
                        Column5 = a.Column5,
                        Column6 = a.Column6,
                        Column7 = a.Column7,
                        Reportable = a.reportable,
                        Companyname = a.company_name,
                        Rundatetime = a.rundatetime,
                        Fullstmtnbr = a.full_stmt_nbr
                    }).ToList();
        }
    }

    public class SetupAdjustmentDIRReportRepository : GenericSPRepository<SetupAdjustmentReportEntity, npc_sp_par_updpa_getdircostrpt_Result>, ISetupAdjustmentDIRReportRepository
    {
        public SetupAdjustmentDIRReportRepository() : base(ParProcNames.SetupAdjustmentDIRReport) { }
    }

    public class SetupAdjustmentHVActReportRepository : GenericSPRepository<SetupAdjustmentHVActReportEntity, npc_sp_par_getpa_hvactivity_Result>, ISetupAdjustmentHVActReportRepository
    {
        public SetupAdjustmentHVActReportRepository() : base(ParProcNames.SetupAdjustmentHVACTReport)
        {
        }
        protected override List<SetupAdjustmentHVActReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_hvactivity_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentHVActReportEntity
                    {
                        ProductTitle = a.product_title,
                        Market = a.market,
                        Selection = a.selection,
                        Territory = a.territory,
                        Item = a.item,
                        Currmtdamt = a.curr_mtd_amt,
                        Priormtdamt = a.prior_mtd_amt,
                        Curritdamt = a.curr_itd_amt,
                        Prioritdamt = a.prior_itd_amt,
                        Adjustamt = a.adjust_amt,
                    }).ToList();
        }
    }
    #endregion

    #region Cover Letter Node
    public class AdjustmentReportCoverLetterCreateRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_CreateLetters_Result>, IAdjustmentReportCoverLetterCreateRepository
    {
        public AdjustmentReportCoverLetterCreateRepository() : base(ParProcNames.AdjustmentReportCoverLetterUpdate) { }
    }

    public class AdjustmentReportCoverLetterListRepository : GenericSPRepository<AdjustmentReportCoverLetterGridModel, npc_sp_par_getcov_letterlst_Result>, IAdjustmentReportCoverLetterListRepository
    {
        public AdjustmentReportCoverLetterListRepository() : base(ParProcNames.AdjustmentReportCoverLetterList)
        {
        }
        protected override List<AdjustmentReportCoverLetterGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_letterlst_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportCoverLetterGridModel
                    {
                        ContractName = a.No_column_name1.Substring(0, a.No_column_name1.IndexOf(" ")),
                        PayeeName = a.No_column_name1.Substring(a.No_column_name1.IndexOf(" ")),
                        TemplateName = a.template_name,
                        LetterId = a.letter_id,
                        ContractId = a.contract_id,
                        PayeeId = a.payee_id,
                        TemplateId = a.template_id,
                        PayeeType = a.payee_type,
                        Comment = a.comment,
                        DeliveryNumber = a.delivery_number,
                        LetterDate = a.letter_Date
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterDetailRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_letterdetail_Result>, IAdjustmentReportCoverLetterDetailRepository
    {
        public AdjustmentReportCoverLetterDetailRepository() : base(ParProcNames.AdjustmentReportCoverLetterDetail)
        {
        }
        protected override List<AdjustmentReportCoverLetterEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_letterdetail_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportCoverLetterEntity
                    {
                        LetterType = a.letter_type,
                        LogoCode = a.logo_cd,
                        SalutationCode = a.salutation_cd,
                        ClosingCode = a.closing_cd,
                        DeliveryMethodCode = a.delivery_method_cd,
                        DeliveryNumber = a.delivery_number,
                        DeliveryDate = a.ddate,
                        DeliveryComment = a.delivery_comment,
                        SystemUserId = a.system_userid,
                        LetterDate = a.letter_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterAUDRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_CoverLetter_Result>, IAdjustmentReportCoverLetterAUDRepository
    {
        public AdjustmentReportCoverLetterAUDRepository() : base(ParProcNames.AdjustmentReportCoverLetterAUD) { }
    }

    public class AdjustmentReportCoverLetterClausesRepository : GenericSPRepository<AdjustmentReportListClauseGridModel, npc_sp_par_getcov_clauses_Result>, IAdjustmentReportCoverLetterClausesRepository
    {
        public AdjustmentReportCoverLetterClausesRepository() : base(ParProcNames.AdjustmentReportCoverLetterClauses)
        {
        }
        protected override List<AdjustmentReportListClauseGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_clauses_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportListClauseGridModel
                    {
                        ClauseText = a.clause_text,
                        SeqNbr = a.seq_nbr,
                        LetterId = a.letter_id,
                        BoldIndicator = a.No_column_name1
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterClausesDetailRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_clausetext_Result>, IAdjustmentReportCoverLetterClausesDetailRepository
    {
        public AdjustmentReportCoverLetterClausesDetailRepository() : base(ParProcNames.AdjustmentReportCoverLetterClausesDetail)
        {
        }
        protected override List<AdjustmentReportCoverLetterEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_clausetext_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportCoverLetterEntity
                    {
                        ClauseText = a.clause_Text,
                        BoldIndicator = a.No_column_name1
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterClauseNameRepository : GenericSPRepository<AdjustmentReportListClauseGridModel, npc_sp_par_getcov_templClauses_Result>, IAdjustmentReportCoverLetterClauseNameRepository
    {
        public AdjustmentReportCoverLetterClauseNameRepository() : base(ParProcNames.PymtListClausesDetail)
        {
        }
        protected override List<AdjustmentReportListClauseGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_templClauses_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportListClauseGridModel
                    {
                        ClauseId = a.clause_id,
                        ClauseName = a.clause_name,
                        ClauseText = a.clause_text
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterClausesAUDRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_letterclauses_Result>, IAdjustmentReportCoverLetterClausesAUDRepository
    {
        public AdjustmentReportCoverLetterClausesAUDRepository() : base(ParProcNames.AdjustmentReportCoverLetterClausesAUD) { }
    }

    public class AdjustmentReportCoverLetterClausesReseqRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_ClauseSeq_Result>, IAdjustmentReportCoverLetterClausesReseqRepository
    {
        public AdjustmentReportCoverLetterClausesReseqRepository() : base(ParProcNames.AdjustmentReportCoverLetterClausesReseq) { }
    }

    public class AdjustmentReportCoverLetterMergeListRepository : GenericSPRepository<AdjustmentReportCoverLetterGridModel, npc_sp_par_getcov_MergeVals_Result>, IAdjustmentReportCoverLetterMergeListRepository
    {
        public AdjustmentReportCoverLetterMergeListRepository() : base(ParProcNames.AdjustmentReportCoverLetterMergeList)
        {
        }
        protected override List<AdjustmentReportCoverLetterGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_MergeVals_Result> spResult)
        {
            return (from a in spResult
                    select new AdjustmentReportCoverLetterGridModel
                    {
                        MergeField = a.MergeField,
                        MergeValue = a.MergeValue,
                        LetterId = a.letter_id
                    }).ToList();
        }
    }

    public class AdjustmentReportCoverLetterMergeUpdateRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_MergeValues_Result>, IAdjustmentReportCoverLetterMergeUpdateRepository
    {
        public AdjustmentReportCoverLetterMergeUpdateRepository() : base(ParProcNames.AdjustmentReportCoverLetterMergeUpdate) { }
    }

    public class AdjustmentReportCoverLetterCopyRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_updcov_copyletter_Result>, IAdjustmentReportCoverLetterCopyRepository
    {
        public AdjustmentReportCoverLetterCopyRepository() : base(ParProcNames.AdjustmentReportCoverLetterCopy) { }
    }

    public class AdjustmentReportCoverLetterGenerateRepository : GenericSPRepository<AdjustmentReportCoverLetterEntity, npc_sp_par_getcov_buildletter_Result>, IAdjustmentReportCoverLetterGenerateRepository
    {
        public AdjustmentReportCoverLetterGenerateRepository() : base(ParProcNames.AdjustmentReportCoverLetterGenerate, 1) { }
    }
    #endregion
}
