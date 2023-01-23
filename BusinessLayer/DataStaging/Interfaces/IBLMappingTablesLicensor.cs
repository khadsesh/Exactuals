using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesLicensor
    {
        List<MappingTablesLicensorEntity> GetRecordList(MappingTablesLicensorEntity searchContext, ExceptionMessage message);
        MappingTablesLicensorEntity GetRecordDetail(MappingTablesLicensorEntity searchContext, ExceptionMessage message);
        void Add(MappingTablesLicensorEntity entity, ExceptionMessage message);
        MappingTablesLicensorEntity Update(MappingTablesLicensorEntity dataStagingConsoleEntity, ExceptionMessage message);
    }
}