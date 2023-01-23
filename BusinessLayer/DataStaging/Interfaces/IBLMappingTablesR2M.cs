using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesR2M
    {
        List<MappingTablesR2MEntity> GetRecordList(MappingTablesR2MEntity searchContext, ExceptionMessage message);
        MappingTablesR2MEntity GetRecordDetail(MappingTablesR2MEntity searchContext, ExceptionMessage message);
        void Add(MappingTablesR2MEntity addEntity, ExceptionMessage message);
        MappingTablesR2MEntity Update(MappingTablesR2MEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLMappingTablesR2MMaint
    {
        List<MappingTablesR2MMaintEntity> GetRecordList(MappingTablesR2MMaintEntity searchContext, ExceptionMessage message);
        MappingTablesR2MMaintEntity GetRecordDetail(MappingTablesR2MMaintEntity searchContext, ExceptionMessage message);
        void Add(MappingTablesR2MMaintEntity addEntity, ExceptionMessage message);
        MappingTablesR2MMaintEntity Update(MappingTablesR2MMaintEntity updateEntity, ExceptionMessage message);
        MappingTablesR2MMaintEntity Delete(MappingTablesR2MMaintEntity deleteEntity, ExceptionMessage message);
    }
}