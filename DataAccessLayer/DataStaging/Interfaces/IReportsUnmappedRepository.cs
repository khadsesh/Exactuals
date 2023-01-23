using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IReportsUnmappedRepository : IGenericSPRepository<ReportsUnmappedEntity, npc_sp_stg_getsum_unglreplst_Result> { }
    public interface IReportsUnmappedEmailRepository : IGenericSPRepository<ReportsUnmappedEntity, npc_sp_stg_getsum_email_reports_Result> { }
}