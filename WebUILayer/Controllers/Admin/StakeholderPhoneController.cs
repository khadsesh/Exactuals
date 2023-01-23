using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class StakeHolderPhoneController : PageController<StakeholderPhoneEntity>
    {
        private readonly IBLStakeholderPhone _BLStakeholderPhone;

        public StakeHolderPhoneController(IBLStakeholderPhone BLStakeholderPhone)
        {
            _BLStakeholderPhone = BLStakeholderPhone;
        }

        protected override List<StakeholderPhoneEntity> GridSearch(StakeholderPhoneEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLStakeholderPhone.GetStakeHolderCommonDetail(searchModel, message);
        }

        protected override StakeholderPhoneEntity GetRecordDetail(StakeholderPhoneEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLStakeholderPhone.GetStakeholderPhoneDetails(searchModel, message);
        }

        protected override StakeholderPhoneEntity InternalUpdateExistingDetails(StakeholderPhoneEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLStakeholderPhone.UpdateStakeholderPhoneDetail(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(StakeholderPhoneEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLStakeholderPhone.NewStakeholderPhoneDetail(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(StakeholderPhoneEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLStakeholderPhone.DeleteStakeHolderPhoneThroughEntity(deleteEntity, message);
        }
    }
}
