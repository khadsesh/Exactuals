using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class MappingTablesCustomerController : PageController<MappingTablesCustomerEntity>
    {
        private readonly IBLMappingTablesCustomer _BLLogicClass;

        public MappingTablesCustomerController(IBLMappingTablesCustomer blMappingTablesCustomer)
        {
            _BLLogicClass = blMappingTablesCustomer;
        }

        protected override List<MappingTablesCustomerEntity> GridSearch(MappingTablesCustomerEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override MappingTablesCustomerEntity GetRecordDetail(MappingTablesCustomerEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override MappingTablesCustomerEntity InternalUpdateExistingDetails(MappingTablesCustomerEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesCustomerEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }
}