using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class ProcessPymtController : GridController<ProcessPymtEntity, ProcessPymtGridModel>
    {
        private readonly IBLProcessPymt _BLLogicClass;

        public ProcessPymtController(IBLProcessPymt blProcessPayments)
        {
            _BLLogicClass = blProcessPayments;
        }

        protected override List<ProcessPymtGridModel> GridSearch(ProcessPymtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<ProcessPymtGridModel> objData = _BLLogicClass.GetRecordList(searchContext, message);
            RowsLimit = objData.Count;
            return objData;
        }

        protected override ProcessPymtEntity GetRecordDetail(ProcessPymtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<ProcessPymtEntity> UpdatePymtStatus([FromBody]ProcessPymtEntity searchModel)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            ProcessPymtEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.UpdatePymtStatus(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "UpdatePymtStatus Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<ProcessPymtEntity>(result, message);
        }
    }
}