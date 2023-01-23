using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class TmpDataStagingUploadRepository : GenericSPRepository<TmpDataStagingUploadEntity, npc_sp_stg_gettds_fileuploadlst_Result>, ITmpDataStagingUploadRepository
    {
        public TmpDataStagingUploadRepository() : base(DataStagingProcNames.TmpDataStagingUploadRepository)
        {
        }

        protected override List<TmpDataStagingUploadEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_gettds_fileuploadlst_Result> spResult)
        {
            return (from a in spResult
                    select new TmpDataStagingUploadEntity
                    {
                        UserFileName = a.user_filename,
                        UploadFileName = a.upload_filename,
                        Createdby = a.created_by,
                        UploadDateTime = a.No_column_name1,
                        UploadStatus = a.upload_status
                    }).ToList();
        }
    }

    public class TmpDataStagingUploadAUDRepository : GenericSPRepository<TmpDataStagingUploadEntity, npc_sp_stg_updtds_fileupload_Result>, ITmpDataStagingUploadAUDRepository
    {
        public TmpDataStagingUploadAUDRepository() : base(DataStagingProcNames.TmpDataStagingUploadAUDRepository)
        {
        }
        protected override List<TmpDataStagingUploadEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_updtds_fileupload_Result> spResult)
        {
            return (from a in spResult
                    select new TmpDataStagingUploadEntity
                    {
                        DataFileName = a.data_file_name,
                        ControlFileName = a.ctl_file_name
                    }).ToList();
        }
    }
}
