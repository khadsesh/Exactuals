using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class ProcessPymtListRepository : GenericSPRepository<ProcessPymtGridModel, npc_sp_res_getTV_pymtlst_Result>, IProcessPymtListRepository
    {
        public ProcessPymtListRepository() : base(ResProcNames.ProcessPymtList)
        {
        }

        protected override List<ProcessPymtGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_pymtlst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtGridModel
                    {
                        TransactionId = a.tran_id,
                        DayId = a.day_id,
                        SeriesTitle = a.series_title,
                        SeasonTitle = a.season_title,
                        ProductTitle = a.product_title,
                        MPMNumber = a.mpm_number,
                        GuildName = a.guild_nm,
                        PymtStatus = a.pymt_status,
                        TalentSSN = a.talent_ssn,
                        TalentName = a.talent_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        EmployeeType = a.emp_type,
                        PayeeName = a.payee_name,
                        GrossAmount = a.gross_amt,
                        PensionableAmount = a.pensionable_amt,
                        Adjustment = a.adjustment,
                        ReleaseDate = a.release_dt,
                        CreatedDate = a.created_dt,
                        CheckNumber = a.check_number,
                        CheckDate = a.check_date,
                        PeriodEnding = a.period_ending,
                        ReportingDate = a.reporting_date,
                        RunNumber = a.run_nbr,
                        RearrangedRunNumber = a.rearranged_run_nbr,
                        R2MGroup = a.r2m_group,
                        Excluded = a.excluded,
                        InvoiceNumber = a.invoice_number,
                        DisbMethod=a.disb_method,
                        CompletionDate=a.completion_dt,
                        ClearedDate=a.cleared_dt,
                        VersionId = a.version_id,
                        PaymentMethod = a.payment_method,
                        PensionCode = a.Pension_Code,
                        OccupationCode = a.occupation_code,
                        EarningsCode = a.earnings_code,
                        SAPCompCode = a.sap_comp_cd,
                        SAPFormat = a.sap_format,
                        SAPGLAcct = a.sap_gl_acct,
                        SAPMarket = a.sap_market,
                        SAPMPM = a.sap_mpm,
                        SAPTerritory = a.sap_territory,
                        SAPIntlOrder = a.sap_intl_ord,
                        VendorId = a.vendor_id,
                        WBSElement = a.wbs_element,
                        DisbursementType = a.disbursement_type
                    }).ToList();
        }
    }

    public class ProcessPymtDetailRepository : GenericSPRepository<ProcessPymtDetailGridModel, npc_sp_res_getTV_pymtdetaillst_Result>, IProcessPymtDetailRepository
    {
        public ProcessPymtDetailRepository() : base(ResProcNames.ProcessPymtDetailList)
        {
        }

        protected override List<ProcessPymtDetailGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_pymtdetaillst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtDetailGridModel
                    {
                        TransactionId = a.tran_id,
                        R2MGroupCode = a.r2m_group_cd,
                        R2MCode = a.r2m_cd,
                        TerritoryCode = a.terr_cd,
                        ObligationAmount = a.obligation_amt,
                        PensionAmount = a.pension_amt,
                        RecoupedAmount = a.recouped_amt,
                        AdjustmentsIndicator = a.adjustments_ind,
                        ObligationTalentPymtId = a.obligation_talent_pymt_id,
                        MinorWithholding = a.minor_withholding,
                        GuildCode = a.No_column_name1,
                        TaxedLocation = a.No_column_name2,
                        GrossAmount = a.gross_amt,
                        PensionableAmount = a.pensionable_amt,
                        TotalDeduction = a.tot_deductions,
                        NetAmount = a.net_amt,
                        PhotoDate = a.photo_dt,
                    }).ToList();
        }
    }

    public class ProcessPymtStatusRepository : GenericSPRepository<ProcessPymtEntity, npc_sp_res_get_pymt_status_Result>, IProcessPymtStatusRepository
    {
        public ProcessPymtStatusRepository() : base(ResProcNames.ProcessPymtStatus, 1)
        {
        }
    }

    public class ProcessPymtRereleaseRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtrerelease_Result>, IProcessPymtRereleaseRepository
    {
        public ProcessPymtRereleaseRepository() : base(ResProcNames.ProcessPymtRerelease)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_pymtrerelease_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.result,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        EmployeeType = a.emp_type,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        RearrangedRunNumber = a.rearranged_run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.error_ind
                    }).ToList();
        }
    }

    public class ProcessPymtAdjReleaseRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtadjrelease_Result>, IProcessPymtAdjReleaseRepository
    {
        public ProcessPymtAdjReleaseRepository() : base(ResProcNames.ProcessPymtAdjRelease)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_pymtadjrelease_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.status,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        EmployeeType = a.emp_type,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.error_ind
                    }).ToList();
        }
    }

    public class ProcessPymtHoldUnholdStatusRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_get_pymt_status_net_Result>, IProcessPymtHoldUnholdStatusRepository
    {
        public ProcessPymtHoldUnholdStatusRepository() : base(ResProcNames.ProcessPymtHoldUnholdStatus)
        {
        }
    }

    public class ProcessPymtHoldRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymthold_net_Result>, IProcessPymtHoldRepository
    {
        public ProcessPymtHoldRepository() : base(ResProcNames.ProcessPymtHold)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_pymthold_net_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.result,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        EmployeeType = a.emp_type,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        RearrangedRunNumber = a.rearranged_run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.error_ind
                    }).ToList();
        }
    }

    public class ProcessPymtUnholdRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updTV_pymtunhold_net_Result>, IProcessPymtUnholdRepository
    {
        public ProcessPymtUnholdRepository() : base(ResProcNames.ProcessPymtUnhold)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_pymtunhold_net_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.result,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        EmployeeType = a.emp_type,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        RearrangedRunNumber = a.rearranged_run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.error_ind
                    }).ToList();
        }
    }

    public class SetupTalentLookUpHoldRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updtal_lookup_pymthold_Result>, ISetupTalentLookUpHoldRepository
    {
        public SetupTalentLookUpHoldRepository() : base(ResProcNames.SetupTalentLookupPymtHold)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updtal_lookup_pymthold_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.No_column_name1,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.No_column_name2
                    }).ToList();
        }
    }

    public class SetupTalentLookUpUnholdRepository : GenericSPRepository<ProcessPymtRereleaseEntity, npc_sp_res_updtal_lookup_pymtUnhold_Result>, ISetupTalentLookUpUnholdRepository
    {
        public SetupTalentLookUpUnholdRepository() : base(ResProcNames.SetupTalentLookupPymtUnhold)
        {
        }

        protected override List<ProcessPymtRereleaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updtal_lookup_pymtUnhold_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtRereleaseEntity
                    {
                        Status = a.result,
                        SeriesTitle = a.series_title,
                        ProductTitle = a.product_title,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        TalentSSN = a.talent_ssn,
                        PayeeName = a.payee_name,
                        PayeeSSN = a.payee_ssn,
                        LegacyId = a.legacy_id,
                        PeriodEnding = a.period_ending,
                        RunNumber = a.run_nbr,
                        GrossAmount = a.gross_amt,
                        R2MCode = a.r2m_cd,
                        ErrorIndicator = a.error_ind
                    }).ToList();
        }
    }
}