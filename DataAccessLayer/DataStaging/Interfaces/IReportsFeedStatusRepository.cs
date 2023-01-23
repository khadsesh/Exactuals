using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IReportsFeedStatusRepository : IGenericSPRepository<ReportsFeedStatusEntity, npc_sp_stg_getrpt_source_feed_status_Result> { }
}