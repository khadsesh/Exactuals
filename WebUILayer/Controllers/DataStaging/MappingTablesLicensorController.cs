using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class MappingTablesLicensorController : PageController<MappingTablesLicensorEntity>
    {
        private readonly IBLMappingTablesLicensor _BLLogicClass;

        public MappingTablesLicensorController(IBLMappingTablesLicensor blMappingTablesLicensor)
        {
            _BLLogicClass = blMappingTablesLicensor;
        }

        protected override List<MappingTablesLicensorEntity> GridSearch(MappingTablesLicensorEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override MappingTablesLicensorEntity GetRecordDetail(MappingTablesLicensorEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override MappingTablesLicensorEntity InternalUpdateExistingDetails(MappingTablesLicensorEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesLicensorEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }
}
