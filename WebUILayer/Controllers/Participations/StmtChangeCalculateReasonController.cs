using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Participations.DBEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class StmtChangeCalculateReasonController : PageController<StmtChangeCalculateReasonEntity>
    {
        private readonly IBLStmtChangeCalculateReason _BLLogicClass;

        public StmtChangeCalculateReasonController(IBLStmtChangeCalculateReason blStmtsChangeCalculateReason)
        {
            _BLLogicClass = blStmtsChangeCalculateReason;
        }

        protected override StmtChangeCalculateReasonEntity GetRecordDetail(StmtChangeCalculateReasonEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<StmtChangeCalculateReasonEntity> GridSearch(StmtChangeCalculateReasonEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtChangeCalculateReasonEntity InternalUpdateExistingDetails(StmtChangeCalculateReasonEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StmtChangeCalculateReasonValidateContractGroupEntity> ValidateContractGroup(StmtChangeCalculateReasonValidateContractGroupEntity searchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);

            StmtChangeCalculateReasonValidateContractGroupEntity result = null;

            if (SessionNotValid())
            {
                SessionExpired(message);
            }
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.ValidateContractGroup(searchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "ValidateContractGroup Failed" + ex.Message;

                    if (message.UserMessages.Count == 0)
                    {
                        message.LastUserMessage = GenericSessionErrorMsg;
                    }

                    Log(ex);
                }
            }

            return new MainViewModel<StmtChangeCalculateReasonValidateContractGroupEntity>(result, message);
        }


        [HttpPost("[action]")]
        public JsonResult RollbackContractGroup([FromBody] StmtChangeCalculateReasonValidateContractGroupEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);

            try
            {
                SetUserIdentity(message);
                _BLLogicClass.RollbackContractGroup(formData, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                    {
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                    }
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;

                if (message.UserMessages.Count == 0)
                {
                    message.LastUserMessage = GenericSessionErrorMsg;
                }

                Log(ex);
            }

            return Json(message);
        }

    }
}
