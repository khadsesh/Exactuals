using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SourceTablesDataOriginSourceRepository : GenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_getsrc_dosrclst_Result>, ISourceTablesDataOriginSourceRepository
    {
        public SourceTablesDataOriginSourceRepository() : base(DataStagingProcNames.SourceTablesDataOriginSourceRepository)
        {
        }

        protected override List<SourceTablesDataOriginSourceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_dosrclst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesDataOriginSourceEntity
                    {
                        DataOriginSourceCode = a.data_origin_source_cd,
                        Description = a.data_origin_source_desc,
                    }).ToList();
        }
    }

    public class SourceTablesDataOriginSourceDetailRepository : GenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_getsrc_dosrcdetail_Result>, ISourceTablesDataOriginSourceDetailRepository
    {
        public SourceTablesDataOriginSourceDetailRepository() : base(DataStagingProcNames.SourceTablesDataOriginSourceDetailRepository)
        {
        }

        protected override List<SourceTablesDataOriginSourceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_dosrcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesDataOriginSourceEntity
                    {
                        DataOriginSourceCode = a.data_origin_source_cd,
                        Description = a.data_origin_source_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class SourceTablesDataOriginSourceAUDRepository : GenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_updsrc_dosrcdetail_Result>, ISourceTablesDataOriginSourceAUDRepository
    {
        public SourceTablesDataOriginSourceAUDRepository() : base(DataStagingProcNames.SourceTablesDataOriginSourceAUDRepository)
        {
        }
    }
}
