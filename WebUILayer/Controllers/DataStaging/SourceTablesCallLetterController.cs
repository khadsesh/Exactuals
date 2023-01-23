using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SourceTablesCallLetterController : PageController<SourceTablesCallLetterEntity>
    {
        private readonly IBLSourceTablesCallLetter _BLLogicClass;

        public SourceTablesCallLetterController(IBLSourceTablesCallLetter blSourceTablesCallLetter)
        {
            _BLLogicClass = blSourceTablesCallLetter;
        }

        protected override List<SourceTablesCallLetterEntity> GridSearch(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SourceTablesCallLetterEntity GetRecordDetail(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesCallLetterEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SourceTablesCallLetterEntity InternalUpdateExistingDetails(SourceTablesCallLetterEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}