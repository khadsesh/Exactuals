using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class ProcessPymtAdjustmentsRepository : GenericSPRepository<ProcessPymtAdjustmentsGridModel, npc_sp_res_getTV_pymtadjlst_Result>, IProcessPymtAdjustmentsListRepository
    {
        public ProcessPymtAdjustmentsRepository() : base(ResProcNames.PymtAdjustmentsList)
        {
        }

        protected override List<ProcessPymtAdjustmentsGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_pymtadjlst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtAdjustmentsGridModel
                    {
                        AdjustmentId = a.adj_id,
                        GuildName = a.guild_nm,
                        TalentName = a.talent_name,
                        SeriesTitle = a.ser_title,
                        SeaTitle = a.sea_title,
                        PicNbr = a.picnbr,
                        ExtCaseNo = a.ext_case_no,
                        ProductTitle = a.product_title,
                        Type = a.type,
                        ReasonDescription = a.reason_desc,
                        PymtStatus = a.pymt_status,
                        AdjustmentAmount = a.adj_amt,
                        IncludeInPaidITDInd = a.include_in_paid_itd_ind,
                        CreatePymtInd = a.create_pymt_ind,
                        ApplyTowardsPensionInd = a.apply_towards_pension_ind,
                        PeriodEnding = a.period_ending,
                        ReportingDate = a.reporting_date,
                        RunNumber = a.run_nbr,
                        VersionId = a.version_id,
                        TalentSsn = a.talent_ssn,
                        Comment = a.comment,
                        PayeeName = a.payee_name,
                        NoTaxInd = a.no_tax_ind,
                        R2MGroupCode = a.r2m_group_cd,
                        ReportingGroup = a.reporting_group,
                        ReleasedDate = a.released_dt,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class ProcessPymtAdjustmentsDetailRepository : GenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_pymtadjdetail_Result>, IProcessPymtAdjustmentsDetailRepository
    {
        public ProcessPymtAdjustmentsDetailRepository() : base(ResProcNames.PymtAdjustmentsDetail)
        {
        }

        protected override List<ProcessPymtAdjustmentsDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_pymtadjdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtAdjustmentsDetailEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        TalentMfmId = a.talent_mfm_id,
                        ContractVersionId = a.No_column_name1,
                        PayeeId = a.payee_id,
                        ReasonCode = a.reason_cd,
                        Comment = a.comment,
                        PeriodEndDateFormatted = a.period_ending,
                        RunNumber = a.run_nbr,
                        CreatePymtInd = a.create_pymt_ind,
                        ApplyTowardsPensionInd = a.apply_towards_pension_ind,
                        IncludeinPaidITDInd = a.include_in_paid_itd_ind,
                        AdjustmentR2MId = a.adj_r2m_id,
                        R2MGroupCode = a.r2m_group_cd,
                        AdjustmentAmount = a.adj_amt,
                        AllInCast = a.No_column_name2 == "Y" ? true : false,
                        AdjustmentPercent = a.adj_pct,
                        VersionId = a.version_id,
                        NoTaxInd = a.No_column_name3 == "Y" ? true : false,
                        R2MCode = a.r2m_cd,
                        ReportDateFormatted = a.reporting_date,
                        PayPensionInd = a.pay_pension_ind
                    }).ToList();
        }
    }

    public class ProcessPymtAdjustmentsR2MGrpVerificationRepository : GenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_r2mgroupVerified_Result>, IProcessPymtAdjustmentsR2MGrpVerificationRepository
    {
        public ProcessPymtAdjustmentsR2MGrpVerificationRepository() : base(ResProcNames.PymtAdjustmentsR2MGroupVerified)
        {
        }

        protected override List<ProcessPymtAdjustmentsDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_r2mgroupVerified_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtAdjustmentsDetailEntity
                    {
                        Count = a.count
                    }).ToList();
        }
    }

    public class ProcessPymtAdjustmentsAUDRepository : GenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_updTV_pymtadjdetail_Result>, IProcessPymtAdjustmentsAUDRepository
    {
        public ProcessPymtAdjustmentsAUDRepository() : base(ResProcNames.PymttAdjustmentsAUD)
        {
        }
    }

    public class ProcessPymtAdjustmentsPeriodRepository : GenericSPRepository<ProcessPymtAdjustmentsDetailEntity, npc_sp_res_getTV_pymtadjperiod_Result>, IProcessPymtAdjustmentsPeriodRepository

    {
        public ProcessPymtAdjustmentsPeriodRepository() : base(ResProcNames.PymtAdjustmentsPeriod)
        {
        }

        protected override List<ProcessPymtAdjustmentsDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_pymtadjperiod_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPymtAdjustmentsDetailEntity
                    {
                        DefaultPeriodEndDateFormatted = a.No_column_name1
                    }).ToList();
        }
    }
}