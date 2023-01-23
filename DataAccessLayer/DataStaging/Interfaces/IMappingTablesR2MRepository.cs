using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesR2MRepository : IGenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_getmap_r2mlst_Result> { }
    public interface IMappingTablesR2MDetailRepository : IGenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_getmap_r2mdetail_Result> { }
    public interface IMappingTablesR2MAUDRepository : IGenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_updmap_r2mdetail_Result> { }
    public interface IMappingTablesR2MMaintRepository : IGenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_getmap_r2m_maintenancelst_Result> { }
    public interface IMappingTablesR2MMaintDetailRepository : IGenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_getmap_r2m_maintenancedtl_Result> { }
    public interface IMappingTablesR2MMaintAUDRepository : IGenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_updmap_r2m_maintenancedtl_Result> { }
}