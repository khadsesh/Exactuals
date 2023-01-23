using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SourceTablesDataOriginSourceController : PageController<SourceTablesDataOriginSourceEntity>
    {
        private readonly IBLSourceTablesDataOriginSource _BLLogicClass;

        public SourceTablesDataOriginSourceController(IBLSourceTablesDataOriginSource blSourceTablesDataOriginSource)
        {
            _BLLogicClass = blSourceTablesDataOriginSource;
        }

        protected override SourceTablesDataOriginSourceEntity GetRecordDetail(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override List<SourceTablesDataOriginSourceEntity> GridSearch(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(SourceTablesDataOriginSourceEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesDataOriginSourceEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SourceTablesDataOriginSourceEntity InternalUpdateExistingDetails(SourceTablesDataOriginSourceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}
