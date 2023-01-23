using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class SetupTalentListRepository : GenericSPRepository<SetupTalentGridModel, npc_sp_res_getset_taltallst_Result>, ISetupTalentListRepository
    {
        public SetupTalentListRepository() : base(ResProcNames.SetupTalentList)
        {
        }

        protected override List<SetupTalentGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taltallst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentGridModel
                    {
                        TalentMadeForMarketId = a.talent_mfm_id,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        TalentStakeholderRoleId = a.talent_stk_role_id,
                        TalentName = a.talen_nm,
                        TaxId = a.tax_id,
                        GuildName = a.guild_name
                    }).ToList();
        }
    }

    public class SetupTalentDetailRepository : GenericSPRepository<SetupTalentDetailEntity, npc_sp_res_getset_taldetail_net_Result>, ISetupTalentDetailRepository
    {
        public SetupTalentDetailRepository() : base(ResProcNames.SetupTalentDetail)
        {
        }

        protected override List<SetupTalentDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetail_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentDetailEntity
                    {
                        ContractVersionId = a.contract_version_id,
                        TalentMadeForMarketId = a.talent_mfm_id,
                        ContractDate = a.contract_dt,
                        OverrideContractVersionId = a.override_contract_version_id,
                        MultiplePayeesIndicator = a.multiple_payees_ind,
                        PayeeName = a.payee_nm,
                        AutoCalculateIndicator = a.auto_calc_ind,
                        TalentRoleId = a.talent_role_id,
                        DaysWorked = a.days_worked,
                        InitCompAmount = a.init_comp_amt,
                        PtBaseAmount = a.pt_base_amt,
                        ApplicationMinAmount = a.appl_min_amt,
                        AdditionalFeesAmount = a.additional_fees_amt,
                        TheatricalMinAmount = a.theatrical_min_amt,
                        ProRataPercentage = a.pro_rata_pct,
                        PayTaxCode = a.pay_tax_cd,
                        CityCode = a.city_cd,
                        PayPensionIndicator = !a.pay_pension_ind,
                        Units = a.units_123,
                        PickupTimeSalaryUnits = a.pickup_ts_units,
                        BaseUnits = a.base_units,
                        SuppPenCeilingAmount = a.supp_pen_ceiling_amt,
                        OtherPenCeilingAmount = a.other_pen_ceiling_amt,
                        ParticipantIndicator = a.participant_ind,
                        RecoupAmount = a.recoup_amt,
                        RecoupedAmount = a.recouped_amt,
                        SystemApplicationMinAmount = a.system_appl_min_amt,
                        SystemTheatricalMinAmount = a.system_theatrical_min_amt,
                        SystemUnits = a.system_units_123,
                        SystemPickupTimeSalaryUnits = a.system_pickup_ts_units,
                        SystemBaseUnits = a.system_base_units,
                        TalentJobCategory = a.talent_job_category,
                        TaxingLocation = a.No_column_name1,
                        OverrideContractDescription = a.override_contract_desc,
                        TalentStakeholderRoleId = a.talent_stk_role_id,
                        ContractDescription = a.contract_desc,
                        GuildPercentage = a.guild_pct,
                        SetupCompleteDate = a.setup_complete_dt,
                        TalentSSN = a.talent_ssn,
                        TalentName = a.talent_name,
                        PayeeLegacyId = a.payee_legacy_id,
                        JobCategoryCode = a.job_category_cd,
                        TalentRoleDescription = a.talent_role_desc,
                        NumberOfLikeTalentRoles = a.nbr_of_like_talent_roles,
                        PickupBaseAmount = a.pickup_base_amt,
                        BaseAmount = a.No_column_name2,
                        SystemSuppPenCeilingAmount = a.system_supp_pen_ceiling_amt,
                        SystemOtherPenCeilingAmount = a.system_other_pen_ceiling_amt,
                        DateOfDeath = a.date_of_death,
                        SystemPtBaseAmount = a.system_pt_base_amt,
                        StarIndicator = a.star_ind,
                        PensionBfAmount = a.pension_bf_amt,
                        MinorWithHolding = a.minor_withholding,
                        StreamingMin = a.streaming_min,
                        WgaTeamFlag = a.wga_team_flag,
                        TimeUnits = a.time_units,
                        SalaryUnits = a.salary_units,
                        R2mOverride = a.r2m_Override,
                        PaymentOverride = a.pymt_Override,
                        HBSVODMinAmount = a.hbsvod_min_amt,
                        SystemHBSVODMinAmount = a.system_hbsvod_min_amt,
                        FFREMinAmount = a.ffre_min_amt,
                        SystemFFREMinAmount = a.system_ffre_min_amt,
                        TalentAdvance = a.talent_advance
                    }).ToList();
        }
    }

    public class SetupTalentCompleteDateRepository : GenericSPRepository<SetupTalentEntity, npc_sp_res_getset_prodguildstatus_Result>, ISetupTalentCompleteDateRepository
    {
        public SetupTalentCompleteDateRepository() : base(ResProcNames.SetupTalentCompleteDate)
        {
        }

        protected override List<SetupTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodguildstatus_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentEntity
                    {
                        SetupCompleteDate = a.setup_complete_dt,
                    }).ToList();
        }
    }

    public class SetupTalentDetailFieldDisplayRepository : GenericSPRepository<SetupTalentDetailFieldDisplayEntity, npc_sp_res_getset_taldetailfielddisplay_net_Result>, ISetupTalentDetailFieldDisplayRepository
    {
        public SetupTalentDetailFieldDisplayRepository() : base(ResProcNames.SetupTalentDetailFieldDisplay)
        {
        }

        protected override List<SetupTalentDetailFieldDisplayEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailfielddisplay_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentDetailFieldDisplayEntity
                    {
                        TalentRoleId = a.talent_role_id,
                        DaysWorked = a.days_worked,
                        InitCompAmount = a.init_comp_amt,
                        PtBaseAmount = a.pt_base_amt,
                        ApplicationMinAmount = a.appl_min_amt,
                        AdditionalFeesAmount = a.additional_fees_amt,
                        TheatricalMinAmount = a.theatrical_min_amt,
                        ProRataPercentage = a.pro_rata_pct,
                        PayTaxCode = a.pay_tax_cd,
                        CityCode = a.city_cd,
                        PayPensionIndicator = a.pay_pension_ind,
                        Units = a.units_123,
                        PickupTimeSalaryUnits = a.pickup_ts_units,
                        BaseUnits = a.base_units,
                        PenCeilingCaption = a.pen_ceiling_caption,
                        SuppPenCeilingAmount = a.supp_pen_ceiling_amt,
                        OtherPenCeilingAmount = a.other_pen_ceiling_amt,
                        ParticipantIndicator = a.participant_ind,
                        RecoupAmount = a.recoup_amt,
                        RecoupedAmount = a.recouped_amt,
                        JobCategoryCode = a.job_category_cd,
                        NumberOfLikeTalentRoles = a.nbr_of_like_talent_roles,
                        PickupBaseAmount = a.pickup_base_amt,
                        BaseAmount = a.base_amt,
                        StarIndicator = a.star_ind,
                        PensionBfAmount = a.pension_bf_amt,
                        MinorWithHold = a.minor_withhold,
                        StreamingMin = a.streaming_min,
                        WgaTeamFlag = a.WGA_team_flag,
                        HBSVODMinAmount = a.hbsvod_min_amt,
                        FFREMinAmount = a.ffre_min_amt
                    }).ToList();
        }
    }

    public class SetupTalentR2MListRepository : GenericSPRepository<SetupTalentR2MEntity, npc_sp_res_getset_talr2mlst_Result>, ISetupTalentR2MListRepository
    {
        public SetupTalentR2MListRepository() : base(ResProcNames.SetupTalentR2MList)
        {
        }

        protected override List<SetupTalentR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talr2mlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentR2MEntity
                    {
                        R2MGroupCode = a.r2m_group_cd,
                        R2mGroupDescription = a.r2m_group_desc,
                        OverridePercentage = a.override_pct,
                        PayIndicator = a.pay_ind != null ? a.pay_ind : a.No_column_name1,
                        MarketIncludeIndicator = a.mkt_include_ind != null ? a.mkt_include_ind : a.No_column_name2
                    }).ToList();
        }
    }

    public class SetupTalentPymtOverrideListRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverrideslst_Result>, ISetupTalentPymtOverrideListRepository
    {
        public SetupTalentPymtOverrideListRepository() : base(ResProcNames.SetupTalentPymtOverridesList)
        {
        }

        protected override List<SetupTalentPymtOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talpymtoverrideslst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPymtOverrideEntity
                    {
                        R2MGroupCode = a.r2m_group_cd,
                        R2MGroupDescription = a.r2m_group_desc,
                        RuleTypeDescription = a.rule_type_desc,
                        PymtOverrideDescription = a.pymt_override_desc,
                        OverridePymtAmount = a.override_pymt_amt,
                        OverridePymtPercentage = a.override_pymt_pct,
                        AdditionalPymtAmount = a.additional_pymt_amt,
                        ShortName = a.short_nm,
                        LevelNumber = a.level_nbr,
                        RunFrom = a.run_from,
                        RuleTypeCode = a.rule_type_cd
                    }).ToList();
        }
    }

    public class SetupTalentDetailAutoCalcRepository : GenericSPRepository<SetupTalentDetailEntity, npc_sp_res_getset_taldetailautocalc_net_Result>, ISetupTalentDetailAutoCalcRepository
    {
        public SetupTalentDetailAutoCalcRepository() : base(ResProcNames.SetupTalentDetailAutoCalc)
        {
        }

        protected override List<SetupTalentDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailautocalc_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentDetailEntity
                    {
                        PtBaseAmount = a.pt_base_amt,
                        ApplicationMinAmount = a.appl_min_amt,
                        TheatricalMinAmount = a.theatrical_min_amt,
                        Units = a.units_123,
                        PickupTimeSalaryUnits = a.pickup_ts_units,
                        BaseUnits = a.base_units,
                        SuppPenCeilingAmount = a.supp_pen_ceiling_amt,
                        OtherPenCeilingAmount = a.other_pen_ceiling_amt,
                        StreamingMin = a.streaming_min,
                        HBSVODMinAmount = a.hbsvod_min_amt,
                        FFREMinAmount = a.ffre_min_amt,
                    }).ToList();
        }
    }

    public class SetupTalentDetailGuildRepository : GenericSPRepository<SetupTalentGridModel, npc_sp_res_getset_taldetailguild_Result>, ISetupTalentDetailGuildRepository
    {
        public SetupTalentDetailGuildRepository() : base(ResProcNames.SetupTalentDetailGuild)
        {
        }

        protected override List<SetupTalentGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailguild_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentGridModel
                    {
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_name
                    }).ToList();
        }
    }

    public class SetupTalentDetailPayeeListRepository : GenericSPRepository<SetupTalentAdditionalDetailEntity, npc_sp_res_getset_taldetailpayeelst_net_Result>, ISetupTalentDetailPayeeListRepository
    {
        public SetupTalentDetailPayeeListRepository() : base(ResProcNames.SetupTalentDetailPayeeList)
        {
        }

        protected override List<SetupTalentAdditionalDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailpayeelst_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdditionalDetailEntity
                    {
                        Type = a.type,
                        LegacyId = a.legacy_id,
                        StakeholderRoleId = a.stk_role_id,
                        SSNTaxId = a.ssn_taxid,
                        PayeeTypeDescription = a.payee_type_desc,
                        Name = a.name,
                        MajorSort = a.major_sort,
                        CompleteString = a.complete_string,
                    }).ToList();
        }
    }

    public class SetupTalentDetailOverrideStatusRepository : GenericSPRepository<SetupTalentAdditionalDetailEntity, npc_sp_res_getset_taldetailoverridestatus_Result>, ISetupTalentDetailOverrideStatusRepository
    {
        public SetupTalentDetailOverrideStatusRepository() : base(ResProcNames.SetupTalentDetailOverrideStatus)
        {
        }

        protected override List<SetupTalentAdditionalDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailoverridestatus_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdditionalDetailEntity
                    {
                        OverrideContractVersionRequiredIndicator = a.override_contract_version_reqd_ind
                    }).ToList();
        }
    }

    public class SetupTalentPayeeListRepository : GenericSPRepository<SetupTalentPayeeListEntity, npc_sp_res_getset_taldetailpayeedtllst_Result>, ISetupTalentPayeeListRepository
    {
        public SetupTalentPayeeListRepository() : base(ResProcNames.SetupTalentPayeeList)
        {
        }

        protected override List<SetupTalentPayeeListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailpayeedtllst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPayeeListEntity
                    {
                        TotalPages = a.total_pages,
                        PayeeId = a.payee_id,
                        PayeeStakeholderRoleId = a.payee_stk_role_id,
                        EffectiveDate = a.No_column_name1,
                        ExpirationDate = a.No_column_name2,
                        AllocationPercentage = a.alloc_pct,
                        PymtMethodCode = a.pymt_method_cd,
                        PymtDeliveryCode = a.pymt_delivery_cd,
                        Description = a.description,
                        LegacyId = a.legacy_id,
                        HoldPymt = a.hold_payment,
                    }).ToList();
        }
    }

    public class SetupTalentPayeeListUpdateRepository : GenericSPRepository<SetupTalentPayeeListEntity, npc_sp_res_updset_taldetailpayeedtllst_Result>, ISetupTalentPayeeListUpdateRepository
    {
        public SetupTalentPayeeListUpdateRepository() : base(ResProcNames.SetupTalentPayeeListUpdate)
        {
        }
    }

    public class SetupTalentDetailAUDRepository : GenericSPRepository<SetupTalentDetailEntity, npc_sp_res_updset_taldetail_net_Result>, ISetupTalentDetailAUDRepository
    {
        public SetupTalentDetailAUDRepository() : base(ResProcNames.SetupTalentDetailAUD, 51)
        {
        }
    }

    public class SetupTalentDetailGetWGARepository : GenericSPRepository<SetupTalentEntity, npc_sp_res_get_Tal_wga_flags_Result>, ISetupTalentDetailGetWGARepository
    {
        public SetupTalentDetailGetWGARepository() : base(ResProcNames.SetupTalentDetailGetWGA)
        {
        }

        protected override List<SetupTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_Tal_wga_flags_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentEntity
                    {
                        TalentMadeForMarketId = a.talent_mfm_id,
                        JobCategoryCode = a.job_category_cd,
                        WgaTeamFlag = a.wga_team_flg,
                    }).ToList();
        }
    }

    public class SetupTalentDetailUpdateWGARepository : GenericSPRepository<SetupTalentEntity, npc_sp_res_updset_wga_tal_prorata_Result>, ISetupTalentDetailUpdateWGARepository
    {
        public SetupTalentDetailUpdateWGARepository() : base(ResProcNames.SetupTalentDetailUpdateWGA)
        {
        }

        protected override List<SetupTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updset_wga_tal_prorata_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentEntity
                    {
                        TalentMadeForMarketId = a.talent_mfm_id,
                        JobCategoryCode = a.job_category_cd,
                        WgaTeamFlag = a.wga_team_flg,
                    }).ToList();
        }
    }

    public class SetupTalentDetailSSNDetailRepository : GenericSPRepository<SetupTalentDetailSSNDetailEntity, npc_sp_res_getset_taldetailtalentssnmatch_Result>, ISetupTalentDetailSSNDetailRepository
    {
        public SetupTalentDetailSSNDetailRepository() : base(ResProcNames.SetupTalentDetailSSNDetail)
        {
        }

        protected override List<SetupTalentDetailSSNDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailtalentssnmatch_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentDetailSSNDetailEntity
                    {
                        StakeholderRoleId = a.stk_role_id,
                        StakeholderId = a.stk_id,
                        TalentName = a.talen_nm,
                    }).ToList();
        }
    }

    public class SetupTalentR2MDetailListRepository : GenericSPRepository<SetupTalentR2MEntity, npc_sp_res_getset_taldetailr2mdetaillst_Result>, ISetupTalentR2MDetailListRepository
    {
        public SetupTalentR2MDetailListRepository() : base(ResProcNames.SetupTalentR2MDetailList)
        {
        }

        protected override List<SetupTalentR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailr2mdetaillst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentR2MEntity
                    {
                        TotalPages = a.total_pages,
                        R2MGroupCode = a.r2m_group_cd,
                        TalentMadeForMarketId = a.talent_mfm_id,
                        OverridePercentage = a.override_pct,
                        PayIndicator = a.pay_ind,
                        MarketIncludeIndicator = a.mkt_include_ind,
                    }).ToList();
        }
    }

    public class SetupTalentR2MAUDRepository : GenericSPRepository<SetupTalentR2MEntity, npc_sp_res_updset_taldetailr2mdetaillst_Result>, ISetupTalentR2MAUDRepository
    {
        public SetupTalentR2MAUDRepository() : base(ResProcNames.SetupTalentR2MAUD)
        {
        }
    }

    public class SetupTalentPayeeBeneficListRepository : GenericSPRepository<SetupTalentPayeeBeneficGridModel, npc_sp_res_gettal_payeelst_net_Result>, ISetupTalentPayeeBeneficListRepository
    {
        public SetupTalentPayeeBeneficListRepository() : base(ResProcNames.SetupTalentPayeeBeneficList, true)
        {
        }

        protected override List<SetupTalentPayeeBeneficGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_payeelst_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPayeeBeneficGridModel
                    {
                        LoanOut = a.No_column_name1,
                        CommonCode = a.common_cd,
                        LegacyId1 = a.legacy_id_1,
                        Type = a.No_column_name2,
                        SSNId = a.ssnId,
                        AllocationPercentage = a.alloc_pct,
                        HoldPymt = a.hold_payment,
                        Description = a.description,
                        LegacyId2 = a.legacy_id_2,
                        PayeeId = a.payee_id,
                        PayeeStakeholderRoleId = a.payee_stk_role_id,
                        VendorId = a.vendor_id,
                        EmployeeId = a.empl_id,
                        EmployeeClass = a.empl_class,
                        EmployeeRecord = a.empl_rcd,

                    }).ToList();
        }
    }

    public class SetupTalentPayeeBeneficDetailRepository : GenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_gettal_payeedetail_Result>, ISetupTalentPayeeBeneficDetailRepository
    {
        public SetupTalentPayeeBeneficDetailRepository() : base(ResProcNames.SetupTalentPayeeBeneficDetail)
        {
        }

        protected override List<SetupTalentPayeeBeneficEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_payeedetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPayeeBeneficEntity
                    {
                        PayeeId = a.payee_id,
                        PayeeEffectiveDate = a.payee_eff_dt,
                        PayeeExpirationDate = a.payee_exp_dt,
                        PymtMethodCode = a.pymt_method_cd,
                        PymtDeliveryCode = a.pymt_delivery_cd,
                        AllocationPercentage = a.alloc_pct,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        Description = a.description,
                        LegacyId = a.legacy_id,
                    }).ToList();
        }
    }

    public class SetupTalentPayeeBeneficTotalPercentageRepository : GenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_gettal_payeedetail_totalpct_Result>, ISetupTalentPayeeBeneficTotalPercentageRepository
    {
        public SetupTalentPayeeBeneficTotalPercentageRepository() : base(ResProcNames.SetupTalentPayeeBeneficTotalPercentage)
        {
        }

        protected override List<SetupTalentPayeeBeneficEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_payeedetail_totalpct_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPayeeBeneficEntity
                    {
                        AllocationPercentage = a.No_column_name1,
                    }).ToList();
        }
    }

    public class SetupTalentPayeeBeneficAUDRepository : GenericSPRepository<SetupTalentPayeeBeneficEntity, npc_sp_res_updtal_payeedetail_Result>, ISetupTalentPayeeBeneficAUDRepository
    {
        public SetupTalentPayeeBeneficAUDRepository() : base(ResProcNames.SetupTalentPayeeBeneficAUD)
        {
        }
    }

    public class SetupTalentReportProductListRepository : GenericSPRepository<SetupTalentReportProductGridModel, npc_sp_res_getset_talreportsel_Result>, ISetupTalentReportProductListRepository
    {
        public SetupTalentReportProductListRepository() : base(ResProcNames.SetupTalentReportProductList)
        {
        }

        protected override List<SetupTalentReportProductGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talreportsel_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentReportProductGridModel
                    {
                        SelectedIndicator = a.selected_ind,
                        ProductId = a.product_id,
                        EpisodeNumber = a.episode_nbr,
                        SeasonTitle = a.season_title,
                        EpisodeTitle = a.episode_title,
                        Type = a.type,
                        ReportGroupCode = a.rpt_group_cd,
                    }).ToList();
        }
    }

    public class SetupTalentReportGuildListRepository : GenericSPRepository<SetupTalentReportGuildGridModel, npc_sp_res_getset_taldetailcontractlst_Result>, ISetupTalentReportGuildListRepository
    {
        public SetupTalentReportGuildListRepository() : base(CommonProcNames.TalentDeatilContractList)
        {
        }

        protected override List<SetupTalentReportGuildGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailcontractlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentReportGuildGridModel
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractDescription = a.contract_desc,
                        Sequence = a.seq,
                        VersionName = a.version_name,
                        selectedIndicator = a.selected_ind,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_nm,
                    }).ToList();
        }
    }

    public class SetupTalentPymtOverrideDetailListRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtlrunlst_Result>, ISetupTalentPymtOverrideDetailListRepository
    {
        public SetupTalentPymtOverrideDetailListRepository() : base(ResProcNames.SetupTalentPymtOverrideDetailList)
        {
        }

        protected override List<SetupTalentPymtOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talpymtoverridesdtlrunlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPymtOverrideEntity
                    {
                        TotalPages = a.total_pages,
                        TalentPymtOverrideId = a.talent_pymt_override_id,
                        RunFrom = a.run_from,
                        RunTo = a.run_to,
                        OverridePymtAmount = a.override_pymt_amt,
                        OverridePymtPercentage = a.override_pymt_pct,
                        AdditionalPymtAmount = a.additional_pymt_amt,
                    }).ToList();
        }
    }

    public class SetupTalentPymtOverrideAUDRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtlrunlst_Result>, ISetupTalentPymtOverrideAUDRepository
    {
        public SetupTalentPymtOverrideAUDRepository() : base(ResProcNames.SetupTalentPymtOverrideAUD)
        {
        }
    }

    public class SetupTalentPymtOverrideLevelDetailListRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtllevellst_Result>, ISetupTalentPymtOverrideLevelDetailListRepository
    {
        public SetupTalentPymtOverrideLevelDetailListRepository() : base(ResProcNames.SetupTalentPymtOverrideLevelDetailList)
        {
        }

        protected override List<SetupTalentPymtOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talpymtoverridesdtllevellst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPymtOverrideEntity
                    {
                        TotalPages = a.total_pages,
                        TalentPymtOverrideId = a.talent_pymt_override_id,
                        LevelNumber = a.level_nbr,
                        OverridePymtAmount = a.override_pymt_amt,
                        OverridePymtPercentage = a.override_pymt_pct,
                        AdditionalPymtAmount = a.additional_pymt_amt,
                    }).ToList();
        }
    }

    public class SetupTalentPymtOverrideLevelAUDRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtllevellst_Result>, ISetupTalentPymtOverrideLevelAUDRepository
    {
        public SetupTalentPymtOverrideLevelAUDRepository() : base(ResProcNames.SetupTalentPymtOverrideLevelAUD)
        {
        }
    }

    public class SetupTalentPymtOverrideZoneDetailListRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_getset_talpymtoverridesdtlzonelst_Result>, ISetupTalentPymtOverrideZoneDetailListRepository
    {
        public SetupTalentPymtOverrideZoneDetailListRepository() : base(ResProcNames.SetupTalentPymtOverrideZoneDetailList)
        {
        }

        protected override List<SetupTalentPymtOverrideEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talpymtoverridesdtlzonelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentPymtOverrideEntity
                    {
                        TotalPages = a.total_pages,
                        TalentPymtOverrideId = a.talent_pymt_override_id,
                        TerritoryTemplateId = a.terr_template_id,
                        ZoneTerritoryCode = a.zone_terr_cd,
                        OverridePymtAmount = a.override_pymt_amt,
                        OverridePymtPercentage = a.override_pymt_pct,
                        AdditionalPymtAmount = a.additional_pymt_amt,
                    }).ToList();
        }
    }

    public class SetupTalentPymtOverrideZoneAUDRepository : GenericSPRepository<SetupTalentPymtOverrideEntity, npc_sp_res_updset_talpymtoverridesdtlzonelst_Result>, ISetupTalentPymtOverrideZoneAUDRepository
    {
        public SetupTalentPymtOverrideZoneAUDRepository() : base(ResProcNames.SetupTalentPymtOverrideZoneAUD)
        {
        }
    }

    public class SetupTalentAdvanceListRepository : GenericSPRepository<SetupTalentAdvanceEntity, npc_sp_res_getset_talent_advance_Result>, ISetupTalentAdvanceListRepository
    {
        public SetupTalentAdvanceListRepository() : base(ResProcNames.SetupTalentAdvanceList)
        {
        }

        protected override List<SetupTalentAdvanceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talent_advance_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceEntity
                    {
                        AdvanceId = a.advance_id,
                        TalentMadeForMarketId = a.talent_mfm_id,
                        AdvanceAmount = a.advance_amt,
                        RemainingAdvanceAmount = a.remaining_advance_amt,
                        AdvanceDescription = a.advance_description,
                        TotalTalentAdvanceAmount = a.total_talent_advance_amount
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceEarnedDetailsListRepository : GenericSPRepository<SetupTalentAdvanceDetailsEntity, npc_sp_res_get_talent_advance_earned_Result>, ISetupTalentAdvanceEarnedDetailsListRepository
    {
        public SetupTalentAdvanceEarnedDetailsListRepository() : base(ResProcNames.SetupTalentAdvanceEarnedDetailsList)
        {
        }

        protected override List<SetupTalentAdvanceDetailsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_talent_advance_earned_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceDetailsEntity
                    {
                        AdvanceEarnedId = a.advance_earned_id,
                        DateType = a.date_type,
                        Date = a.date,
                        RunNumber = a.run_nbr,
                        VersionId = a.version_id,
                        R2mGroupCode = a.r2m_group_cd,
                        R2mCode = a.r2m_cd,
                        AdvanceEarnedAmount = a.advance_earned_amt,
                        PymtStatus = a.pymt_status,
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceDetailsListRepository : GenericSPRepository<SetupTalentAdvanceDetailsEntity, npc_sp_res_get_talent_advance_by_advance_id_Result>, ISetupTalentAdvanceDetailsListRepository
    {
        public SetupTalentAdvanceDetailsListRepository() : base(ResProcNames.SetupTalentAdvanceDetailsList)
        {
        }

        protected override List<SetupTalentAdvanceDetailsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_talent_advance_by_advance_id_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceDetailsEntity
                    {
                        AdvanceId = a.advance_id,
                        TalentMadeForMarketId = a.talent_mfm_id,
                        AdvanceAmount = a.advance_amt,
                        AdvanceDescription = a.advance_description,
                        AdvanceR2mId = a.advance_r2m_id,
                        R2mGroupCode = a.r2m_group_cd,
                        R2mCode = a.r2m_cd,
                        Exclude = a.exclude,
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceExcelExportListRepository : GenericSPRepository<SetupTalentAdvanceExcelExportEntity, npc_sp_res_getset_talent_advance_for_excel_export_Result>, ISetupTalentAdvanceExcelExportListRepository
    {
        public SetupTalentAdvanceExcelExportListRepository() : base(ResProcNames.SetupTalentAdvanceExcelExportList)
        {
        }

        protected override List<SetupTalentAdvanceExcelExportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_talent_advance_for_excel_export_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceExcelExportEntity
                    {
                        AdvanceId = a.advance_id,
                        Family = a.Family,
                        Product = a.Product,
                        Issue = a.Issue,
                        MPMNumber = a.MPM_Number,
                        Guild = a.Guild,
                        Talent = a.Talent,
                        Advance = a.Advance,
                        Balance = a.Balance,
                        AdvanceDescription = a.Advance_Description,
                        R2mGroup = a.R2M_Group,
                        R2m = a.R2M,
                        Exclude = a.Exclude
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceEarnedExcelExportListRepository : GenericSPRepository<SetupTalentAdvanceExcelExportEntity, npc_sp_res_get_talent_advance_earned_for_excel_export_Result>, ISetupTalentAdvanceEarnedExcelExportListRepository
    {
        public SetupTalentAdvanceEarnedExcelExportListRepository() : base(ResProcNames.SetupTalentAdvanceEarnedExcelExportList)
        {
        }

        protected override List<SetupTalentAdvanceExcelExportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_talent_advance_earned_for_excel_export_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceExcelExportEntity
                    {
                        AdvanceId = a.advance_id,
                        Family = a.Family,
                        Product = a.Product,
                        Issue = a.Issue,
                        MPMNumber = a.MPM_Number,
                        Guild = a.Guild,
                        Talent = a.Talent,
                        Advance = a.Advance,
                        Balance = a.Balance,
                        AdvanceDescription = a.Advance_Description,
                        DateType = a.Date_Type,
                        Date = a.Date,
                        Run = a.Run__,
                        ExhibitionYear = a.Exh_YR,
                        Window = a.Window__,
                        Level = a.Level__,
                        Version = a.Version,
                        R2mGroup = a.R2M_Group,
                        R2m = a.R2M,
                        Earned = a.Earned,
                        PymtStatus = a.Payment_Status,
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceUserRoleListRepository : GenericSPRepository<SetupTalentAdvanceUserRoleEntity, npc_sp_com_get_user_application_role_Result>, ISetupTalentAdvanceUserRoleListRepository
    {
        public SetupTalentAdvanceUserRoleListRepository() : base(ResProcNames.SetupTalentAdvanceUserRoleList)
        {
        }

        protected override List<SetupTalentAdvanceUserRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_get_user_application_role_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentAdvanceUserRoleEntity
                    {
                        SystemUserId = a.system_userid,
                        FirstName = a.fname,
                        LastName = a.lname,
                        ApplicationRoleId = a.application_role_id,
                        RoleId = a.role_id,
                        RoleDescription = a.role_desc,
                        ApplicationId = a.application_id,
                        ApplicationDescription = a.application_desc,
                    }).ToList();
        }
    }

    public class SetupTalentAdvanceAUDRepository : GenericSPRepository<SetupTalentAdvanceEntity, npc_sp_res_upd_talent_advance_Result>, ISetupTalentAdvanceAUDRepository
    {
        public SetupTalentAdvanceAUDRepository() : base(ResProcNames.SetupTalentAdvanceAUD, 6)
        {
        }
    }
}
