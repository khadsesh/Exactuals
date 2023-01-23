using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class AutomatedStmtReviewController : GridController<AutomatedStmtReviewRulesEntity, AutomatedStmtReviewRulesGridModel>
    {
        private readonly IBLAutomatedStmtReview _bLAutomatedStmtReview;

        public AutomatedStmtReviewController(IBLAutomatedStmtReview bLAutomatedStmtReview)
        {
            _bLAutomatedStmtReview = bLAutomatedStmtReview;
        }

        protected override List<AutomatedStmtReviewRulesGridModel> GridSearch(AutomatedStmtReviewRulesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReview.GetRecordList(SearchContext, message);
        }

        protected override AutomatedStmtReviewRulesEntity GetRecordDetail(AutomatedStmtReviewRulesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReview.GetRecordDetail(SearchContext, message);
        }

        protected override AutomatedStmtReviewRulesEntity InternalUpdateExistingDetails(AutomatedStmtReviewRulesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReview.Update(updatedEntity, message);

            return updatedEntity;
        }
    }

    public class AutomatedStmtReviewExceptionController : GridController<AutomatedStmtReviewExceptionEntity, AutomatedStmtReviewExceptionGridModel>
    {
        private readonly IBLAutomatedStmtReviewException _bLAutomatedStmtReviewException;

        public AutomatedStmtReviewExceptionController(IBLAutomatedStmtReviewException bLAutomatedStmtReviewException)
        {
            _bLAutomatedStmtReviewException = bLAutomatedStmtReviewException;
        }

        protected override List<AutomatedStmtReviewExceptionGridModel> GridSearch(AutomatedStmtReviewExceptionEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReviewException.GetRecordList(SearchContext, message);
        }

        protected override AutomatedStmtReviewExceptionEntity GetRecordDetail(AutomatedStmtReviewExceptionEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReviewException.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(AutomatedStmtReviewExceptionEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewException.Add(newEntity, message);
        }

        protected override AutomatedStmtReviewExceptionEntity InternalUpdateExistingDetails(AutomatedStmtReviewExceptionEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewException.Update(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(AutomatedStmtReviewExceptionEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewException.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<AutomatedStmtReviewHistoricalExceptionEntity> GetHistoricalASRExceptions(AutomatedStmtReviewHistoricalExceptionEntity searchContext)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);

            List<AutomatedStmtReviewHistoricalExceptionEntity> result = null;

            if (SessionNotValid())
            {
                SessionExpired(message);
            }
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _bLAutomatedStmtReviewException.GetHistoricalException(searchContext, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "GetHistoricalASRExceptions Failed" + ex.Message;

                    if (message.UserMessages.Count == 0)
                    {
                        message.LastUserMessage = GenericSessionErrorMsg;
                    }

                    Log(ex);
                }
            }

            return new MainViewModel<AutomatedStmtReviewHistoricalExceptionEntity>(result, message);
        }
    }

    public class AutomatedStmtReviewContractGroupExclusionController : GridController<AutomatedStmtReviewContractGroupExclusionEntity, AutomatedStmtReviewContractGroupExclusionGridModel>
    {
        private readonly IBLAutomatedStmtReviewContractGroupExclusion _bLAutomatedStmtReviewContractGroupExclusion;

        public AutomatedStmtReviewContractGroupExclusionController(IBLAutomatedStmtReviewContractGroupExclusion bLAutomatedStmtReviewContractGroupExclusion)
        {
            _bLAutomatedStmtReviewContractGroupExclusion = bLAutomatedStmtReviewContractGroupExclusion;
        }

        protected override List<AutomatedStmtReviewContractGroupExclusionGridModel> GridSearch(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReviewContractGroupExclusion.GetRecordList(searchContext, message);
        }

        protected override AutomatedStmtReviewContractGroupExclusionEntity GetRecordDetail(AutomatedStmtReviewContractGroupExclusionEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _bLAutomatedStmtReviewContractGroupExclusion.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(AutomatedStmtReviewContractGroupExclusionEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewContractGroupExclusion.Add(newEntity, message);
        }

        protected override AutomatedStmtReviewContractGroupExclusionEntity InternalUpdateExistingDetails(AutomatedStmtReviewContractGroupExclusionEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewContractGroupExclusion.Update(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(AutomatedStmtReviewContractGroupExclusionEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _bLAutomatedStmtReviewContractGroupExclusion.Delete(deleteEntity, message);
        }

    }

    public class AutomatedStmtReviewListQueueController : GridController<AutomatedStmtReviewListQueueEntity, AutomatedStmtReviewListQueueGridModel>
    {
        private readonly IBLAutomatedStmtReviewListQueue _bLAutomatedStmtReviewListQueue;

        public AutomatedStmtReviewListQueueController(IBLAutomatedStmtReviewListQueue bLAutomatedStmtReviewListQueue)
        {
            _bLAutomatedStmtReviewListQueue = bLAutomatedStmtReviewListQueue;
        }

        protected override List<AutomatedStmtReviewListQueueGridModel> GridSearch(AutomatedStmtReviewListQueueEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 200000;
            return _bLAutomatedStmtReviewListQueue.GetRecordList(SearchContext, message);
        }

        protected override AutomatedStmtReviewListQueueEntity GetRecordDetail(AutomatedStmtReviewListQueueEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }
       
    }
}