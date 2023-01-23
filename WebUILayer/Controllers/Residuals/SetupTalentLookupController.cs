using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{

    #region Pymt Holds
    public class SetupTalentLookupPymtHoldsController : PageController<SetupTalentLookupPymtHoldsEntity>
    {
        private readonly IBLSetupTalentLookupPymtHolds _BLLogicClass;

        public SetupTalentLookupPymtHoldsController(IBLSetupTalentLookupPymtHolds bLSetupTalentLookupPymtHolds)
        {
            _BLLogicClass = bLSetupTalentLookupPymtHolds;
        }

        protected override List<SetupTalentLookupPymtHoldsEntity> GridSearch(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentLookupPymtHoldsEntity GetRecordDetail(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }
    }
    #endregion

    #region Product List
    public class SetupTalentLookupProductListController : PageController<SetupTalentLookupProductListEntity>
    {
        private readonly IBLSetupTalentLookupProductList _BLLogicClass;

        public SetupTalentLookupProductListController(IBLSetupTalentLookupProductList bLSetupTalentLookupProductList)
        {
            _BLLogicClass = bLSetupTalentLookupProductList;
        }

        protected override List<SetupTalentLookupProductListEntity> GridSearch(SetupTalentLookupProductListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentLookupProductListEntity GetRecordDetail(SetupTalentLookupProductListEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
    #endregion

    #region Product List Payee Update
    public class SetupTalentLookupProductListPayeeUpdateController : PageController<SetupTalentLookupProductListPayeeEntity>
    {
        private readonly IBLSetupTalentLookupProductListPayeeUpdate _BLLogicClass;

        public SetupTalentLookupProductListPayeeUpdateController(IBLSetupTalentLookupProductListPayeeUpdate bLSetupTalentLookupProductListPayeeUpdate)
        {
            _BLLogicClass = bLSetupTalentLookupProductListPayeeUpdate;
        }

        protected override List<SetupTalentLookupProductListPayeeEntity> GridSearch(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentLookupProductListPayeeEntity GetRecordDetail(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(SetupTalentLookupProductListPayeeEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupTalentLookupProductListPayeeEntity InternalUpdateExistingDetails(SetupTalentLookupProductListPayeeEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion
}