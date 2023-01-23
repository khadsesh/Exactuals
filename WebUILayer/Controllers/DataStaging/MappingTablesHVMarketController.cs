using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
   
    public class MappingTablesHVMarketController : PageController<MappingTablesHVMarketEntity>
    {
        private readonly IBLMappingTablesHVMarket _BLLogicClass;

        public MappingTablesHVMarketController(IBLMappingTablesHVMarket blMappingTablesHVMarket)
        {
            _BLLogicClass = blMappingTablesHVMarket;
        }

        protected override List<MappingTablesHVMarketEntity> GridSearch(MappingTablesHVMarketEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override MappingTablesHVMarketEntity GetRecordDetail(MappingTablesHVMarketEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override MappingTablesHVMarketEntity InternalUpdateExistingDetails(MappingTablesHVMarketEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}