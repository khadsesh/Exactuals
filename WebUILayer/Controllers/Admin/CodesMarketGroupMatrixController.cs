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
    public class CodesMarketGroupMatrixController : PageController<CodesMarketGroupMatrixEntity>
    {
        private readonly IBLCodesMarketGroupMatrix _BLLogicClass;

        public CodesMarketGroupMatrixController(IBLCodesMarketGroupMatrix blCodesMarketGroup)
        {
            _BLLogicClass = blCodesMarketGroup;
        }

        protected override CodesMarketGroupMatrixEntity GetRecordDetail(CodesMarketGroupMatrixEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<CodesMarketGroupMatrixEntity> GridSearch(CodesMarketGroupMatrixEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(CodesMarketGroupMatrixEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddMarketGroupMatrix(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(CodesMarketGroupMatrixEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteMarketGroupMatrix(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesMarketGroupMatrixEntity> GetMarketMatrixParticipant(CodesMarketGroupMatrixEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketMatrixParticipant");
            List<CodesMarketGroupMatrixEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketMatrixParticipant(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market group matrix failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesMarketGroupMatrixEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<CodesMarketGroupMatrixEntity> GetMarketMatrixResidual(CodesMarketGroupMatrixEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketMatrixResidual");
            List<CodesMarketGroupMatrixEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketMatrixResidual(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market matrix failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesMarketGroupMatrixEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<CodesMarketListEntity> GetMarketCodeList(CodesMarketGroupMatrixEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketCodeList");
            List<CodesMarketListEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketCodeList(searchModel, message);
                for (int i = 0; i < result.Count; i++)
                    result[i].MyIndex = i;
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market code list failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesMarketListEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<CodesMarketGroupEntity> GetMarketGroupList(CodesMarketGroupMatrixEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketGroupList");
            List<CodesMarketGroupEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketGroupList(searchModel, message);
                for (int i = 0; i < result.Count; i++)
                    result[i].MyIndex = i;
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market group list failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesMarketGroupEntity>(result, message);
        }
    }
}
