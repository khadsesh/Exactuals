using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLProcessPymt
    {
        List<ProcessPymtGridModel> GetRecordList(ProcessPymtEntity searchContext, ExceptionMessage message);
        ProcessPymtEntity GetRecordDetail(ProcessPymtEntity searchContext, ExceptionMessage message);        
        ProcessPymtEntity UpdatePymtStatus(ProcessPymtEntity searchContext, ExceptionMessage message);
    }
}