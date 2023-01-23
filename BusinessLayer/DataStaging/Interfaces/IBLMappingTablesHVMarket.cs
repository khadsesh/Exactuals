using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesHVMarket
    {
        List<MappingTablesHVMarketEntity> GetRecordList(MappingTablesHVMarketEntity SearchContext, ExceptionMessage message);
        MappingTablesHVMarketEntity GetRecordDetail(MappingTablesHVMarketEntity searchContext, ExceptionMessage message);
        MappingTablesHVMarketEntity Update(MappingTablesHVMarketEntity mappingTablesHVMarketEntity, ExceptionMessage message);
    }
}