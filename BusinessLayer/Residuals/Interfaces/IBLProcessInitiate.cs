using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessInitiate
    {
        List<ProcessInitiateGridModel> GetRecordList(ProcessInitiateEntity searchContext, ExceptionMessage message);
        ProcessInitiateEntity GetRecordDetail(ProcessInitiateEntity searchContext, ExceptionMessage message);
        void Add(ProcessInitiateEntity entity, ExceptionMessage message);
        ProcessInitiateEntity Update(ProcessInitiateEntity entity, ExceptionMessage message);
        ProcessInitiateEntity Delete(ProcessInitiateEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLProcessInitiateBatchDetail
    {
        List<ProcessInitiateBatchDetailEntity> GetRecordList(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message);
        ProcessInitiateBatchDetailEntity GetRecordDetail(ProcessInitiateBatchDetailEntity searchContext, ExceptionMessage message);
    }
}