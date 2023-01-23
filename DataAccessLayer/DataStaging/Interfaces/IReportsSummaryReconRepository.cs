using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IReportsSummaryReconRepository : IGenericSPRepository<ReportsSummaryReconEntity, npc_sp_stg_getrpt_sum_table_recon_Result> { }
}