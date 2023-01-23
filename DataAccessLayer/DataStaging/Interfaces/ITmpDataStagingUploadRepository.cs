using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ITmpDataStagingUploadRepository : IGenericSPRepository<TmpDataStagingUploadEntity, npc_sp_stg_gettds_fileuploadlst_Result> { }
    public interface ITmpDataStagingUploadAUDRepository : IGenericSPRepository<TmpDataStagingUploadEntity, npc_sp_stg_updtds_fileupload_Result> { }
}
