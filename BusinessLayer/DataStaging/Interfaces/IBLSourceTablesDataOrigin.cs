using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesDataOrigin
    {
        List<SourceTablesDataOriginEntity> GetRecordList(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message);
        SourceTablesDataOriginEntity GetRecordDetail(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message);
        void Add(SourceTablesDataOriginEntity addEntity, ExceptionMessage message);
        SourceTablesDataOriginEntity Update(SourceTablesDataOriginEntity updateEntity, ExceptionMessage message);        
        void Delete(SourceTablesDataOriginEntity deleteEntity, ExceptionMessage message);
    }
}