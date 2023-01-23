using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesCallLetterRepository : IGenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_getsrctab_calltrlst_Result> { }
    public interface ISourceTablesCallLetterDetailRepository : IGenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_getsrctab_calltrdetail_Result> { }
    public interface ISourceTablesCallLetterAUDRepository : IGenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_updsrc_callltrdetail_Result> { }
}