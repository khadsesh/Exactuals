using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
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
    public class FinancialGLCodesController : PageController<FinancialGLCodesEntity>
    {

        private readonly IBLFinancialGLCodes _BLLogicClass;

        public FinancialGLCodesController(IBLFinancialGLCodes blFinancialGLCodes)
        {
            _BLLogicClass = blFinancialGLCodes;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<FinancialGLCodesEntity> GridSearch(FinancialGLCodesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialGLCodesItem(SearchContext, message);
        }

        protected override FinancialGLCodesEntity GetRecordDetail(FinancialGLCodesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialGLCodesDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(FinancialGLCodesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddFinancialGLCodes(newEntity, message);
        }
        protected override FinancialGLCodesEntity InternalUpdateExistingDetails(FinancialGLCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateFinancialGLCodes(updatedEntity, message);
            return updatedEntity;
        }

        [HttpGet("[action]")]
        public MainViewModel<FinancialGLUpdateCodesEntity> GetFinancialGLUpdateGLCodesItem(FinancialGLCodesEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterFinancialTblGLCodeController.GetFinancialGLUpdateGLCodesItem");
            List<FinancialGLUpdateCodesEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetFinancialGLUpdateGLCodesItem(searchModel,message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GL Item Code assign/remove Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<FinancialGLUpdateCodesEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateFinancialUpdateGLCodes([FromBody]FinancialGLCodesEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter AdminPageController.InsertUpdateDetails");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateFinancialUpdateGLCodes(formData, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }
    }
}
