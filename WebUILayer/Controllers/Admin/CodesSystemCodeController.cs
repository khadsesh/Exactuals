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
    public class CodesSystemCodeController : PageController<CodesSystemCodeEntity>
    {
        private readonly IBLCodesSystemCode _BLLogicClass;

        public CodesSystemCodeController(IBLCodesSystemCode blSystemCode)
        {
            _BLLogicClass = blSystemCode;
        }

        protected override CodesSystemCodeEntity GetRecordDetail(CodesSystemCodeEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<CodesSystemCodeEntity> GridSearch(CodesSystemCodeEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override CodesSystemCodeEntity InternalUpdateExistingDetails(CodesSystemCodeEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateSystemCodeDetail(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(CodesSystemCodeEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddSystemCodeDetail(newEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesSystemCodeEntity> GetMarketCodeTypeAll(CodesSystemCodeEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterCodesSystemCodeController.GetMarketCodeTypeAll");
            List<CodesSystemCodeEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketCodeTypeAll(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market Code Type failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesSystemCodeEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<CodesSystemCodeEntity> GetMarketSystemCode(CodesSystemCodeEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterCodesSystemCodeController.GetMarketSystemCode");
            List<CodesSystemCodeEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketSystemCode(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market Code Type failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<CodesSystemCodeEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesSystemCodeEntity> GetMarketSystemCodeDetail(CodesSystemCodeEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterCodesSystemCodeController.GetMarketSystemCodeDetail");
            CodesSystemCodeEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketSystemCodeDetail(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market System Code Detail failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<CodesSystemCodeEntity>(result, message);
        }
    }
}
