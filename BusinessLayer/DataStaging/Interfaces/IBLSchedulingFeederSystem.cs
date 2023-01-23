using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingFeederSystem
    {
        List<SchedulingFeederSystemEntity> GetRecordList(SchedulingFeederSystemEntity searchContext, ExceptionMessage message);
        SchedulingFeederSystemEntity GetRecordDetail(SchedulingFeederSystemEntity searchContext, ExceptionMessage message);
        SchedulingFeederSystemEntity Update(SchedulingFeederSystemEntity updateEntity, ExceptionMessage message);
        void Add(SchedulingFeederSystemEntity addEntity, ExceptionMessage message);
        void Delete(SchedulingFeederSystemEntity deleteEntity, ExceptionMessage message);
    }
}