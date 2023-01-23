using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingCalcMasterTerritoryRepository : IGenericSPRepository<SchedulingCalcMasterTerritoryDetailEntity, npc_sp_par_get_territoryListAll_Result> { }
    public interface ISchedulingCalcMasterTerritorySavedRepository: IGenericSPRepository<SchedulingCalcMasterSavedTerritoryEntity, npc_sp_stg_GetSavedTerritory_Result> { }
    public interface ISchedulingCalcMasterTerritoryAUDRepository : IGenericSPRepository<SchedulingCalcMasterTerritoryEntity, npc_sp_stg_SaveTerritory_Result> { }
}