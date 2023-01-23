using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesLicenseeContractRepository : IGenericSPRepository<SourceTablesLicenseeContractEntity, npc_sp_stg_getsrctab_liccontlst_Result> { }
}
