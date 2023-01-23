using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class MappingTablesLabelController : PageController<MappingTablesLabelEntity>
    {
        private readonly IBLMappingTablesLabel _BLLogicClass;

        public MappingTablesLabelController(IBLMappingTablesLabel blMappingTablesLabel)
        {
            _BLLogicClass = blMappingTablesLabel;
        }

        protected override List<MappingTablesLabelEntity> GridSearch(MappingTablesLabelEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override MappingTablesLabelEntity GetRecordDetail(MappingTablesLabelEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesLabelEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override MappingTablesLabelEntity InternalUpdateExistingDetails(MappingTablesLabelEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}