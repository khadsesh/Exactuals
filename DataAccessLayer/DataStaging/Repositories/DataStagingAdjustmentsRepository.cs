using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class DataStagingAdjustmentsRepository : GenericSPRepository<DataStagingAdjustmentsEntity, npc_sp_stg_getds_adjfileupload_lst_Result>, IDataStagingAdjustmentsRepository
    {
        public DataStagingAdjustmentsRepository() : base(DataStagingProcNames.DataStagingAdjustmentsRepository)
        {
        }

        protected override List<DataStagingAdjustmentsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_adjfileupload_lst_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingAdjustmentsEntity
                    {
                        UserFileName = a.user_filename,
                        UploadFileName = a.upload_filename,
                        Createdby = a.created_by,
                        UploadDateTime = a.No_column_name1,
                        UploadStatus = a.upload_status
                    }).ToList();
        }
    }

    public class DataStagingAdjustmentsAUDRepository : GenericSPRepository<DataStagingAdjustmentsEntity, npc_sp_stg_updds_adjfileupload_detail_Result>, IDataStagingAdjustmentsAUDRepository
    {
        public DataStagingAdjustmentsAUDRepository() : base(DataStagingProcNames.DataStagingAdjustmentsAUDRepository)
        {
        }

        protected override List<DataStagingAdjustmentsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_updds_adjfileupload_detail_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingAdjustmentsEntity
                    {
                        UploadFileName = a.upload_file_name,
                    }).ToList();
        }
    }
}

