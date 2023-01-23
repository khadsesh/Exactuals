using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Rules Pension Percent
    public class RulesPensionPercentRepository : GenericSPRepository<RulesPensionPercentList, npc_sp_res_getTVRule_Pen_PenPctLst_Result>, IRulesPensionPercentRepository
    {
        public RulesPensionPercentRepository() : base(ResProcNames.RulesPensionPercentList)
        {
        }
        protected override List<RulesPensionPercentList> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Pen_PenPctLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionPercentList
                    {
                        PensionPercentId = a.pension_pct_id,
                        ContractVersionId = a.contract_version_id,
                        R2MGroupCode = a.r2m_group_cd,
                        MFMDescription = a.No_column_name1,
                        R2MGroupDescription = a.r2m_group_desc,
                        ShowType = a.show_type,
                        PensionPercent = a.No_column_name2,
                        HealthAndWelfarePercent = a.No_column_name3,
                        IACFPercent = a.No_column_name4,
                        TotalPercent = a.total_pct,
                        PayrollPensionCode = a.pension_cd,
                        MFMCode = a.No_column_name5,
                        ShowTypeCode = a.No_column_name6
                    }).ToList();
        }
    }

    public class RulesPensionPercentAUDRepository : GenericSPRepository<RulesPensionPercentEntity, npc_sp_res_updTVRulePen_PenPctDetl_Result>, IRulesPensionPercentAUDRepository
    {
        public RulesPensionPercentAUDRepository() : base(ResProcNames.RulesPensionPercentAUD)
        {
        }
    }

    public class RulesPensionPercentHistoryRepository : GenericSPRepository<RulesPensionPercentList, npc_sp_res_getTVRule_Pen_PenPctHistLst_Result>, IRulesPensionPercentHistoryRepository
    {
        public RulesPensionPercentHistoryRepository() : base(ResProcNames.RulesPensionPercentHistoryList, true)
        {
        }
        protected override List<RulesPensionPercentList> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Pen_PenPctHistLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionPercentList
                    {
                        PensionPercentId = a.pension_pct_id,
                        ContractVersionId = a.contract_version_id,
                        R2MGroupCode = a.r2m_group_cd,
                        MFMDescription = a.mfm_desc,
                        R2MGroupDescription = a.r2m_group_desc,
                        ShowType = a.show_type,
                        VersionEffectiveDate = a.version_eff_dt != null ? a.version_eff_dt.ToString("MM/dd/yyyy") : null,
                        VersionExpirationDate = a.version_exp_dt != null ? a.version_exp_dt.ToString("MM/dd/yyyy") : null,
                        AirReleaseEffectiveDate = a.air_release_eff_dt,
                        PensionPercent = a.pension_pct,
                        HealthAndWelfarePercent = a.H_and_W_pct,
                        IACFPercent = a.IACF_pct,
                        TotalPercent = a.total_pct,
                        PayrollPensionCode = a.pension_cd
                    }).ToList();
        }
    }
    #endregion

    #region Rules Pension Ceiling
    public class RulesPensionCeilingRepository : GenericSPRepository<RulesPensionCeilingList, npc_sp_res_getTVRule_Pen_PenCeilingLst_Result>, IRulesPensionCeilingRepository
    {
        public RulesPensionCeilingRepository() : base(ResProcNames.RulesPensionCeilingList, true)
        {
        }

        protected override List<RulesPensionCeilingList> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Pen_PenCeilingLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionCeilingList
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractTypeDescription = a.ctype_desc,
                        MFMDescription = a.mfm_desc,
                        PensionGroup = a.pension_group,
                        ShowType = a.show_type,
                        SeasonIndicator = a.season_ind,
                        SeasonIndicatorYesNo = a.season_ind ? "Y" : "N",
                        CeilingAmount = a.ceiling_amt,
                        CeilingAmountFor30 = a.ceiling_amt_1 != null ? a.ceiling_amt_1 : Convert.ToDecimal(0.00),
                        CeilingAmountFor60 = a.ceiling_amt_2 != null ? a.ceiling_amt_2 : Convert.ToDecimal(0.00),
                        CeilingAmountFor90 = a.ceiling_amt_3 != null ? a.ceiling_amt_3 : Convert.ToDecimal(0.00),
                        CeilingAmountFor120 = a.ceiling_amt_4 != null ? a.ceiling_amt_4 : Convert.ToDecimal(0.00),
                        CeilingAmountFor150 = a.ceiling_amt_5 != null ? a.ceiling_amt_5 : Convert.ToDecimal(0.00),
                        CeilingAmountFor180 = a.ceiling_amt_6 != null ? a.ceiling_amt_6 : Convert.ToDecimal(0.00),
                        CeilingAmountForGreaterThan120 = a.ceiling_amt_7 != null ? a.ceiling_amt_7 : Convert.ToDecimal(0.00),
                        PensionCeilingId = a.pension_ceiling_id,
                        PensionGroupCode = a.pension_group_cd,
                        TalentRoleId = a.talent_role_id,
                        ProductLengthCode = a.product_length_cd,
                        MFMCode = a.No_column_name1,
                        ShowTypeCode = a.No_column_name2
                    }).ToList();
        }
    }

    public class RulesPensionCeilingAUDRepository : GenericSPRepository<RulesPensionCeilingEntity, npc_sp_res_updTVRulePen_PenCeilingDetl_Result>, IRulesPensionCeilingAUDRepository
    {
        public RulesPensionCeilingAUDRepository() : base(ResProcNames.RulesPensionCeilingAUD)
        {
        }
    }

    public class RulesPensionCeilingHistoryRepository : GenericSPRepository<RulesPensionCeilingList, npc_sp_res_getTVRule_Pen_PenCeilingHistLst_Result>, IRulesPensionCeilingHistoryRepository
    {
        public RulesPensionCeilingHistoryRepository() : base(ResProcNames.RulesPensionCeilingHistoryList, true)
        {
        }

        protected override List<RulesPensionCeilingList> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Pen_PenCeilingHistLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionCeilingList
                    {
                        ContractVersionId = a.contract_version_id,
                        ContractTypeDescription = a.new_contract_type_desc,
                        MFMDescription = a.mfm_desc,
                        PensionGroup = a.pension_group,
                        ShowType = a.show_type,
                        SeasonIndicatorYesNo = a.season_ind ? "Y" : "N",
                        SeasonIndicator = a.season_ind,
                        VersionEffectiveDate = a.version_eff_dt != null ? a.version_eff_dt.ToString("MM/dd/yyyy") : null,
                        VersionExpirationDate = a.version_exp_dt != null ? a.version_exp_dt.ToString("MM/dd/yyyy") : null,
                        CeilingAmountFor30 = a.ceiling_amt_1,
                        CeilingAmountFor60 = a.ceiling_amt_2,
                        CeilingAmountFor90 = a.ceiling_amt_3,
                        CeilingAmountFor120 = a.ceiling_amt_4,
                        CeilingAmountFor150 = a.ceiling_amt_5,
                        CeilingAmountFor180 = a.ceiling_amt_6,
                        CeilingAmountForGreaterThan120 = a.ceiling_amt_7,
                    }).ToList();
        }
    }
    #endregion

    #region Rules Pension Codes
    public class RulesPensionCodesRepository : GenericSPRepository<RulesPensionCodesEntity, npc_sp_res_getTVRule_Pen_PenCodeLst_Result>, IRulesPensionCodesRepository
    {
        public RulesPensionCodesRepository() : base(ResProcNames.RulesPensionCodesList) { }

        protected override List<RulesPensionCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Pen_PenCodeLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionCodesEntity
                    {
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        GuildName = a.sname,
                        PensionCode = a.pension_cd,
                        OccupationCode = a.occupation_code,
                        PensionPercent = a.pension_cd_pct
                    }).ToList();
        }
    }

    public class RulesPensionCodesDetailRepository : GenericSPRepository<RulesPensionCodesEntity, npc_sp_res_getTVRulePen_PenCodeDetl_Result>, IRulesPensionCodesDetailRepository
    {
        public RulesPensionCodesDetailRepository() : base(ResProcNames.RulesPensionCodesDetail)
        {
        }

        protected override List<RulesPensionCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRulePen_PenCodeDetl_Result> spResult)
        {
            return (from a in spResult
                    select new RulesPensionCodesEntity
                    {
                        GuildStakeholderRoleId = a.guild_stk_role_id,
                        GuildName = a.sname,
                        PensionCode = a.pension_cd,
                        PensionPercent = a.pension_cd_pct,
                        OccupationCode = a.occupation_code,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class RulesPensionCodesAUDRepository : GenericSPRepository<RulesPensionCodesEntity, npc_sp_res_updTVRulePen_PenCodeDetl_Result>, IRulesPensionCodesAUDRepository
    {
        public RulesPensionCodesAUDRepository() : base(ResProcNames.RulesPensionCodesAUD) { }
    }
    #endregion
}
