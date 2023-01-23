using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesCustomerRepository : IGenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_getmap_custlst_Result> { }
    public interface IMappingTablesCustomerDetailRepository : IGenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_getmap_custdetail_Result> { }
    public interface IMappingTablesCustomerAUDRepository : IGenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_updmap_custdetail_Result> { }
}