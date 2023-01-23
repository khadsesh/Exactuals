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
    public class StakeHolderOnHoldController : GridController<StakeHolderOnHoldEntity, StakeHolderOnHoldGridModel>
    {
        private readonly IBLStakeHolderOnHold _blStakeHolderOnHold;

        public StakeHolderOnHoldController(IBLStakeHolderOnHold blStakeHolderOnHold)
        {
            _blStakeHolderOnHold = blStakeHolderOnHold;
        }

        protected override StakeHolderOnHoldEntity GetRecordDetail(StakeHolderOnHoldEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _blStakeHolderOnHold.GetStakeHolderOnHoldDetails(searchModel, message);
        }

        protected override List<StakeHolderOnHoldGridModel> GridSearch(StakeHolderOnHoldEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _blStakeHolderOnHold.GetStakeHolderOnHoldHistory(searchModel, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderOnHoldActiveDates> GetStakeHolderActiveDates(StakeHolderOnHoldEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.GetStakeHolderActiveDates");
            StakeHolderOnHoldActiveDates result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.GetStakeHolderActiveDates(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "StakeHolderOnHold ActiveDates failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<StakeHolderOnHoldActiveDates>(result, message);

        }

        protected override void InternalUpdateNewDetails(StakeHolderOnHoldEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _blStakeHolderOnHold.AddStakeHolderOnHoldDetail(newEntity, message);
        }

        protected override StakeHolderOnHoldEntity InternalUpdateExistingDetails(StakeHolderOnHoldEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _blStakeHolderOnHold.UpdateStakeHolderOnHoldDetail(updatedEntity, message);
            return updatedEntity;
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderExtendNextPeriodEnd> GetStakeHolderOnHoldExtendNextPeriodEndDates(StakeHolderOnHoldEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.GetStakeHolderOnHoldExtendNextPeriodEndDates");
            StakeHolderExtendNextPeriodEnd result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.GetStakeHolderOnHoldExtendNextPeriodEndDates(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "StakeHolderOnHold OnHold Extend NextPeriodEndDate failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderExtendNextPeriodEnd>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderOnHoldDetails> GetStakeHolderOnHoldExtendDetails(StakeHolderOnHoldEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.GetStakeHolderOnHoldExtendDetails");
            List<StakeHolderOnHoldDetails> result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.GetStakeHolderOnHoldExtendDetails(entity, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get StakeHolder OnHold Extend Details failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<StakeHolderOnHoldDetails>(result, message);

        }

        [HttpPost("[action]")]
        public MainViewModel<StakeHolderOnHoldEntity> UpdateOnHoldExtendDetail([FromBody]StakeHolderOnHoldEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.UpdateOnHoldExtendDetail");
            StakeHolderOnHoldEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.UpdateOnHoldExtendDetail(updatedEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Updated Successfully.";
                }

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "UpdateOnHoldExtendDetail failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderOnHoldEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderOnHoldDetails> GetStakeHolderOnHoldReleaseDetails(StakeHolderOnHoldEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter StakeHolderOnHoldController.GetStakeHolderOnHoldReleaseDetails");
            var searchContextList = new StakeHolderOnHoldDetails();
            try
            {
                SetUserIdentity(message);
                searchContextList = _blStakeHolderOnHold.GetStakeHolderOnHoldReleaseDetails(SearchContext, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderOnHoldDetails>(searchContextList, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderOnHoldDetails> GetStakeHolderReleaseDetailsList(StakeHolderOnHoldEntity searchcontext)
        {
            var message = new ExceptionMessage("Enter StakeHolderOnHoldController.GetStakeHolderReleaseDetailsList");
            var results = new List<StakeHolderOnHoldDetails>();
            try
            {
                SetUserIdentity(message);
                results = _blStakeHolderOnHold.GetStakeHolderReleaseDetailsList(searchcontext, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderOnHoldDetails>(results, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<StakeHolderOnHoldEntity> UpdateOnHoldReleaseDetail([FromBody]StakeHolderOnHoldEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.UpdateOnHoldReleaseDetail");
            StakeHolderOnHoldEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.UpdateOnHoldReleaseDetail(updatedEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Updated Successfully.";
                }

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "UpdateOnHoldReleaseDetail failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderOnHoldEntity>(result, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<StakeHolderOnHoldEntity> UpdateOnHoldReinstateDetail([FromBody]StakeHolderOnHoldEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage("Enter StakeHolderOnHoldController.UpdateOnHoldReinstateDetail");
            StakeHolderOnHoldEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _blStakeHolderOnHold.UpdateOnHoldReinstateDetail(updatedEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Updated Successfully.";
                }

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "UpdateOnHoldReinstateDetail failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<StakeHolderOnHoldEntity>(result, message);
        }
    }
}
