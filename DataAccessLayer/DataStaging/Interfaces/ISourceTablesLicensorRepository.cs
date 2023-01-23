using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISourceTablesLicensorRepository : IGenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_getsrctab_licsrclst_Result> { }
    public interface ISourceTablesLicensorDetailRepository : IGenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_getsrctab_licsrcdetail_Result> { }
    public interface ISourceTablesLicensorAUDRepository : IGenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_updsrctab_licsrcdetail_Result> { }
    public interface ISourceTablesLicenseRepository : IGenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_getsrctab_liclst_Result> { }
    public interface ISourceTablesLicenseDetailRepository : IGenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_getsrctab_licdetail_Result> { }
    public interface ISourceTablesLicenseAUDRepository : IGenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_updsrctab_licdetail_Result> { }
}