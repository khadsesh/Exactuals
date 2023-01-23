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
    public class FinancialTblsCurrencyRateController : PageController<FinancialTblsCurrencyRateEntity>
    {
        private readonly IBLFinancialTblsCurrencyRate _BLLogicClass;

        public FinancialTblsCurrencyRateController(IBLFinancialTblsCurrencyRate blFinancialTblsTerritoryCodes)
        {
            _BLLogicClass = blFinancialTblsTerritoryCodes;
        }

        protected override FinancialTblsCurrencyRateEntity GetRecordDetail(FinancialTblsCurrencyRateEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<FinancialTblsCurrencyRateEntity> GridSearch(FinancialTblsCurrencyRateEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpGet("[action]")]
        public MainViewModel<FinancialTblsCurrencyRateEntity> GetFinancialTablesCurrencyRates(FinancialTblsCurrencyRateEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetFinancialTablesCurrencyRates");
            List<FinancialTblsCurrencyRateEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetFinancialTablesCurrencyRates(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GetFinancialTablesCurrencyRates failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<FinancialTblsCurrencyRateEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<FinancialTblsCurrencyRateEntity> GetFinancialTablesCurrencyDetail(FinancialTblsCurrencyRateEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetFinancialTablesCurrencyRates");
            FinancialTblsCurrencyRateEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetFinancialTablesCurrencyDetail(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GetFinancialTablesCurrencyRates failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<FinancialTblsCurrencyRateEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<FinancialTblsNextTableEntity> GetNextDateInterval(FinancialTblsCurrencyRateEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetFinancialTablesCurrencyRates");
            FinancialTblsNextTableEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetNextDateInterval(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GetFinancialTablesCurrencyRates failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<FinancialTblsNextTableEntity>(result, message);

        }

        protected override FinancialTblsCurrencyRateEntity InternalUpdateExistingDetails(FinancialTblsCurrencyRateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateFinancialTablesCurrencyRate(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(FinancialTblsCurrencyRateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddFinancialTablesCurrencyRate(newEntity, message);
        }
    }
}
