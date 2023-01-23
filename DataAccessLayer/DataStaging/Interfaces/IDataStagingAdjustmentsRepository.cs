using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IDataStagingAdjustmentsRepository : IGenericSPRepository<DataStagingAdjustmentsEntity, npc_sp_stg_getds_adjfileupload_lst_Result> { }
    public interface IDataStagingAdjustmentsAUDRepository : IGenericSPRepository<DataStagingAdjustmentsEntity, npc_sp_stg_updds_adjfileupload_detail_Result> { }
}
