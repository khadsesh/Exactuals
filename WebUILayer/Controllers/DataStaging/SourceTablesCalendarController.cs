using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    #region  SourceTablesCalendar
    public class SourceTablesCalendarController : PageController<SourceTablesCalendarEntity>
    {
        private readonly IBLSourceTablesCalendar _BLLogicClass;

        public SourceTablesCalendarController(IBLSourceTablesCalendar blSourceTablesCalendar)
        {
            _BLLogicClass = blSourceTablesCalendar;
        }

        protected override List<SourceTablesCalendarEntity> GridSearch(SourceTablesCalendarEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SourceTablesCalendarEntity GetRecordDetail(SourceTablesCalendarEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesCalendarEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SourceTablesCalendarEntity InternalUpdateExistingDetails(SourceTablesCalendarEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);           
        }
    }
    #endregion

    #region  SourceTablesCalendarDay
    public class SourceTablesCalendarDayController : PageController<SourceTablesCalendarDayEntity>
    {
        private readonly IBLSourceTablesCalendarDay _BLLogicClass;

        public SourceTablesCalendarDayController(IBLSourceTablesCalendarDay blSourceTablesCalendarDay)
        {
            _BLLogicClass = blSourceTablesCalendarDay;
        }

        protected override List<SourceTablesCalendarDayEntity> GridSearch(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override SourceTablesCalendarDayEntity GetRecordDetail(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesCalendarDayEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SourceTablesCalendarDayEntity InternalUpdateExistingDetails(SourceTablesCalendarDayEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);            
        }

        protected override void InternalDeleteDetailsById(SourceTablesCalendarDayEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
           _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion
}