using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class DataStagingRequestStatusRepository : GenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_getdsa_console_request_list_Result>, IDataStagingRequestStatusRepository
    {
        public DataStagingRequestStatusRepository() : base(DataStagingProcNames.DataStagingRequestStatusRepository)
        {
        }

        protected override List<DataStagingRequestStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getdsa_console_request_list_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRequestStatusEntity
                    {
                        RequestId = a.request_id,
                        SourceCode = a.source_cd,
                        ProductTitle = a.product_title,
                        ActionTask = a.action_task,
                        ProcessMode = a.process_mode,
                        CurrentStatus = a.current_status,
                        BeginDate = a.begin_dt,
                        EndDate = a.end_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        StatusCode = a.status_cd
                    }).ToList();
        }
    }

    public class DataStagingRequestStatusAUDModeRepository : GenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_upddsa_console_list_change_mode_Result>, IDataStagingRequestStatusAUDModeRepository
    {
        public DataStagingRequestStatusAUDModeRepository() : base(DataStagingProcNames.DataStagingRequestStatusAUDModeRepository)
        {
        }
    }

    public class DataStagingRequestStatusAUDStatusRepository : GenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_upddsa_console_list_change_status_Result>, IDataStagingRequestStatusAUDStatusRepository
    {
        public DataStagingRequestStatusAUDStatusRepository() : base(DataStagingProcNames.DataStagingRequestStatusAUDStatusRepository)
        {
        }
    }

    public class DataStagingRequestStatusErrorRepository : GenericSPRepository<DataStagingRequestStatusErrorEntity, npc_sp_stg_getdsa_console_req_error_list_Result>, IDataStagingRequestStatusErrorRepository
    {
        public DataStagingRequestStatusErrorRepository() : base(DataStagingProcNames.DataStagingRequestStatusErrorRepository)
        {
        }

        protected override List<DataStagingRequestStatusErrorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getdsa_console_req_error_list_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRequestStatusErrorEntity
                    {
                        ErrorCode = a.error_cd,
                        ErrorDescription = a.error_desc,
                        ErrorHeader = a.No_column_name1
                    }).ToList();
        }
    }
}
