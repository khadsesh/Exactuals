using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class CodesOtherItemController : PageController<CodesOtherItemEntity>
    {
        private readonly IBLCodesOtherItem _BLLogicClass;

        public CodesOtherItemController(IBLCodesOtherItem blCodesOtherItem)
        {
            _BLLogicClass = blCodesOtherItem;
        }

        public IActionResult Index()
        {
            return View();
        }
        protected override List<CodesOtherItemEntity> GridSearch(CodesOtherItemEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOtherItemCodeList(SearchContext, message);
        }

        protected override CodesOtherItemEntity GetRecordDetail(CodesOtherItemEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOtherItemCodeDetails(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(CodesOtherItemEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.NewOtherItemDetail(newEntity, message);
        }

        protected override CodesOtherItemEntity InternalUpdateExistingDetails(CodesOtherItemEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateOtherDetail(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(CodesOtherItemEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteOtherItemCode(deleteEntity, message);
        }

        [HttpPost("[action]")]
        public JsonResult NewUpdateExpression([FromBody]CodesOtherItemEntity updateEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterCodeOtherItem.NewUpdateExpression");
            try
            {
                SetUserIdentity(message);

                if (updateEntity.Flag == ActionFlags.Add)
                    _BLLogicClass.NewExpressionDetail(updateEntity, message);
                if (updateEntity.Flag == ActionFlags.Delete)
                    _BLLogicClass.DeleteExpressionDetail(updateEntity, message);
                else if (updateEntity.Flag == ActionFlags.Update)
                    _BLLogicClass.UpdateExpressionDetail(updateEntity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security user assign/remove Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);

            }

            return Json(message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesOtherItemEntity> GetExpressionIdDetails(CodesOtherItemEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterCodeOtherItem.GetExpressionIdDetails");
            CodesOtherItemEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetExpressionIdDetails(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "GetExpressionIdDetails failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesOtherItemEntity>(result, message);

        }
    }
}
