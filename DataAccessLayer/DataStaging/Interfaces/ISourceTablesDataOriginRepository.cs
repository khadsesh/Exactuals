using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesDataOriginRepository : IGenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_getsrc_dolst_Result> { }
    public interface ISourceTablesDataOriginDetailRepository : IGenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_getsrc_dodetail_Result> { }
    public interface ISourceTablesDataOriginAUDRepository : IGenericSPRepository<SourceTablesDataOriginEntity, npc_sp_stg_updsrc_dodetail_Result> { }
}
