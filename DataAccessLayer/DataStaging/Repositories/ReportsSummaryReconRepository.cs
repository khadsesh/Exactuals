using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class ReportsSummaryReconRepository : GenericSPRepository<ReportsSummaryReconEntity, npc_sp_stg_getrpt_sum_table_recon_Result>, IReportsSummaryReconRepository
    {
        public ReportsSummaryReconRepository() : base(DataStagingProcNames.ReportsSummaryReconRepository)
        {
        }

        protected override List<ReportsSummaryReconEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getrpt_sum_table_recon_Result> spResult)
        {
            return (from a in spResult
                    select new ReportsSummaryReconEntity
                    {
                        SourceCode = a.source_cd,
                        SourceType = a.source_type,
                        SummedDate = a.run_dt,
                        PrevPeriodPermDollarAmount = a.prev_period_perm_dollar_amt,
                        TempDollarAmount = a.temp_dollar_amt,
                        ErrorDollarAmount = a.error_dollar_amt,
                        PermDollarAmount = a.perm_dollar_amt,
                        MappedDollarAmount = a.mapped_dollar_amt,
                        UnmappedUnflaggedDollarAmount = a.unmapped_unflagged_dollar_amt,
                        UnmappedFlaggedDollarAmount = a.unmapped_flagged_dollar_amt,
                        PermAdjDollarAmount = a.perm_adj_dollar_amt,
                        PeriodAdjDollarAmount= a.period_adj_dollar_amt,
                        SumCheckDollarAmount = a.sum_check_dollar_amt,
                        Sort1= a.sort1,
                        ParisAdjItdDollarAmount = a.paris_adj_itd_dollar_amt,
                        PopsAdjItdDollarAmount = a.pops_adj_itd_dollar_amt,
                        PopsAdjCurrDollarAmount=a.pops_adj_curr_dollar_amt,
                        PopsAdjPriorPerDollarAmount=a.pops_adj_prior_per_dollar_amt,
                        ParisAdjCurrDollarAmount = a.paris_adj_curr_dollar_amt,
                        ParisAdjPriorPerDollarAmount = a.paris_adj_prior_per_dollar_amt
                    }).ToList();
        }
    }
}