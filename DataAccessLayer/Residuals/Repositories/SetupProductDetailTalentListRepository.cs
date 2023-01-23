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
    public class SetupProductTalentListRepository : GenericSPRepository<SetupProductTalentEntity, npc_sp_res_get_product_talent_list_Result>, ISetupProductTalentListRepository
    {
        public SetupProductTalentListRepository() : base(ResProcNames.SetupProductTalentList) { }

        protected override List<SetupProductTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_talent_list_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductTalentEntity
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
                        PayPensionCheckbox = a.pay_pension_ind == 1 ? true : false,
                        Units = a.units_123,
                        PickupTimeSalaryUnits = a.pickup_ts_units,
                        BaseUnits = a.base_units,
                        SuppPenCeilingAmount = a.supp_pen_ceiling_amt,
                        OtherPenCeilingAmount = a.other_pen_ceiling_amt,
                        ParticipantCheckbox = a.participant_ind == 1 ? true : false,
                        RecoupAmount = a.recoup_amt,
                        RecoupedAmount = a.recouped_amt,
                        SystemApplicationMinAmount = a.system_appl_min_amt,
                        SystemTheatricalMinAmount = a.system_theatrical_min_amt,
                        SystemUnits = a.system_units_123,
                        SystemPickupTimeSalaryUnits = a.system_pickup_ts_units,
                        SystemBaseUnits = a.system_base_units,
                        TalentJobCategory = a.talent_job_category,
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
                        BaseAmount = a.base_amt,
                        SystemSuppPenCeilingAmount = a.system_supp_pen_ceiling_amt,
                        SystemOtherPenCeilingAmount = a.system_other_pen_ceiling_amt,
                        DateOfDeath = a.date_of_death,
                        SystemPtBaseAmount = a.system_pt_base_amt,
                        StarIndicator = a.star_ind == 1 ? true : false,
                        PensionBfAmount = a.pension_bf_amt,
                        MinorWithHolding = a.minor_withholding,
                        StreamingMin = a.streaming_min,
                        WgaTeamFlag = a.wga_team_flg,
                        TimeUnits = a.time_units,
                        SalaryUnits = a.salary_units,
                        R2mOverride = a.r2m_Override,
                        PaymentOverride = a.pymt_Override,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        PayeeStakeholderRoleId = a.payee_stk_role_id,
                        GuildSort = a.guild_sort,
                        HBSVODMinAmount = a.hbsvod_min_amt,
                        SystemHBSVODMinAmount = a.system_hbsvod_min_amt,
                        FFREMinAmount = a.ffre_min_amt,
                        SystemFFREMinAmount = a.system_ffre_min_amt
                    }).ToList();
        }
    }

    public class SetupProductTalentWorkingTableRepository : GenericSPRepository<SetupProductTalentEntity, npc_sp_res_get_product_talent_list_working_table_Result>, ISetupProductTalentWorkingTableRepository
    {
        public SetupProductTalentWorkingTableRepository() : base(ResProcNames.SetupProductTalentListWorkingTable) { }

        protected override List<SetupProductTalentEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_talent_list_working_table_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductTalentEntity
                    {
                        ProductId = a.product_id,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        ContractVersionId = a.contract_version_id,
                        TalentMadeForMarketId = a.talent_mfm_id,
                        PayeeLegacyId = a.payee_legacy_id,
                        TalentSSN = a.talent_ssn,
                        TalentStakeholderRoleId = a.talent_stk_role_id,
                        TalentName = a.talent_name,
                        PayeeStakeholderRoleId = a.payee_stk_role_id,
                        ContractDate = a.contract_dt,
                        OverrideContractVersionId = a.override_contract_version_id,
                        JobCategoryCode = a.job_category_cd,
                        DaysWorked = a.days_worked,
                        InitCompAmount = a.init_comp_amt,
                        PtBaseAmount = a.pt_base_amt,
                        HBSVODMinAmount = a.hbsvod_min_amt,
                        PayTaxCode = a.pay_tax_cd,
                        CityCode = a.city_cd,
                        PayPensionCheckbox = a.pay_pension_ind == 1 ? true : false,
                        SuppPenCeilingAmount = a.supp_pen_ceiling_amt,
                        OtherPenCeilingAmount = a.other_pen_ceiling_amt,
                        ParticipantCheckbox = a.participant_ind == 1 ? true : false,
                        WgaTeamFlag = a.wga_team_flg,
                        RecoupAmount = a.recoup_amt,
                        ApplicationMinAmount = a.appl_min_amt,
                        StreamingMin = a.streaming_min,
                        FFREMinAmount = a.ffre_min_amt,
                        TheatricalMinAmount = a.theatrical_min_amt,
                        ProRataPercentage = a.pro_rata_pct,
                        Units = a.units_123,
                        PickupTimeSalaryUnits = a.pickup_ts_units,
                        BaseAmount = a.base_amt,
                        RecoupedAmount = a.recouped_amt,
                        ProductTalentListId = a.product_talent_list_id,
                        Error = a.error,
                        GuildSort = a.guild_sort
                    }).ToList();
        }
    }

    public class SetupProductTalentPayeeDetailRepository : GenericSPRepository<SetupProductTalentPayeeDetailEntity, npc_sp_res_get_talent_payee_looup_using_empl_id_Result>, ISetupProductTalentPayeeDetailRepository
    {
        public SetupProductTalentPayeeDetailRepository() : base(ResProcNames.SetupProductTalentPayeeDetail) { }

        protected override List<SetupProductTalentPayeeDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_talent_payee_looup_using_empl_id_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductTalentPayeeDetailEntity
                    {
                        PayeeType = a.payee_type,
                        LegacyId = a.legacy_id,
                        PayeeStakeholderId = a.payee_stk_id,
                        PayeeStakeholderRoleId = a.Payee_stk_role_id,
                        PayeeSSNTaxId = a.payee_ssn_taxid,
                        PayeeName = a.payee_name,
                        PayeeTypeDescription = a.payee_type_desc,
                        MajorSort = a.major_sort,
                        CompleteString = a.complete_string,
                        TalentStakeholderId = a.talent_stk_id,
                        TalentStakeholderRoleId = a.talent_stk_role_id,
                        TalentSSNTaxId = a.talent_ssn_taxid,
                        TalentName = a.talent_name,
                    }).ToList();
        }
    }

    public class SetupProductTalentFieldDisplayRepository : GenericSPRepository<SetupProductTaletFieldDisplayEntity, npc_sp_res_getset_taldetailfielddisplay_All_Result>, ISetupProductTalentFieldDisplayRepository
    {
        public SetupProductTalentFieldDisplayRepository() : base(ResProcNames.SetupProductTalentFieldDisplay)
        {
        }

        protected override List<SetupProductTaletFieldDisplayEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailfielddisplay_All_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductTaletFieldDisplayEntity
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
                        FFREMinAmount = a.ffre_min_amt,
                        ContractVersionId = a.contract_version_id
                    }).ToList();
        }
    }

    public class SetupProductTalentWorkingTableUpdateRepository : GenericSPRepository<SetupProductTalentEntity, npc_sp_res_upd_product_talent_list_working_table_Result>, ISetupProductTalentWorkingTableUpdateRepository
    {
        public SetupProductTalentWorkingTableUpdateRepository() : base(ResProcNames.SetupProductTalentWorkingTableUpdate, SPParamType.Structured, 0)
        {
        }
    }

    public class SetupProductTalentWorkingTableDeleteRepository : GenericSPRepository<SetupProductTalentEntity, npc_sp_res_updset_product_talent_list_working_table_Result>, ISetupProductTalentWorkingTableDeleteRepository
    {
        public SetupProductTalentWorkingTableDeleteRepository() : base(ResProcNames.SetupProductTalentWorkingTableDelete, SPParamType.Structured, 0)
        {
        }
    }

    public class SetupProductTalentContractListRepository : GenericSPRepository<SetupProductTalentContractListEntity, npc_sp_res_getset_taldetailcontractlst_Result>, ISetupProductTalentContractListRepository
    {
        public SetupProductTalentContractListRepository() : base(ResProcNames.SetupProductTalentContractList) { }

        protected override List<SetupProductTalentContractListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_taldetailcontractlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupProductTalentContractListEntity
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractDescription = a.contract_desc,
                        Seqence = a.seq,
                        VersionName = a.version_name,
                        SelectedIndicator = a.selected_ind,
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        GuildName = a.guild_nm,
                        SetupCompleteDate = a.setup_complete_dt
                    }).ToList();
        }
    }
}
