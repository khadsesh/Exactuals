using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    [Route("api/[controller]")]
    public class SchedulingCalcMasterGLCodeController : PageController<SchedulingCalcMasterGLCodeEntity>
    {
        private readonly IBLSchedulingCalcMasterGLCode _BLLogicClass;

        public SchedulingCalcMasterGLCodeController(IBLSchedulingCalcMasterGLCode blSchedulingCalcMasterGLCode)
        {
            _BLLogicClass = blSchedulingCalcMasterGLCode;
        }
        protected override List<SchedulingCalcMasterGLCodeEntity> GridSearch(SchedulingCalcMasterGLCodeEntity searchModel, ExceptionMessage message)
        {

            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }
        protected override SchedulingCalcMasterGLCodeEntity GetRecordDetail(SchedulingCalcMasterGLCodeEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
        protected override void InternalUpdateNewDetails(SchedulingCalcMasterGLCodeEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
        protected override SchedulingCalcMasterGLCodeEntity InternalUpdateExistingDetails(SchedulingCalcMasterGLCodeEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
        protected override void InternalDeleteDetailsById(SchedulingCalcMasterGLCodeEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SchedulingCalcMasterGLCodeEntity> GetSchedulingCalcMasterGLCodeItemCode(SchedulingCalcMasterGLCodeEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            SchedulingCalcMasterGLCodeEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetUpdateSchedulingCalcMasterGLCodeItemCode(SearchContext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SchedulingCalcMasterGLCodeEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult SaveOutputGLCode([FromBody]SchedulingCalcMasterGLCodeEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    if (formData.Flag == ActionFlags.Add)
                        _BLLogicClass.SchedulingCalcMasterGLCodeAddGLItemCode(formData, message);
                    else
                        _BLLogicClass.SchedulingCalcMasterGLCodeUpdateGLItemCode(formData, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = formData.Flag == ActionFlags.Add ? BusinessUtilities.msgRecordCreatedSuccessfully : (formData.Flag == ActionFlags.Update || formData.Flag == ActionFlags.ReActivate) ? BusinessUtilities.msgRecordUpdatedSuccessfully : BusinessUtilities.msgInsertUpdateCompleted;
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