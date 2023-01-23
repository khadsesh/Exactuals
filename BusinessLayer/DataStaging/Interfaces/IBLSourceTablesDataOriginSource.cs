using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesDataOriginSource
    {
        List<SourceTablesDataOriginSourceEntity> GetRecordList(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message);
        SourceTablesDataOriginSourceEntity GetRecordDetail(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message);
        void Add(SourceTablesDataOriginSourceEntity sourceTablesDataOriginSourceEntity, ExceptionMessage message);
        SourceTablesDataOriginSourceEntity Update(SourceTablesDataOriginSourceEntity sourceTablesDataOriginSourceEntity, ExceptionMessage message);        
        void Delete(SourceTablesDataOriginSourceEntity entity, ExceptionMessage message);
    }
}