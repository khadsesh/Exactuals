using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesCalendar
    {
        List<SourceTablesCalendarEntity> GetRecordList(SourceTablesCalendarEntity SearchContext, ExceptionMessage message);
        SourceTablesCalendarEntity GetRecordDetail(SourceTablesCalendarEntity SearchContext, ExceptionMessage message);
        void Add(SourceTablesCalendarEntity entity, ExceptionMessage message);
        SourceTablesCalendarEntity Update(SourceTablesCalendarEntity entity, ExceptionMessage message);
    }

    public interface IBLSourceTablesCalendarDay
    {
        List<SourceTablesCalendarDayEntity> GetRecordList(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message);
        SourceTablesCalendarDayEntity GetRecordDetail(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message);
        void Add(SourceTablesCalendarDayEntity entity, ExceptionMessage message);
        SourceTablesCalendarDayEntity Update(SourceTablesCalendarDayEntity entity, ExceptionMessage message);
        void Delete(SourceTablesCalendarDayEntity deleteEntity, ExceptionMessage message);
    }
}