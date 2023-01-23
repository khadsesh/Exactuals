using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSchedulingCalcMasterGLCode
    {
        List<SchedulingCalcMasterGLCodeEntity> GetRecordList(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message);
        SchedulingCalcMasterGLCodeEntity GetRecordDetail(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message);
        void Add(SchedulingCalcMasterGLCodeEntity entity, ExceptionMessage message);
        SchedulingCalcMasterGLCodeEntity Update(SchedulingCalcMasterGLCodeEntity entity, ExceptionMessage message);
        void Delete(SchedulingCalcMasterGLCodeEntity deleteEntity, ExceptionMessage message);
        SchedulingCalcMasterGLCodeEntity GetUpdateSchedulingCalcMasterGLCodeItemCode(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message);
        void SchedulingCalcMasterGLCodeAddGLItemCode(SchedulingCalcMasterGLCodeEntity entity, ExceptionMessage message);
        SchedulingCalcMasterGLCodeEntity SchedulingCalcMasterGLCodeUpdateGLItemCode(SchedulingCalcMasterGLCodeEntity entity, ExceptionMessage message);
        List<SchedulingCalcMasterGLCodeEntity> GetSchedulingCalcMasterGLCodeDetailforAddRepository(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message);
    }
}
