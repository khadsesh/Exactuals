using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessPayTV
    {
        List<ProcessPayTVEntity> GetRecordList(ProcessPayTVEntity searchContext, ExceptionMessage message);
        ProcessPayTVEntity GetRecordDetail(ProcessPayTVEntity searchContext, ExceptionMessage message);
        ProcessPayTVEntity Update(ProcessPayTVEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLProcessPayTVSubscriber
    {
        List<ProcessPayTVSubscriberEntity> GetRecordList(ProcessPayTVSubscriberEntity searchContext, ExceptionMessage message);
        ProcessPayTVSubscriberEntity GetRecordDetail(ProcessPayTVSubscriberEntity searchContext, ExceptionMessage message);
        ProcessPayTVSubscriberEntity AddUpdate(ProcessPayTVSubscriberEntity updateEntity, ExceptionMessage message);        
    }
}