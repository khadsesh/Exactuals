using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class SetupStatusController : GridController<SetupStatusEntity, SetupStatusGridModel>
    {
        private readonly IBLSetupStatus _BLLogicClass;

        public SetupStatusController(IBLSetupStatus bLSetupStatus)
        {
            _BLLogicClass = bLSetupStatus;
        }

        protected override List<SetupStatusGridModel> GridSearch(SetupStatusEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupStatusEntity GetRecordDetail(SetupStatusEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupStatusEntity InternalUpdateExistingDetails(SetupStatusEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}