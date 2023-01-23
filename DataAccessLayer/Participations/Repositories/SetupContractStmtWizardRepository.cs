using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Assign Templates
    public class StmtWizardAssignTemplatesRepository : GenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_getwiz_detail_Result>, IStmtWizardAssignTemplateRepository
    {
        public StmtWizardAssignTemplatesRepository() : base(ParProcNames.StmtWizardAssignTemplates) { }

        protected override List<StmtWizardAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_detail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardAssignTemplatesEntity
                    {
                        BreakEvenGrossTemplateId = a.brk_gross_template_id,
                        BreakEvenNetFixedTemplateId = a.brk_net_fixed_template_id,
                        BreakEvenNetRollingTemplateId = a.brk_net_rolling_template_id,
                        GrossTemplateId = a.gross_template_id,
                        FeeTemplateId = a.fee_template_id,
                        NetTemplateId = a.net_template_id,
                        WizardId = a.wizard_id,
                        StatementDesc = a.stmt_desc
                    }).ToList();
        }
    }

    public class StmtWizardAssignTemplatesCloneRepository : GenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_clone_finalized_Result>, IStmtWizardAssignTemplateCloneRepository
    {
        public StmtWizardAssignTemplatesCloneRepository() : base(ParProcNames.StmtWizardAssignTemplatesClone) { }

        protected override List<StmtWizardAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updwiz_clone_finalized_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardAssignTemplatesEntity
                    {
                        WizardId = a.clone_wiz_id
                    }).ToList();
        }
    }

    public class StmtWizardAssignTemplatesAUDRepository : GenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_detail_Result>, IStmtWizardAssignTemplateAUDRepository
    {
        public StmtWizardAssignTemplatesAUDRepository() : base(ParProcNames.StmtWizardAssignTemplatesAUD) { }

        protected override List<StmtWizardAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updwiz_detail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].wizard_id : null;
            return new List<StmtWizardAssignTemplatesEntity>();
        }
    }
    #endregion

    #region Gross Statement Terms
    public class StmtWizardGrossStmtTermsRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_grslst_Result>, IStmtWizardGrossStmtTermsRepository
    {
        public StmtWizardGrossStmtTermsRepository() : base(ParProcNames.StmtWizardGrossStmtTermsList) { }

        protected override List<StmtWizardGrossStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_grslst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardGrossStmtTermsEntity
                    {
                        GrossNetId = a.gross_id,
                        StatementId = a.stmt_id,
                        VersionId = a.version_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt == null ? 0 : a.minmax_flat_amt,
                        MinmaxPct = a.minmax_pct,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.minmax_rate == null ? 0 : a.minmax_rate
                    }).ToList();
        }
    }

    public class StmtWizardGrossStmtTermsDetailRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_grsdetail_Result>, IStmtWizardGrossStmtTermsDetailRepository
    {
        public StmtWizardGrossStmtTermsDetailRepository() : base(ParProcNames.StmtWizardGrossStmtTermsDetail) { }

        protected override List<StmtWizardGrossStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_grsdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardGrossStmtTermsEntity
                    {
                        StatementId = a.stmt_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.minmax_rate,
                        MinmaxPct = a.minmax_pct,
                    }).ToList();
        }
    }

    public class StmtWizardGrossStmtTermsAUDRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_updwiz_grsdetail_Result>, IStmtWizardGrossStmtTermsAUDRepository
    {
        public StmtWizardGrossStmtTermsAUDRepository() : base(ParProcNames.StmtWizardGrossStmtTermsAUD) { }
    }
    #endregion

    #region Net Statement Terms
    public class StmtWizardNetStmtTermsRepository : GenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_netlst_Result>, IStmtWizardNetStmtTermsRepository
    {
        public StmtWizardNetStmtTermsRepository() : base(ParProcNames.StmtWizardNetStmtTermsList) { }

        protected override List<StmtWizardNetStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_netlst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardNetStmtTermsEntity
                    {
                        GrossNetId = a.net_id,
                        StatementId = a.stmt_id,
                        VersionId = a.version_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt == null ? 0 : a.minmax_flat_amt,
                        MinmaxPct = a.minmax_pct,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.minmax_rate == null ? 0 : a.minmax_rate
                    }).ToList();
        }
    }

    public class StmtWizardNetStmtTermsDetailRepository : GenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_netdetail_Result>, IStmtWizardNetStmtTermsDetailRepository
    {
        public StmtWizardNetStmtTermsDetailRepository() : base(ParProcNames.StmtWizardNetStmtTermsDetail) { }

        protected override List<StmtWizardNetStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_netdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardNetStmtTermsEntity
                    {
                        StatementId = a.stmt_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.minmax_rate,
                        MinmaxPct = a.minmax_pct,
                    }).ToList();
        }
    }

    public class StmtWizardNetStmtTermsHeaderRepository : GenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_getwiz_header_Result>, IStmtWizardNetStmtTermsWizardHeaderRepository
    {
        public StmtWizardNetStmtTermsHeaderRepository() : base(ParProcNames.StmtWizardNetStmtTermsHeader) { }

        protected override List<StmtWizardNetStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_header_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardNetStmtTermsEntity
                    {
                        BreakNetFixedTemplateId = a.Brk_Net_fixed_template_id,
                        BreakNetRollingTemplateId = a.Brk_Net_rolling_template_id,
                        NetFixed = a.net_fixed,
                        NetRolling = a.net_rolling
                    }).ToList();
        }

    }

    public class StmtWizardNetStmtTermsAUDRepository : GenericSPRepository<StmtWizardNetStmtTermsEntity, npc_sp_par_updwiz_netdetail_Result>, IStmtWizardNetStmtTermsAUDRepository
    {
        public StmtWizardNetStmtTermsAUDRepository() : base(ParProcNames.StmtWizardNetStmtTermsAUD) { }
    }
    #endregion

    #region Royalty Rate Override 
    public class StmtWizardRoyaltyRateOverrideRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideGridModel, npc_sp_par_getwiz_hvr_override_Result>, IStmtWizardRoyaltyRateOverrideRepository
    {
        public StmtWizardRoyaltyRateOverrideRepository() : base(ParProcNames.StmtWizardRoyaltyRateOverride) { }

        protected override List<StmtWizardRoyaltyRateOverrideGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_hvr_override_Result> spResult)
        {
            List<StmtWizardRoyaltyRateOverrideGridModel> StmtWizardRoyaltyRateList = new List<StmtWizardRoyaltyRateOverrideGridModel>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new StmtWizardRoyaltyRateOverrideGridModel
                                         {
                                             HomeVideoCategory = a.hv_category,
                                             DefaultIndicatior = Convert.ToBoolean(a.def_ind),
                                             ItemCode = a.item_cd,
                                             StatementItemDesc = a.stmt_item_desc,
                                             ItemCategory = a.item_category,
                                             HomeVideoCategoryCode = a.hv_category_cd
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardRoyaltyRateOverrideDetailRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_assignitm_hvcateg_Result>, IStmtWizardRoyaltyRateOverrideDetailRepository
    {
        public StmtWizardRoyaltyRateOverrideDetailRepository() : base(ParProcNames.StmtWizardRoyaltyRateOverrideDetail) { }

        protected override List<StmtWizardRoyaltyRateOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_assignitm_hvcateg_Result> spResult)
        {
            List<StmtWizardRoyaltyRateOverrideEntity> StmtWizardRoyaltyRateList = new List<StmtWizardRoyaltyRateOverrideEntity>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new StmtWizardRoyaltyRateOverrideEntity
                                         {
                                             HomeVideoCategoryCode = a.hv_category_cd,
                                             ContractItemCode = a.contract_item_cd,
                                             GlItemCode = a.gl_item_cd
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardRoyaltyRateOverrideAUDRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_updwiz_assignitm_hvcateg_Result>, IStmtWizardRoyaltyRateOverrideAUDRepository
    {
        public StmtWizardRoyaltyRateOverrideAUDRepository() : base(ParProcNames.StmtWizardRoyaltyRateOverrideAUD) { }
    }

    public class StmtWizardRoyaltyRateOverrideWizardRepository : GenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_getwiz_royalty_override_Result>, IStmtWizardRoyaltyRateOverrideWizardRepository
    {
        public StmtWizardRoyaltyRateOverrideWizardRepository() : base(ParProcNames.StmtWizardRoyaltyRateOverrideWizard)
        {
        }

        protected override List<RoyaltyRateWizardEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_royalty_override_Result> spResult)
        {
            List<RoyaltyRateWizardEntity> StmtWizardRoyaltyRateList = new List<RoyaltyRateWizardEntity>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new RoyaltyRateWizardEntity
                                         {
                                             HomeVideoFormatCode = a.hv_format_cd,
                                             DeductReservesInd = a.deduct_reserves_ind,
                                             SellThru = a.sell_thru,
                                             Rental = a.rental,
                                             FirstTimeLoad = a.first_time_load
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardRoyaltyRateOverrideWizardAUDRepository : GenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_updwiz_royalty_override_Result>, IStmtWizardRoyaltyRateOverrideWizardAUDRepository
    {
        public StmtWizardRoyaltyRateOverrideWizardAUDRepository() : base(ParProcNames.StmtWizardRoyaltyRateOverrideWizardAUD) { }
    }
    #endregion

    #region Contract Statement
    public class StmtWizardContractStmtRepository : GenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_getwiz_breakevenlst_Result>, IStmtWizardContractStmtRepository
    {
        public StmtWizardContractStmtRepository() : base(ParProcNames.StmtWizardContractStmtList) { }

        protected override List<StmtWizardContractStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breakevenlst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardContractStmtEntity
                    {
                        GroupBreakevenId = a.grp_breakeven_id,
                        StmtNumber = a.stmt_nbr,
                        SequenceNumber = a.seq_nbr,
                        Action = a.action,
                        DistfeePct = a.distfee_pct,
                        HVRoyaltyRentalPct = a.hv_royalty_rental_pct,
                        HVRoyaltySellthruPct = a.hv_royalty_sellthru_pct,
                        Prorate = a.prorate,
                        FixedRollingInd = a.fixed_rolling_ind,
                        StmtDescription = a.stmt_desc,
                        TriggerEvent = a.trigger_event
                    }).ToList();
        }
    }

    public class StmtWizardContractStmtDetailRepository : GenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_getwiz_breakevendetail_Result>, IStmtWizardContractStmtDetailRepository
    {
        public StmtWizardContractStmtDetailRepository() : base(ParProcNames.StmtWizardContractStmtDetail) { }

        protected override List<StmtWizardContractStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breakevendetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardContractStmtEntity
                    {
                        Action = Convert.ToString(a.distfee_action_cd),
                        DistfeePct = a.distfee_pct,
                        HVRoyaltySellthruPct = a.hv_royalty_sellthru_pct,
                        HVRoyaltyRentalPct = a.hv_royalty_rental_pct,
                        StmtDescription = a.stmt_desc,
                        Prorate = a.prorate_expenses_ind,
                        GrossNetInd = a.gross_net_ind,
                        BreakTypeCode = a.break_type_cd,
                        DisableFixed = a.disable_fixed
                    }).ToList();
        }
    }

    public class StmtWizardContractStmtAUDRepository : GenericSPRepository<StmtWizardContractStmtEntity, npc_sp_par_updwiz_grsdetail_Result>, IStmtWizardContractStmtAUDRepository
    {
        public StmtWizardContractStmtAUDRepository() : base(ParProcNames.StmtWizardContractStmtAUD) { }
    }
    #endregion

    #region Part Share
    public class StmtWizardPartShareRepository : GenericSPRepository<StmtWizardPartShareGridModel, npc_sp_par_getwiz_breaksharelst_Result>, IStmtWizardPartShareRepository
    {
        public StmtWizardPartShareRepository() : base(ParProcNames.StmtWizardPartShareList) { }

        protected override List<StmtWizardPartShareGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breaksharelst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardPartShareGridModel
                    {
                        ParticipantShareId = a.part_shr_id,
                        WizardId = a.wizard_id,
                        ParticipantSharePercent = a.participant_shr_pct,
                        FromGrossProceedsAmount = a.from_grs_proceeds_amt,
                        StatementDesc = a.stmt_desc,
                        FromActionCode = a.from_action_cd,
                        FromPlusAmout = a.from_plus_amt,
                        ToGrossProceedsAmount = a.to_grs_proceeds_amt,
                        StatementDesc1 = a.stmt_desc1,
                        ToActionCode = a.to_action_cd,
                        ToPlusAmount = a.to_plus_amt,
                        LineNumber = a.line_nbr,
                        LabelLine1 = a.label_line1,
                        ParticipantAmount = a.No_Column_Name1,
                        PaidEveryAmount = a.No_Column_Name2,
                        Item = a.item_cd,
                        OverAmount = a.No_Column_Name3,
                        BreakevenStmtId = a.breakeven_Stmt_id
                    }).ToList();
        }
    }

    public class StmtWizardPartShareDetailRepository : GenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_breaksharedetail_Result>, IStmtWizardPartShareDetailRepository
    {
        public StmtWizardPartShareDetailRepository() : base(ParProcNames.StmtWizardPartShareDetail) { }

        protected override List<StmtWizardPartShareEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breaksharedetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardPartShareEntity
                    {
                        ParticipantSharePercent = a.No_Column_Name2 != 0 ? null : a.No_Column_Name1,
                        FromGrossProceedsAmount = a.from_grs_proceeds_amt,
                        FromBreakevenStatementId = a.from_breakeven_stmt_id,
                        FromActionCode = a.from_action_cd,
                        FromPlusAmount = a.from_plus_amt,
                        ToGrossProceedsAmount = a.to_grs_proceeds_amt,
                        ToBreakevenStatementId = a.to_breakeven_stmt_id,
                        ToActionCode = a.to_action_cd,
                        ToPlusAmount = a.to_plus_amt,
                        LabelLine1 = a.label_line1,
                        LabelLine2 = a.label_line2,
                        LabelLine3 = a.label_line3,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ParticipantShareAmount = a.No_Column_Name2 == 0 ? null : a.No_Column_Name2,
                        PaidEveryAmount = a.paid_every_amt,
                        ItemCode = a.item_cd,
                        OverAmount = a.over_amt,
                        BreakevenStatementId = a.breakeven_Stmt_id,
                        StatementItemDesc = a.stmt_item_desc,
                    }).ToList();
        }
    }

    public class StmtWizardPartSharePresentationTempRepository : GenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_presentation_template_Result>, IStmtWizardPartSharePresentationTempRepository
    {
        public StmtWizardPartSharePresentationTempRepository() : base(ParProcNames.StmtWizardPartSharePresentationTemp) { }

        protected override List<StmtWizardPartShareEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_presentation_template_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardPartShareEntity
                    {
                        StatementId = a.stmt_id != null ? a.stmt_id : a.No_column_name1
                    }).ToList();
        }
    }

    public class StmtWizardPartShareAUDRepository : GenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_updwiz_breaksharedetail_Result>, IStmtWizardPartShareAUDRepository
    {
        public StmtWizardPartShareAUDRepository() : base(ParProcNames.StmtWizardPartShareAUD) { }
    }
    #endregion

    #region Bonus And BreakBonus
    public class StmtWizardBonusRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_breakbonuslst_Result>, IStmtWizardBonusRepository
    {
        public StmtWizardBonusRepository() : base(ParProcNames.StmtWizardBonusList, true) { }

        protected override List<StmtWizardBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breakbonuslst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardBonusEntity
                    {
                        BonusId = a.bonus_id,
                        BonusAmount = a.bonus_amt,
                        PaymentType = a.payment_type,
                        CommonCode = a.common_cd_1,
                        PreviouslyPaid = a.previously_paid,
                        CheckDate = a.check_dt,
                        CommonCode1 = a.common_cd_2,
                        GrossProceedsAmount = a.gross_proceeds_amt,
                        EventCode = a.event_cd,
                        StatementDescription = a.stmt_desc,
                        ChargeNetParticipants = a.charge_net_participants,
                        NumberOfMailDays = a.nbr_of_maildays,
                        LineNumber = a.line_nbr,
                        BonusLabel1 = a.bonus_label1
                    }).ToList();
        }
    }

    public class StmtWizardBonusDetailRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_breakbonusdetail_Result>, IStmtWizardBonusDetailRepository
    {
        public StmtWizardBonusDetailRepository() : base(ParProcNames.StmtWizardBonusDetail) { }

        protected override List<StmtWizardBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_breakbonusdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardBonusEntity
                    {
                        BonusAmount = a.bonus_amt,
                        BonusItemCode = a.bonus_item_cd,
                        GrossProceedsAmount = a.gross_proceeds_amt,
                        EventCode = a.event_cd,
                        BonusLabel1 = a.bonus_label1,
                        BonusLabel2 = a.bonus_label2,
                        BonusLabel3 = a.bonus_label3,
                        ParticipantStkRoleId = a.participant_stk_role_id,
                        BreakevenStatementId = a.brkeven_stmt_id,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        PaymentTypeInd = a.payment_type_ind,
                        AdvanceTypeCode = a.advance_type_cd,
                        ChargeNetPartInd = a.charge_net_part_ind,
                        PaidInd = a.paid_ind,
                        NumberOfMailDays = a.nbr_of_maildays,
                        CheckDate = a.check_dt
                    }).ToList();
        }
    }

    public class StmtWizardBonusAUDRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_updwiz_breakbonusdetail_Result>, IStmtWizardBonusAUDRepository
    {
        public StmtWizardBonusAUDRepository() : base(ParProcNames.StmtWizardBonusAUD)
        {
        }
    }
    #endregion

    #region Finalize
    public class StmtWizardFinalizeRepository : GenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_stmtdeletion_lst_Result>, IStmtWizardFinalizeRepository
    {
        public StmtWizardFinalizeRepository() : base(ParProcNames.StmtWizardFinalize) { }

        protected override List<StmtWizardFinalizeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_stmtdeletion_lst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardFinalizeEntity
                    {
                        CheckedIndicator = a.checked_ind,
                        Statement = a.statement,
                        NetGrossIndicator = a.net_gross_ind,
                        ParticipantName = a.participant_nm,
                        ObligationIndicator = a.oblig_ind,
                        StmtId = a.stmt_id
                    }).ToList();
        }
    }

    public class StmtWizardFinalizeGenerateRepository : GenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_generate_Result>, IStmtWizardFinalizeGenerateRepository
    {
        public StmtWizardFinalizeGenerateRepository() : base(ParProcNames.StmtWizardFinalizeGenerate)
        {
        }
    }

    public class StmtWizardFinalizeBreakevenGenerateRepository : GenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_begenerate_Result>, IStmtWizardFinalizeBreakevenGenerateRepository
    {
        public StmtWizardFinalizeBreakevenGenerateRepository() : base(ParProcNames.StmtWizardFinalizeBreakevenGenerate)
        {
        }
    }
    #endregion

    #region TV Assign Templates
    public class StmtWizardTVAssignTemplatesRepository : GenericSPRepository<StmtWizardTVAssignTemplatesEntity, npc_sp_par_getwiz_TV_detail_Result>, IStmtWizardTVAssignTemplateRepository
    {
        public StmtWizardTVAssignTemplatesRepository() : base(ParProcNames.StmtWizardTVAssignTemplates) { }

        protected override List<StmtWizardTVAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_detail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardTVAssignTemplatesEntity
                    {
                        TVOptionCode = a.tv_Option_cd,
                        TVSeriesTemplateId = a.tv_Series_template_id,
                        StmtDescription = a.stmt_desc,
                        NumberOfSummaryStmts = a.nbr_of_summary_stmts,
                        TVSummaryTemplateId = a.tv_summary_template_id,
                        NumberOfSeasonStmts = a.nbr_of_season_stmts,
                        TVSeasonTemplateId = a.tv_Season_template_id,
                        FeeTemplateId = a.fee_template_id,
                        WizardId = a.wizard_id
                    }).ToList();
        }
    }

    public class StmtWizardTVAssignTemplatesCloneRepository : GenericSPRepository<StmtWizardAssignTemplatesEntity, npc_sp_par_updwiz_TV_clone_finalized_Result>, IStmtWizardTVAssignTemplateCloneRepository
    {
        public StmtWizardTVAssignTemplatesCloneRepository() : base(ParProcNames.StmtWizardTVAssignTemplatesClone) { }

        protected override List<StmtWizardAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updwiz_TV_clone_finalized_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardAssignTemplatesEntity
                    {
                        WizardId = a.No_Column_Name1
                    }).ToList();
        }
    }

    public class StmtWizardTVAssignTemplatesAUDRepository : GenericSPRepository<StmtWizardTVAssignTemplatesEntity, npc_sp_par_updwiz_TV_detail_Result>, IStmtWizardTVAssignTemplateAUDRepository
    {
        public StmtWizardTVAssignTemplatesAUDRepository() : base(ParProcNames.StmtWizardTVAssignTemplatesAUD) { }

        protected override List<StmtWizardTVAssignTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updwiz_TV_detail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].wizard_id : null;
            return new List<StmtWizardTVAssignTemplatesEntity>();
        }
    }
    #endregion

    #region TV Define Statement
    public class StmtWizardTVDefineStmtRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_TV_stmt_terms_Result>, IStmtWizardTVDefineStmtRepository
    {
        public StmtWizardTVDefineStmtRepository() : base(ParProcNames.StmtWizardTVDefineStmt) { }

        protected override List<StmtWizardGrossStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmt_terms_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardGrossStmtTermsEntity
                    {
                        WizardTVTermsId = a.wizard_tv_terms_id,
                        StatementId = a.stmt_id,
                        VersionId = a.version_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt == null ? 0 : a.minmax_flat_amt,
                        MinmaxPct = a.minmax_pct,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.No_Column_Name1 == null ? 0 : a.No_Column_Name1
                    }).ToList();
        }
    }

    public class StmtWizardTVDefineStmtDetailRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_getwiz_TV_stmt_terms_detail_Result>, IStmtWizardTVDefineStmtDetailRepository
    {
        public StmtWizardTVDefineStmtDetailRepository() : base(ParProcNames.StmtWizardTVDefineStmtDetail) { }

        protected override List<StmtWizardGrossStmtTermsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmt_terms_detail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardGrossStmtTermsEntity
                    {
                        StatementId = a.stmt_id,
                        StatementItemDesc = a.stmt_item_desc,
                        ItemExcludeIndicator = a.item_exclude_ind,
                        MinmaxFlatAmmount = a.minmax_flat_amt,
                        MinmaxItemCode = a.minmax_item_cd,
                        MinmaxRate = a.No_column_name1,
                        MinmaxPct = a.minmax_pct,
                        StmtDescription = a.stmt_desc
                    }).ToList();
        }
    }

    public class StmtWizardTVDefineStmtAUDRepository : GenericSPRepository<StmtWizardGrossStmtTermsEntity, npc_sp_par_updwiz_TV_stmt_terms_detail_Result>, IStmtWizardTVDefineStmtAUDRepository
    {
        public StmtWizardTVDefineStmtAUDRepository() : base(ParProcNames.StmtWizardTVDefineStmtAUD) { }
    }
    #endregion

    #region TV Royalty Rate Override 
    public class StmtWizardTVRoyaltyRateOverrideRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideGridModel, npc_sp_par_getwiz_TV_hvr_override_Result>, IStmtWizardTVRoyaltyRateOverrideRepository
    {
        public StmtWizardTVRoyaltyRateOverrideRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverride) { }

        protected override List<StmtWizardRoyaltyRateOverrideGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_hvr_override_Result> spResult)
        {
            List<StmtWizardRoyaltyRateOverrideGridModel> StmtWizardRoyaltyRateList = new List<StmtWizardRoyaltyRateOverrideGridModel>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new StmtWizardRoyaltyRateOverrideGridModel
                                         {
                                             HomeVideoCategory = a.hv_category,
                                             DefaultIndicatior = Convert.ToBoolean(a.def_ind),
                                             ItemCode = a.item_cd,
                                             StatementItemDesc = a.stmt_item_desc,
                                             ItemCategory = a.item_category,
                                             HomeVideoCategoryCode = a.hv_category_cd
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardTVRoyaltyRateOverrideDetailRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_TV_assignitm_hvcateg_Result>, IStmtWizardTVRoyaltyRateOverrideDetailRepository
    {
        public StmtWizardTVRoyaltyRateOverrideDetailRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverrideDetail) { }

        protected override List<StmtWizardRoyaltyRateOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_assignitm_hvcateg_Result> spResult)
        {
            List<StmtWizardRoyaltyRateOverrideEntity> StmtWizardRoyaltyRateList = new List<StmtWizardRoyaltyRateOverrideEntity>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new StmtWizardRoyaltyRateOverrideEntity
                                         {
                                             HomeVideoCategoryCode = a.hv_category_cd,
                                             ContractItemCode = a.contract_item_cd,
                                             GlItemCode = a.gl_item_cd
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardTVRoyaltyRateOverrideAUDRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_updwiz_TV_assignitm_hvcateg_Result>, IStmtWizardTVRoyaltyRateOverrideAUDRepository
    {
        public StmtWizardTVRoyaltyRateOverrideAUDRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverrideAUD) { }
    }

    public class StmtWizardTVRoyaltyRateOverrideWizardRepository : GenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_getwiz_TV_royalty_override_Result>, IStmtWizardTVRoyaltyRateOverrideWizardRepository
    {
        public StmtWizardTVRoyaltyRateOverrideWizardRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverrideWizard)
        {
        }

        protected override List<RoyaltyRateWizardEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_royalty_override_Result> spResult)
        {
            List<RoyaltyRateWizardEntity> StmtWizardRoyaltyRateList = new List<RoyaltyRateWizardEntity>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new RoyaltyRateWizardEntity
                                         {
                                             HomeVideoFormatCode = a.hv_format_cd,
                                             DeductReservesInd = a.deduct_reserves_ind,
                                             SellThru = a.sell_thru,
                                             Rental = a.rental,
                                             FirstTimeLoad = a.first_time_load
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }

    public class StmtWizardTVRoyaltyRateOverrideWizardAUDRepository : GenericSPRepository<RoyaltyRateWizardEntity, npc_sp_par_updwiz_TV_royalty_override_Result>, IStmtWizardTVRoyaltyRateOverrideWizardAUDRepository
    {
        public StmtWizardTVRoyaltyRateOverrideWizardAUDRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverrideWizardAUD) { }
    }

    public class StmtWizardTVRoyaltyRateOverrideStmtIdRepository : GenericSPRepository<StmtWizardRoyaltyRateOverrideEntity, npc_sp_par_getwiz_TV_template_stmtid_Result>, IStmtWizardTVRoyaltyRateOverrideStmtIdRepository
    {
        public StmtWizardTVRoyaltyRateOverrideStmtIdRepository() : base(ParProcNames.StmtWizardTVRoyaltyRateOverrideStmtId)
        {
        }

        protected override List<StmtWizardRoyaltyRateOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_template_stmtid_Result> spResult)
        {
            List<StmtWizardRoyaltyRateOverrideEntity> StmtWizardRoyaltyRateList = new List<StmtWizardRoyaltyRateOverrideEntity>();
            StmtWizardRoyaltyRateList = (from a in spResult
                                         select new StmtWizardRoyaltyRateOverrideEntity
                                         {
                                             TemplateStmtId = a.template_stmt_id
                                         }).ToList();
            return StmtWizardRoyaltyRateList;
        }
    }
    #endregion

    #region TV Part Share
    public class StmtWizardTVPartShareRepository : GenericSPRepository<StmtWizardPartShareGridModel, npc_sp_par_getwiz_tv_breaksharelst_Result>, IStmtWizardTVPartShareRepository
    {
        public StmtWizardTVPartShareRepository() : base(ParProcNames.StmtWizardTVPartShareList) { }

        protected override List<StmtWizardPartShareGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_tv_breaksharelst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardPartShareGridModel
                    {
                        ParticipantShareId = a.part_shr_id,
                        WizardId = a.wizard_id,
                        ParticipantSharePercent = a.participant_shr_pct,
                        FromGrossProceedsAmount = a.from_grs_proceeds_amt,
                        StatementDesc = a.stmt_desc,
                        FromActionCode = a.from_action_cd,
                        FromPlusAmout = a.from_plus_amt,
                        ToGrossProceedsAmount = a.to_grs_proceeds_amt,
                        StatementDesc1 = a.stmt_desc1,
                        ToActionCode = a.to_action_cd,
                        ToPlusAmount = a.to_plus_amt,
                        LineNumber = a.line_nbr,
                        LabelLine1 = a.label_line1,
                        ParticipantAmount = a.No_Column_Name1,
                        PaidEveryAmount = a.No_Column_Name2,
                        Item = a.item_cd,
                        OverAmount = a.No_Column_Name3,
                        BreakevenStmtId = a.breakeven_Stmt_id
                    }).ToList();
        }
    }

    public class StmtWizardTVPartShareDetailRepository : GenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_getwiz_TV_breaksharedetail_Result>, IStmtWizardTVPartShareDetailRepository
    {
        public StmtWizardTVPartShareDetailRepository() : base(ParProcNames.StmtWizardTVPartShareDetail) { }

        protected override List<StmtWizardPartShareEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_breaksharedetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardPartShareEntity
                    {
                        ParticipantSharePercent = a.No_Column_Name2 != 0 ? null : a.No_Column_Name1,
                        FromGrossProceedsAmount = a.from_grs_proceeds_amt,
                        FromBreakevenStatementId = a.from_breakeven_stmt_id,
                        FromActionCode = a.from_action_cd,
                        FromPlusAmount = a.from_plus_amt,
                        ToGrossProceedsAmount = a.to_grs_proceeds_amt,
                        ToBreakevenStatementId = a.to_breakeven_stmt_id,
                        ToActionCode = a.to_action_cd,
                        ToPlusAmount = a.to_plus_amt,
                        LabelLine1 = a.label_line1,
                        LabelLine2 = a.label_line2,
                        LabelLine3 = a.label_line3,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ParticipantShareAmount = a.No_Column_Name2 == 0 ? null : a.No_Column_Name2,
                        PaidEveryAmount = a.paid_every_amt,
                        ItemCode = a.item_cd,
                        OverAmount = a.over_amt,
                        BreakevenStatementId = a.breakeven_Stmt_id,
                        StatementItemDesc = a.stmt_item_desc,
                        WizardTVStmtId = a.wizard_tv_stmt_id
                    }).ToList();
        }
    }

    public class StmtWizardTVPartShareAUDRepository : GenericSPRepository<StmtWizardPartShareEntity, npc_sp_par_updwiz_tv_breaksharedetail_Result>, IStmtWizardTVPartShareAUDRepository
    {
        public StmtWizardTVPartShareAUDRepository() : base(ParProcNames.StmtWizardTVPartShareAUD) { }
    }
    #endregion

    #region TV Bonus
    public class StmtWizardTVBonusRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_tv_breakbonuslst_Result>, IStmtWizardTVBonusRepository
    {
        public StmtWizardTVBonusRepository() : base(ParProcNames.StmtWizardTVBonusList, true) { }

        protected override List<StmtWizardBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_tv_breakbonuslst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardBonusEntity
                    {
                        BonusId = a.bonus_id,
                        BonusAmount = a.bonus_amt,
                        PaymentType = a.payment_type,
                        CommonCode = a.common_cd_1,
                        PreviouslyPaid = a.previously_paid,
                        CheckDate = a.check_dt,
                        CommonCode1 = a.common_cd_2,
                        GrossProceedsAmount = a.gross_proceeds_amt,
                        EventCode = a.event_cd,
                        StatementDescription = a.stmt_desc,
                        ChargeNetParticipants = a.charge_net_participants,
                        NumberOfMailDays = a.nbr_of_maildays,
                        LineNumber = a.line_nbr,
                        BonusLabel1 = a.bonus_label1,
                        DateIndicator = a.No_Column_Name1,
                        BonusDateOprerator = a.bonus_date_opr,
                        CommonCode2 = a.common_cd_3,
                        BonusDateConstant = a.Bonus_date_constant,
                        PlusNbrOfYears = a.Plus_nbr_of_years,
                        PlusNbrOfMonths = a.Plus_nbr_of_months,
                        PlusNbrOfDays = a.Plus_nbr_of_days,
                        EveryNbrOfYears = a.Every_nbr_of_years,
                        EveryNbrOfMonths = a.Every_nbr_of_months,
                        EveryNbrOfDays = a.Every_nbr_of_days
                    }).ToList();
        }
    }

    public class StmtWizardTVBonusDetailRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_getwiz_TV_breakbonusdetail_Result>, IStmtWizardTVBonusDetailRepository
    {
        public StmtWizardTVBonusDetailRepository() : base(ParProcNames.StmtWizardTVBonusDetail) { }

        protected override List<StmtWizardBonusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_breakbonusdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardBonusEntity
                    {
                        BonusAmount = a.bonus_amt,
                        BonusItemCode = a.bonus_item_cd,
                        GrossProceedsAmount = a.gross_proceeds_amt,
                        EventCode = a.event_cd,
                        BonusLabel1 = a.bonus_label1,
                        BonusLabel2 = a.bonus_label2,
                        BonusLabel3 = a.bonus_label3,
                        ParticipantStkRoleId = a.participant_stk_role_id,
                        BreakevenStatementId = a.brkeven_stmt_id,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        PaymentTypeInd = a.payment_type_ind,
                        AdvanceTypeCode = a.advance_type_cd,
                        ChargeNetPartInd = a.charge_net_part_ind,
                        PaidInd = a.paid_ind,
                        NumberOfMailDays = a.nbr_of_maildays,
                        CheckDate = a.check_dt,
                        WizardTVStmtId = a.wizard_tv_stmt_id,
                        DateIndicator = a.No_Column_Name1,
                        BonusDateItemCode = a.bonus_date_item_cd,
                        BonusDateConstant = a.bonus_date_constant,
                        PlusNbrOfYears = a.plus_nbr_of_years,
                        PlusNbrOfMonths = a.plus_nbr_of_months,
                        PlusNbrOfDays = a.plus_nbr_of_days,
                        EveryNbrOfYears = a.every_nbr_of_years,
                        EveryNbrOfMonths = a.every_nbr_of_months,
                        EveryNbrOfDays = a.every_nbr_of_days,
                        BonusDateOprerator = a.Bonus_date_Opr,
                        MaxBonusAmt = a.max_bonus_amt
                    }).ToList();
        }
    }

    public class StmtWizardTVBonusAUDRepository : GenericSPRepository<StmtWizardBonusEntity, npc_sp_par_updwiz_TV_breakbonusdetail_Result>, IStmtWizardTVBonusAUDRepository
    {
        public StmtWizardTVBonusAUDRepository() : base(ParProcNames.StmtWizardTVBonusAUD)
        {
        }
    }
    #endregion

    #region TV Finalize
    public class StmtWizardTVFinalizeRepository : GenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_TV_stmtdeletion_lst_Result>, IStmtWizardTVFinalizeRepository
    {
        public StmtWizardTVFinalizeRepository() : base(ParProcNames.StmtWizardTVFinalize) { }

        protected override List<StmtWizardFinalizeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmtdeletion_lst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardFinalizeEntity
                    {
                        CheckedIndicator = a.checked_ind,
                        Statement = a.statement,
                        NetGrossIndicator = a.net_gross_ind,
                        ParticipantName = a.participant_nm,
                        ObligationIndicator = a.oblig_ind,
                        StmtId = a.stmt_id
                    }).ToList();
        }
    }

    public class StmtWizardTVFinalizeGenerateRepository : GenericSPRepository<StmtWizardFinalizeEntity, npc_sp_par_getwiz_tv_generate_Result>, IStmtWizardTVFinalizeGenerateRepository
    {
        public StmtWizardTVFinalizeGenerateRepository() : base(ParProcNames.StmtWizardTVFinalizeGenerate)
        {
        }
    }
    #endregion

    public class StmtWizardTVStmtsRepository : GenericSPRepository<StmtWizardTVStmtEntity, npc_sp_par_getwiz_TV_stmts_Result>, IStmtWizardTVStmtsRepository
    {
        public StmtWizardTVStmtsRepository() : base(ParProcNames.StmtWizardTVStmt) { }

        protected override List<StmtWizardTVStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmts_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardTVStmtEntity
                    {
                        WizardTVStmtId = a.wizard_tv_stmt_id,
                        StmtId = a.stmt_id,
                        StmtTypeCode = a.stmt_type_cd,
                        LikeStmtId = a.like_stmt_id,
                        SameAsStmtId = a.same_as_stmt_id,
                        RollUpStmtId = a.roll_up_stmt_id,
                        PrevRollUpStmtId = a.prev_rollup_stmt_id,
                        HVRoyaltySellthruPct = a.hv_royalty_sellthru_pct,
                        HVRoyaltyRentalPct = a.hv_royalty_rental_pct,
                        ActualStmtId = a.actual_stmt_id,
                        WizardStmtProductsId = a.wizard_stmt_products_id,
                        ProductId = a.product_id,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        MajorSort = a.major_sort,
                        ObligationNbr = a.obligation_nbr,
                        StmtDescription = a.stmt_desc,
                        SameAs = a.same_as,
                        RollUp = a.roll_up,
                        ProductTitle = a.product_title
                    }).ToList();
        }
    }

    #region TV Assign Product
    public class StmtWizardTVProductAssignListRepository : GenericSPRepository<StmtWizardTVProductAssignEntity, npc_sp_par_getwiz_TV_stmt_prodlst_Result>, IStmtWizardTVProductAssignListRepository
    {
        public StmtWizardTVProductAssignListRepository() : base(ParProcNames.ProductAssignList)
        {
        }
        protected override List<StmtWizardTVProductAssignEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmt_prodlst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardTVProductAssignEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                    }).ToList();
        }
    }

    public class StmtWizardTVProductAssignRemoveRepository : GenericSPRepository<StmtWizardTVProductAssignEntity, npc_sp_par_updwiz_TV_stmt_prodlst_Result>, IStmtWizardTVProductAssignRemoveRepository
    {
        public StmtWizardTVProductAssignRemoveRepository() : base(ParProcNames.ProductAssignRemove)
        {
        }
    }
    #endregion


    #region TV Wizard Contract Statement Repository
    public class StmtWizardContractStmtTVRepository : GenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_getwiz_TV_stmts_lst_Result>, IStmtWizardContractStmtTVRepository
    {
        public StmtWizardContractStmtTVRepository() : base(ParProcNames.StmtWizardContractStmtTVList) { }

        protected override List<StmtWizardContractStmtEntityTV> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmts_lst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardContractStmtEntityTV
                    {
                        WizardTvStmtId = a.wizard_tv_stmt_id,
                        StmtId = a.stmt_id,
                        StmtTypeCode = a.stmt_type_cd,
                        LikeStmtId = a.like_stmt_id,
                        SameAsStmtId = a.same_as_stmt_id,
                        RollUpStmtId = a.roll_up_stmt_id,
                        PrevRollUpStmtId = a.prev_roll_up_stmt_id,
                        HvRoyaltySellthruPct = a.hv_royalty_sellthru_pct,
                        HvRoyaltyRentalPct = a.hv_royalty_rental_pct,
                        ActualStmtId = a.actual_stmt_id,
                        WizardStmtProductsId = a.wizard_stmt_products_id,
                        ProductId = a.product_id,
                        EffDate = a.eff_dt,
                        ExpDate = a.exp_dt,
                        MajorSort = a.major_sort,
                        ObligationNbr = a.obligation_nbr,
                        StmtDesc = a.stmt_desc,
                        SameAs = a.same_as,
                        RollUp = a.roll_up,
                        ProductTitle = a.product_title,
                        AllocPct = a.alloc_pct,
                        StmtPct = a.stmt_pct,
                        ActualPct = a.actual_pct,
                        LikeStmt = a.like_stmt,
                        FeeTemplate = a.fee_template,
                        WizardInterestItemId = a.wizard_interest_item_id
                    }).ToList();
        }
    }

    public class StmtWizardContractStmtTVDetailRepository : GenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_getwiz_TV_stmt_detail_Result>, IStmtWizardContractStmtTVDetailRepository
    {
        public StmtWizardContractStmtTVDetailRepository() : base(ParProcNames.StmtWizardContractStmtTVDetail) { }

        protected override List<StmtWizardContractStmtEntityTV> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmt_detail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardContractStmtEntityTV
                    {
                        StmtDesc = a.stmt_desc,
                        RollUpStmtId = a.roll_up_stmt_id,
                        SameAsStmtId = a.same_as_stmt_id,
                        LikeStmtId = a.like_stmt_id,
                        StmtId = a.stmt_id,
                        FeeTemplateId = a.fee_template_id
                    }).ToList();
        }
    }
    public class StmtWizardContractStmtTVAUDRepository : GenericSPRepository<StmtWizardContractStmtEntityTV, npc_sp_par_updwiz_TV_stmt_detail_Result>, IStmtWizardContractStmtTVAUDRepository
    {
        public StmtWizardContractStmtTVAUDRepository() : base(ParProcNames.StmtWizardContractStmtTVAUD) { }
    }

    #endregion

    #region TV Update Percent
    public class StmtWizardTVUpdatePercentRepository : GenericSPRepository<StmtWizardTVUpdatePercentEntity, npc_sp_par_getwiz_TV_stmtprodpct_Result>, IStmtWizardTVUpdatePercentRepository
    {
        public StmtWizardTVUpdatePercentRepository() : base(ParProcNames.StmtWizardTVUpdatePercentList) { }

        protected override List<StmtWizardTVUpdatePercentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmtprodpct_Result> spResult)
        {
            List<StmtWizardTVUpdatePercentBaseEntity> objListDataXref = new List<StmtWizardTVUpdatePercentBaseEntity>();
            List<StmtWizardTVUpdatePercentEntity> objListData = new List<StmtWizardTVUpdatePercentEntity>();

            objListDataXref = (from a in spResult
                               select new StmtWizardTVUpdatePercentBaseEntity
                               {
                                   WizardStmtProductsId = a.wizard_stmt_products_id,
                                   StmtTemplate = a.stmt_template,
                                   ProductId = a.product_id,
                                   ProductTitle = a.product_title,
                                   AllocPct = a.alloc_pct,
                                   StmtPct = a.stmt_pct,
                                   ActualPct = a.actual_pct,
                                   AllocPctItemCd = a.alloc_pct_item_cd
                               }).ToList();
            objListData.Add(new StmtWizardTVUpdatePercentEntity { StmtWizardTVUpdatePercentEntityList = objListDataXref });
            return objListData;
        }
    }

    public class StmtWizardTVUpdatePercentAUDRepository : GenericSPRepository<StmtWizardTVUpdatePercentEntity, npc_sp_par_updwiz_TV_stmtprodpct_Result>, IStmtWizardTVUpdatePercentAUDRepository
    {
        public StmtWizardTVUpdatePercentAUDRepository() : base(ParProcNames.StmtWizardTVUpdatePercentAUD) { }
    }
    #endregion

    #region TV Update Interest
    public class StmtWizardTVUpdateInterestDetailRepository : GenericSPRepository<StmtWizardTVUpdateInterestEntity, npc_sp_par_getwiz_TV_stmt_interest_Result>, IStmtWizardTVUpdateInterestDetailRepository
    {
        public StmtWizardTVUpdateInterestDetailRepository() : base(ParProcNames.StmtWizardTVUpdateInterestDetail) { }

        protected override List<StmtWizardTVUpdateInterestEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getwiz_TV_stmt_interest_Result> spResult)
        {
            return (from a in spResult
                    select new StmtWizardTVUpdateInterestEntity
                    {
                        VersionId = a.version_id,
                        StmtId = a.stmt_id,
                        ItemCode = a.item_cd,
                        StmtItemDescription = a.stmt_item_desc,
                        ItemCategoryCode = a.item_Category_cd,
                        EffectiveDate = a.No_Column_Name1,
                        ExpirationDate = a.No_Column_Name2,
                        CompanyStkRoleId = a.company_stk_role_id,
                        ReportFormatCode = a.report_format_cd,
                        InterestFormulaMidInd = a.interest_formula_mid_ind,
                        DaysInYearInd = a.days_in_year_360_ind,
                        FinancialIndexCode = a.financial_index_cd,
                        IndexRateFreqCode = a.index_rate_freq_cd,
                        IndexRateSourceCode = a.index_rate_source_cd,
                        MarginOperator1 = a.margin_operator1,
                        MarginRate1 = a.margin_rate1,
                        MarginOperator2 = a.margin_operator2,
                        MarginRate2 = a.margin_rate2,
                        AdjRate = a.adjrate,
                        DirectCost = a.dircost,
                        DirectCostAdj = a.No_Column_Name3,
                        DirectCostAdmFee = a.dircostadmfee,
                        GrossPart = a.grspart,
                        IncludeGrossPartInd = a.include_grosspart_ind,
                        GrossPartAdmFee = a.grspartadmfee,
                        ProducerShare = a.producershr,
                        ProducerShareAdj = a.producershradj,
                        TermDealCostsNoInt = a.No_Column_Name4,
                        OverBudgetCostNoInt = a.overbudcostnoint,
                        CorporateName = a.corporate_nm,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        CommonCode = a.common_cd,
                        ExcludeInd = a.exclude_ind,
                        TotalOnlyInd = a.total_only_ind,
                        DirectCostAdmRate = a.dircostadm_rate,
                        GrossPartAdmRate = a.grosspartadm_rate,
                        TermDealCosts = a.termdealcosts,
                        TermDealAdmFee = a.termdealadmfee,
                        TermDealAdmRate = a.termdealadm_rate,
                        IncludeDirectCostInd = a.include_dircost_ind,
                        IncludeDirectCostFeeInd = a.include_dircostfee_ind,
                        IncludeGrossPartFeeInd = a.include_grosspartfee_ind,
                        IncludeTermDealInd = a.include_termdeal_ind,
                        IncludeTermDealFeeInd = a.include_termdealfee_ind,
                        MinimumRate = a.minimum_rate,
                        MaximumRate = a.maximum_rate,
                        FlatRate = a.flat_rate,
                        RecoupInd = a.No_Column_Name5,
                        RecoupedDate = a.No_Column_Name6,
                        MaxRate1 = a.max_Rate1,
                        MaxRate2 = a.max_Rate2,
                        MaxOperator1 = a.max_operator1,
                        MaxOperator2 = a.max_operator2,
                        TVInd = a.No_Column_Name7
                    }).ToList();
        }
    }

    public class StmtWizardTVUpdateInterestAUDRepository : GenericSPRepository<StmtWizardTVUpdateInterestEntity, npc_sp_par_updwiz_TV_stmt_interest_item_Result>, IStmtWizardTVUpdateInterestAUDRepository
    {
        public StmtWizardTVUpdateInterestAUDRepository() : base(ParProcNames.StmtWizardTVUpdateInterestAUD)
        {
        }
    }
    #endregion
}