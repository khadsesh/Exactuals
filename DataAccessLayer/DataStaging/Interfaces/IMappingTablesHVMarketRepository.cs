using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesHVMarketRepository : IGenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_getmap_HvMarketMaplst_Result> { }
    public interface IMappingTablesHVMarketDetailRepository : IGenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_getmap_HvMarketMapdtl_Result> { }
    public interface IMappingTablesHVMarketAUDRepository : IGenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_updmap_HvMarketMapdetail_Result> { }
}
