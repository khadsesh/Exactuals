using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessHVAllocation
    {
        List<ProcessHVAllocationEntity> GetRecordList(ProcessHVAllocationEntity searchContext, ExceptionMessage message);
        ProcessHVAllocationEntity GetRecordDetail(ProcessHVAllocationEntity searchContext, ExceptionMessage message);
        void Add(ProcessHVAllocationEntity ddEntity, ExceptionMessage message);
        ProcessHVAllocationEntity Update(ProcessHVAllocationEntity updateEntity, ExceptionMessage message);
        ProcessHVAllocationEntity Delete(ProcessHVAllocationEntity deleteEntity, ExceptionMessage message);
    }
}
