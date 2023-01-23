using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    #region  SchedulingSource

    public class SchedulingSourceController : GridController<SchedulingSourceDetails, SchedulingSourceGridModel>
    {
        private readonly IBLSchedulingSource _BLLogicClass;

        public SchedulingSourceController(IBLSchedulingSource blSchedulingSource)
        {
            _BLLogicClass = blSchedulingSource;
        }

        protected override List<SchedulingSourceGridModel> GridSearch(SchedulingSourceDetails SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingSourceDetails GetRecordDetail(SchedulingSourceDetails SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SchedulingSourceDetails newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SchedulingSourceDetails InternalUpdateExistingDetails(SchedulingSourceDetails updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalDeleteDetailsById(SchedulingSourceDetails deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region  SchedulingSourceLayout

    public class SchedulingSourceLayoutController : PageController<SchedulingSourceLayoutEntity>
    {
        private readonly IBLSchedulingSourceLayout _BLLogicClass;

        public SchedulingSourceLayoutController(IBLSchedulingSourceLayout blSchedulingSourceLayout)
        {
            _BLLogicClass = blSchedulingSourceLayout;
        }

        protected override List<SchedulingSourceLayoutEntity> GridSearch(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SchedulingSourceLayoutEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SchedulingSourceLayoutEntity InternalUpdateExistingDetails(SchedulingSourceLayoutEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalDeleteDetailsById(SchedulingSourceLayoutEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region  SchedulingSourceLayoutSequence
    [Route("api/[controller]")]
    public class SchedulingSourceLayoutSequenceController : PageController<SchedulingSourceLayoutEntity>
    {
        private readonly IBLSchedulingSourceLayoutSequence _BLLogicClass;

        public SchedulingSourceLayoutSequenceController(IBLSchedulingSourceLayoutSequence blSchedulingSourceLayoutSequence)
        {
            _BLLogicClass = blSchedulingSourceLayoutSequence;
        }

        protected override List<SchedulingSourceLayoutEntity> GridSearch(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateSchedulingSourceLayoutReSequence([FromBody]SchedulingSourceLayoutEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {

                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.UpdateSchedulingSourceLayoutReSequence(updatedEntity, message);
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

        protected override SchedulingSourceLayoutEntity InternalUpdateExistingDetails(SchedulingSourceLayoutEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.Update(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalUpdateNewDetails(SchedulingSourceLayoutEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SchedulingSourceLayoutEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region  SchedulingSourceNotify

    public class SchedulingSourceNotifyController : PageController<SchedulingSourceNotifyEntity>
    {
        private readonly IBLSchedulingSourceNotify _BLLogicClass;

        public SchedulingSourceNotifyController(IBLSchedulingSourceNotify blSchedulingSourceNotify)
        {
            _BLLogicClass = blSchedulingSourceNotify;
        }

        protected override List<SchedulingSourceNotifyEntity> GridSearch(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingSourceNotifyEntity GetRecordDetail(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SchedulingSourceNotifyEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SchedulingSourceNotifyEntity InternalUpdateExistingDetails(SchedulingSourceNotifyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalDeleteDetailsById(SchedulingSourceNotifyEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region SchedulingSourceSchedule

    public class SchedulingSourceScheduleController : PageController<SchedulingSourceScheduleEntity>
    {
        private readonly IBLSchedulingSourceSchedule _BLLogicClass;

        public SchedulingSourceScheduleController(IBLSchedulingSourceSchedule blSchedulingSourceSchedule)
        {
            _BLLogicClass = blSchedulingSourceSchedule;
        }

        protected override List<SchedulingSourceScheduleEntity> GridSearch(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SchedulingSourceScheduleEntity GetRecordDetail(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override SchedulingSourceScheduleEntity InternalUpdateExistingDetails(SchedulingSourceScheduleEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);

        }

        protected override void InternalUpdateNewDetails(SchedulingSourceScheduleEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SchedulingSourceScheduleEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

}