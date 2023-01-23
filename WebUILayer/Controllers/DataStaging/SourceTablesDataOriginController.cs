using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SourceTablesDataOriginController : PageController<SourceTablesDataOriginEntity>
    {
        private readonly IBLSourceTablesDataOrigin _BLLogicClass;

        public SourceTablesDataOriginController(IBLSourceTablesDataOrigin blSourceTablesDataOrigin)
        {
            _BLLogicClass = blSourceTablesDataOrigin;
        }

        protected override List<SourceTablesDataOriginEntity> GridSearch(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SourceTablesDataOriginEntity GetRecordDetail(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesDataOriginEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SourceTablesDataOriginEntity InternalUpdateExistingDetails(SourceTablesDataOriginEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SourceTablesDataOriginEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}