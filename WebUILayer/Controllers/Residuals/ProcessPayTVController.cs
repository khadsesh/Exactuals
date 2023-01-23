using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Residuals
{
    #region Process PayTV Maintenance
    public class ProcessPayTVController : PageController<ProcessPayTVEntity>
    {
        private readonly IBLProcessPayTV _BLLogicClass;

        public ProcessPayTVController(IBLProcessPayTV bLProcessPayTV)
        {
            _BLLogicClass = bLProcessPayTV;
        }

        protected override List<ProcessPayTVEntity> GridSearch(ProcessPayTVEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessPayTVEntity GetRecordDetail(ProcessPayTVEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override ProcessPayTVEntity InternalUpdateExistingDetails(ProcessPayTVEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process PayTV Subscriber Maintenance
    public class ProcessPayTVSubscriberController : PageController<ProcessPayTVSubscriberEntity>
    {
        private readonly IBLProcessPayTVSubscriber _BLLogicClass;

        public ProcessPayTVSubscriberController(IBLProcessPayTVSubscriber bLProcessPayTVSubscriber)
        {
            _BLLogicClass = bLProcessPayTVSubscriber;
        }

        protected override List<ProcessPayTVSubscriberEntity> GridSearch(ProcessPayTVSubscriberEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessPayTVSubscriberEntity GetRecordDetail(ProcessPayTVSubscriberEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override ProcessPayTVSubscriberEntity InternalUpdateExistingDetails(ProcessPayTVSubscriberEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity.UserId = message.UserIdentity.UserId;
            return _BLLogicClass.AddUpdate(updatedEntity, message);
        }
    }
    #endregion
}