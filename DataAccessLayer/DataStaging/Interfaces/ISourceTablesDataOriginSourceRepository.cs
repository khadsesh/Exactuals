using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesDataOriginSourceRepository : IGenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_getsrc_dosrclst_Result> { }
    public interface ISourceTablesDataOriginSourceDetailRepository : IGenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_getsrc_dosrcdetail_Result> { }
    public interface ISourceTablesDataOriginSourceAUDRepository : IGenericSPRepository<SourceTablesDataOriginSourceEntity, npc_sp_stg_updsrc_dosrcdetail_Result> { }
}
