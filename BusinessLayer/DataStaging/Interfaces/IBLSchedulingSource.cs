using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingSource
    {
        List<SchedulingSourceGridModel> GetRecordList(SchedulingSourceDetails SearchContext, ExceptionMessage message);
        SchedulingSourceDetails GetRecordDetail(SchedulingSourceDetails SearchContext, ExceptionMessage message);
        void Add(SchedulingSourceDetails entity, ExceptionMessage message);
        SchedulingSourceDetails Update(SchedulingSourceDetails entity, ExceptionMessage message);
        SchedulingSourceDetails Delete(SchedulingSourceDetails deleteEntity, ExceptionMessage message);
    }
    public interface IBLSchedulingSourceSchedule
    {
        List<SchedulingSourceScheduleEntity> GetRecordList(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message);
        SchedulingSourceScheduleEntity GetRecordDetail(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message);
        void Add(SchedulingSourceScheduleEntity entity, ExceptionMessage message);
        SchedulingSourceScheduleEntity Update(SchedulingSourceScheduleEntity entity, ExceptionMessage message);
        SchedulingSourceScheduleEntity Delete(SchedulingSourceScheduleEntity deleteEntity, ExceptionMessage message);
    }
    public interface IBLSchedulingSourceNotify
    {
        List<SchedulingSourceNotifyEntity> GetRecordList(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message);
        SchedulingSourceNotifyEntity GetRecordDetail(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message);
        void Add(SchedulingSourceNotifyEntity entity, ExceptionMessage message);
        SchedulingSourceNotifyEntity Update(SchedulingSourceNotifyEntity entity, ExceptionMessage message);
        SchedulingSourceNotifyEntity Delete(SchedulingSourceNotifyEntity deleteEntity, ExceptionMessage message);
    }
    public interface IBLSchedulingSourceLayout
    {
        List<SchedulingSourceLayoutEntity> GetRecordList(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message);
        SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message);
        void Add(SchedulingSourceLayoutEntity entity, ExceptionMessage message);
        SchedulingSourceLayoutEntity Update(SchedulingSourceLayoutEntity entity, ExceptionMessage message);
        SchedulingSourceLayoutEntity Delete(SchedulingSourceLayoutEntity deleteEntity, ExceptionMessage message);

    }
    public interface IBLSchedulingSourceLayoutSequence
    {
        List<SchedulingSourceLayoutEntity> GetRecordList(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message);
        SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message);
        SchedulingSourceLayoutEntity UpdateSchedulingSourceLayoutReSequence(SchedulingSourceLayoutEntity entity, ExceptionMessage message);
        void Add(SchedulingSourceLayoutEntity entity, ExceptionMessage message);
        SchedulingSourceLayoutEntity Update(SchedulingSourceLayoutEntity entity, ExceptionMessage message);
        SchedulingSourceLayoutEntity Delete(SchedulingSourceLayoutEntity deleteEntity, ExceptionMessage message);
    }
}
