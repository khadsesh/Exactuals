using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class StakeHolderEmailController : PageController<StakeHolderEmailEntity>
    {
        private readonly IBLStakeholderEmail _BLLogicClass;

        public StakeHolderEmailController(IBLStakeholderEmail blStakeHolderEmail)
        {
            _BLLogicClass = blStakeHolderEmail;
        }

        protected override List<StakeHolderEmailEntity> GridSearch(StakeHolderEmailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderEmails(searchModel, message);
        }

        protected override StakeHolderEmailEntity GetRecordDetail(StakeHolderEmailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderEmailDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(StakeHolderEmailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddStakeHolderEmailDetail(newEntity, message);
        }

        protected override StakeHolderEmailEntity InternalUpdateExistingDetails(StakeHolderEmailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateStakeHolderEmailDetail(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(StakeHolderEmailEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteStakeHolderEmailThroughEntity(deleteEntity, message);
        }
    }
}
