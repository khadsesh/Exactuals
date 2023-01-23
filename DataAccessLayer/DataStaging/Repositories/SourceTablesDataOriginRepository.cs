using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SourceTablesDataOriginRepository : GenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_getsrc_dolst_Result>, ISourceTablesDataOriginRepository
    {
        public SourceTablesDataOriginRepository() : base(DataStagingProcNames.SourceTablesDataOriginRepository)
        {
        }

        protected override List<SourceTablesDataOriginEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_dolst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesDataOriginEntity
                    {
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        CommonCode = a.common_cd,
                        Description = a.data_origin_desc,
                    }).ToList();
        }
    }

    public class SourceTablesDataOriginDetailRepository : GenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_getsrc_dodetail_Result>, ISourceTablesDataOriginDetailRepository
    {
        public SourceTablesDataOriginDetailRepository() : base(DataStagingProcNames.SourceTablesDataOriginDetailRepository)
        {
        }

        protected override List<SourceTablesDataOriginEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_dodetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesDataOriginEntity
                    {
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        DataOriginTypeCode = a.data_origin_type_cd,
                        Description = a.data_origin_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class SourceTablesDataOriginAUDRepository : GenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_updsrc_dodetail_Result>, ISourceTablesDataOriginAUDRepository
    {
        public SourceTablesDataOriginAUDRepository() : base(DataStagingProcNames.SourceTablesDataOriginAUDRepository)
        {
        }
    }
}