using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesTerritoryFeederSystemRepository : IGenericSPRepository<MappingTablesTerritoryMappingEntity, npc_sp_stg_getmap_othterrlst_Result> { }
    public interface IMappingTablesTerritoryRepository : IGenericSPRepository<MappingTablesTerritoryMappingEntity, npc_sp_stg_getmap_eraterrlst_Result> { }
    public interface IMappingTablesTerritoryDetailRepository : IGenericSPRepository<MappingTablesTerritoryDetailEntity, npc_sp_stg_getmap_terrdetail_Result> { }
    public interface IMappingTablesTerritoryAUDRepository : IGenericSPRepository<MappingTablesTerritoryEntity, npc_sp_stg_updmap_terrdetail_Result> { }

    public interface IMappingTablesTerritoryMaintenanceRepository : IGenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_getmap_terr_maintenancelst_Result> { }
    public interface IMappingTablesTerritoryMaintenanceDetailRepository : IGenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_getmap_terr_maintenancedtl_Result> { }
    public interface IMappingTablesTerritoryMaintenanceAUDRepository : IGenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_updmap_terr_maintenancedtl_Result> { }
}