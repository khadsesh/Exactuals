using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesLabel
    {
        List<MappingTablesLabelEntity> GetRecordList(MappingTablesLabelEntity SearchContext, ExceptionMessage message);
        MappingTablesLabelEntity GetRecordDetail(MappingTablesLabelEntity SearchContext, ExceptionMessage message);
        void Add(MappingTablesLabelEntity addEntity, ExceptionMessage message);
        MappingTablesLabelEntity Update(MappingTablesLabelEntity updateEntity, ExceptionMessage message);
    }
}