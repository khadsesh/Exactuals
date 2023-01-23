using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesLicensorRepository : IGenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_getmap_ProfitCenterlst_Result> { }
    public interface IMappingTablesLicensorDetailRepository : IGenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_getmap_ProfitCentertdetail_Result> { }
    public interface IMappingTablesLicensorAUDRepository : IGenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_updmap_ProfitCenterdetail_Result> { }
}