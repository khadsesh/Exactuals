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
    public class FinancialInterestRateController : PageController<InterestRateEntity>
    {
      
        private readonly IBLFinancialInterestRate _blInterestRate;

        public FinancialInterestRateController(IBLFinancialInterestRate blFinancialInterestRate)
        {
            _blInterestRate = blFinancialInterestRate;
        }
        protected override InterestRateEntity GetRecordDetail(InterestRateEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _blInterestRate.GetInterestRateDetail(searchModel, message);
        }

        protected override List<InterestRateEntity> GridSearch(InterestRateEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<InterestRateEntity> objInterestData = _blInterestRate.SearchInterestRate(searchModel, message);
            return objInterestData.Count > 0 ? objInterestData : new List<InterestRateEntity>();
        }
        protected override void InternalUpdateNewDetails(InterestRateEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _blInterestRate.AddInterestRateDetail(newEntity, message);
        }
        protected override InterestRateEntity InternalUpdateExistingDetails(InterestRateEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _blInterestRate.UpdateInterestRateDetail(updatedEntity, message);
            return updatedEntity;
        }
        [HttpGet("[action]")]
        public MainViewModel<InterestRateEntity> GetFinancialInterestRateNextDay(InterestRateEntity searchcontext)
        {
            var message = new ExceptionMessage("Enter GetFinancialInterestRateNextDay");
            InterestRateEntity result = new InterestRateEntity();
            try
            {
                SetUserIdentity(message);
                result = _blInterestRate.GetFinancialInterestRateNextDay(searchcontext, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<InterestRateEntity>(result, message);
        }
        [HttpGet("[action]")]
        public MainViewModel<InterestRateEntity> GetFinancialInterestRateNextDayEdit(InterestRateEntity searchcontext)
        {
            var message = new ExceptionMessage("Enter GetFinancialInterestRateNextDayEdit");
            InterestRateEntity result = new InterestRateEntity();
            try
            {
                SetUserIdentity(message);
                result = _blInterestRate.GetFinancialInterestRateNextDayEdit(searchcontext, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<InterestRateEntity>(result, message);
        }

    }
}
