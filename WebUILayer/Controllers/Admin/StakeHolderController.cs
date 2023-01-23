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
    public class StakeHolderController : PageController<StakeHolderEntity>
    {
        private readonly IBLStakeHolder _BLLogicClass;

        public StakeHolderController(IBLStakeHolder blProductDetail)
        {
            _BLLogicClass = blProductDetail;
        }

        protected override StakeHolderEntity GetRecordDetail(StakeHolderEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderDetail(searchModel, message);
        }

        protected override List<StakeHolderEntity> GridSearch(StakeHolderEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchStakeHolder(searchModel, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderEntity> GetVendorDetails(StakeHolderEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.LoadSecurityUserAssign");
            List<StakeHolderEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetVendorDetails(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get vendor details failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderEntity>(result, message);
        }

        protected override StakeHolderEntity InternalUpdateExistingDetails(StakeHolderEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateStakeHolderDetail(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalUpdateNewDetails(StakeHolderEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddStakeHolderDetail(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(StakeHolderEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteStakeHolder(deleteEntity, message);
        }
    }
}
