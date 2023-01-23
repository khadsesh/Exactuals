using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesCallLetter
    {
        List<SourceTablesCallLetterEntity> GetRecordList(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message);
        SourceTablesCallLetterEntity GetRecordDetail(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message);
        void Add(SourceTablesCallLetterEntity entity, ExceptionMessage message);
        SourceTablesCallLetterEntity Update(SourceTablesCallLetterEntity entity, ExceptionMessage message);
    }
}