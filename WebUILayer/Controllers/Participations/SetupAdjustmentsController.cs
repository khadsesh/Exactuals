using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class SetupAdjustmentsController : PageController<SetupAdjustmentsEntity>
    {
        private readonly IBLSetupAdjustments _BLLogicClass;

        public SetupAdjustmentsController(IBLSetupAdjustments blSetupAdjustments)
        {
            _BLLogicClass = blSetupAdjustments;
        }

        protected override List<SetupAdjustmentsEntity> GridSearch(SetupAdjustmentsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupAdjustmentsEntity GetRecordDetail(SetupAdjustmentsEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class SetupAdjustmentItemListController : PageController<SetupAdjustmentItemListEntity>
    {
        private readonly IBLSetupAdjustmentItemList _BLLogicClass;
        public SetupAdjustmentItemListController(IBLSetupAdjustmentItemList blSetupAdjustmentItemList)
        {
            _BLLogicClass = blSetupAdjustmentItemList;
        }

        protected override List<SetupAdjustmentItemListEntity> GridSearch(SetupAdjustmentItemListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupAdjustmentItemListEntity GetRecordDetail(SetupAdjustmentItemListEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}
