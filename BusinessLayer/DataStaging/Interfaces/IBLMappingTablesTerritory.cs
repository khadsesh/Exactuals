using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesTerritory
    {
        List<MappingTablesTerritoryEntity> GetRecordList(MappingTablesTerritoryEntity SearchContext, ExceptionMessage message);
        MappingTablesTerritoryEntity GetRecordDetail(MappingTablesTerritoryEntity SearchContext, ExceptionMessage message);
        void Add(MappingTablesTerritoryEntity entity, ExceptionMessage message);
        MappingTablesTerritoryEntity Update(MappingTablesTerritoryEntity entity, ExceptionMessage message);
    }

    public interface IBLMappingTablesTerritoryMaintenance
    {
        List<MappingTablesTerritoryMaintenanceEntity> GetRecordList(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message);
        MappingTablesTerritoryMaintenanceEntity GetRecordDetail(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message);
        void Add(MappingTablesTerritoryMaintenanceEntity entity, ExceptionMessage message);
        MappingTablesTerritoryMaintenanceEntity Update(MappingTablesTerritoryMaintenanceEntity entity, ExceptionMessage message);
        void Delete(MappingTablesTerritoryMaintenanceEntity deleteEntity, ExceptionMessage message);
    }
}