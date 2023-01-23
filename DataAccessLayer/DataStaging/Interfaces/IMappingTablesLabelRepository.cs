using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IMappingTablesLabelRepository : IGenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_getmap_labellst_Result> { }
    public interface IMappingTablesLabelDetailRepository : IGenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_getmap_labeldtl_Result> { }
    public interface IMappingTablesLabelAUDRepository : IGenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_updmap_labeldetail_Result> { }
}
