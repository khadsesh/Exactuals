using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class SetupFootnotesController : PageController<SetupFootnotesEntity>
    {
        private readonly IBLSetupFootnotes _BLLogicClass;

        public SetupFootnotesController(IBLSetupFootnotes blSetupFootnotes)
        {
            _BLLogicClass = blSetupFootnotes;
        }

        protected override List<SetupFootnotesEntity> GridSearch(SetupFootnotesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupFootnotesEntity GetRecordDetail(SetupFootnotesEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(SetupFootnotesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupFootnotesEntity InternalUpdateExistingDetails(SetupFootnotesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupFootnotesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpPost("[action]")]
        public JsonResult Resequence([FromBody]SetupFootnotesEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.Resequence(updatedEntity, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = BusinessLayer.Common.BusinessUtilities.msgRecordUpdatedSuccessfully;
                    }
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return Json(message);
        }
    }
}