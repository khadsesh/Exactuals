using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class StakeHolderAddressController : PageController<StakeHolderCommonDetailEntity>
    {
        private readonly IBLStakeHolder _BLLogicClass;
        private readonly IBLStakeHolderAddress _BLStakeholderAddress;

        public StakeHolderAddressController(IBLStakeHolder blStakeHolder, IBLStakeHolderAddress BLStakeholderAddress)
        {
            _BLLogicClass = blStakeHolder;
            _BLStakeholderAddress = BLStakeholderAddress;
        }

        protected override List<StakeHolderCommonDetailEntity> GridSearch(StakeHolderCommonDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderAddressDetail(searchModel, message);
        }

        protected override StakeHolderCommonDetailEntity GetRecordDetail(StakeHolderCommonDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLStakeholderAddress.GetStakeHolderAddressDetail(searchModel, message);
        }

        protected override StakeHolderCommonDetailEntity InternalUpdateExistingDetails(StakeHolderCommonDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLStakeholderAddress.UpdateStakeholderAddressDetail(updatedEntity, message);
            return updatedEntity;
        }
        protected override void InternalUpdateNewDetails(StakeHolderCommonDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLStakeholderAddress.NewStakeholderAddressDetail(newEntity, message);
        }
        protected override void InternalDeleteDetailsById(StakeHolderCommonDetailEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLStakeholderAddress.DeleteStakeHolderThroughEntity(deleteEntity, message);
        }
    }
}
