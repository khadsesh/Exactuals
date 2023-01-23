using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessPymtAdjustments
    {
        List<ProcessPymtAdjustmentsGridModel> GetRecordList(ProcessPymtAdjustmentsEntity searchContext, ExceptionMessage message);
        ProcessPymtAdjustmentsEntity GetRecordDetail(ProcessPymtAdjustmentsEntity searchContext, ExceptionMessage message);
        void Add(ProcessPymtAdjustmentsEntity entity, ExceptionMessage message);
        ProcessPymtAdjustmentsEntity Update(ProcessPymtAdjustmentsEntity updatedEntity, ExceptionMessage message);
        ProcessPymtAdjustmentsEntity Delete(ProcessPymtAdjustmentsEntity deleteEntity, ExceptionMessage message);
    }
}
