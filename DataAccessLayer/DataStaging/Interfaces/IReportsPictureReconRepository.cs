using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IReportsPictureReconRetrieveRepository : IGenericSPRepository<ReportsPictureReconRetrieveEntity, npc_sp_stg_getsum_dsparep_Result> { }
    public interface IReportsPictureReconAUDRepository : IGenericSPRepository<ReportsPictureReconEntity, npc_sp_stg_getsum_dspareplst_Result> { }
}