using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class PaymentLetterTemplatesController : PageController<PaymentLetterTemplatesEntity>
    {
        private readonly IBLPaymentLetterTemplates _BLLogicClass;
        private readonly IBLAutocomplete _BLAutoComLogicClass;

        public PaymentLetterTemplatesController(IBLPaymentLetterTemplates blPaymentLetterTemplates, IBLAutocomplete blAutoComLogicClass)
        {
            _BLLogicClass = blPaymentLetterTemplates;
            _BLAutoComLogicClass = blAutoComLogicClass;
        }

        protected override List<PaymentLetterTemplatesEntity> GridSearch(PaymentLetterTemplatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override PaymentLetterTemplatesEntity GetRecordDetail(PaymentLetterTemplatesEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override PaymentLetterTemplatesEntity InternalUpdateExistingDetails(PaymentLetterTemplatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(PaymentLetterTemplatesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(PaymentLetterTemplatesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<PymtPreviewEntity> GetLetterPreview(PymtPreviewEntity SearchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<PymtPreviewEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetLetterPreview(SearchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Get Letter Preview Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<PymtPreviewEntity>(result, message);
        }
    }

    public class PymtListClausesController : PageController<PymtListClausesEntity>
    {
        private readonly IBLPymtListClauses _BLLogicClass;

        public PymtListClausesController(IBLPymtListClauses blPaymentLetterTemplatesListClauses)
        {
            _BLLogicClass = blPaymentLetterTemplatesListClauses;
        }

        protected override List<PymtListClausesEntity> GridSearch(PymtListClausesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override PymtListClausesEntity GetRecordDetail(PymtListClausesEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(PymtListClausesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(PymtListClausesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<PymtListClausesEntity> GetClausesRecordList(PymtListClausesEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterPymtListClausesController.GetClausesRecordList");
            List<PymtListClausesEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetClausesRecordList(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Clauses Record List Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<PymtListClausesEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult Resequence([FromBody]PymtListClausesEntity updatedEntity)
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

    public class PymtMaintainClausesController : PageController<PymtMaintainClausesEntity>
    {
        private readonly IBLPymtMaintainClauses _BLLogicClass;

        public PymtMaintainClausesController(IBLPymtMaintainClauses blPaymentLetterTemplatesMaintainClauses)
        {
            _BLLogicClass = blPaymentLetterTemplatesMaintainClauses;
        }

        protected override List<PymtMaintainClausesEntity> GridSearch(PymtMaintainClausesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override PymtMaintainClausesEntity GetRecordDetail(PymtMaintainClausesEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override PymtMaintainClausesEntity InternalUpdateExistingDetails(PymtMaintainClausesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(PymtMaintainClausesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(PymtMaintainClausesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}