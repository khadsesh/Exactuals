using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingCalcMasterTerritory
    {
        List<SchedulingCalcMasterTerritoryDetailEntity> GetTerritoryList(SchedulingCalcMasterTerritoryDetailEntity SearchContext, ExceptionMessage message);
        SchedulingCalcMasterTerritoryEntity Update(SchedulingCalcMasterTerritoryEntity entity, ExceptionMessage message);
        List<SchedulingCalcMasterSavedTerritoryEntity> GetSavedTerritoryList(SchedulingCalcMasterSavedTerritoryEntity schedulingCalcMasterTerritoryEntity, ExceptionMessage message);
    }
}