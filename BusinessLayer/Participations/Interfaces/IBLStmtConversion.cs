using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLStmtConversion
    {
        List<StmtConversionEntity> GetRecordList(StmtConversionEntity searchContext, ExceptionMessage message);
        StmtConversionEntity GetRecordDetail(StmtConversionEntity searchContext, ExceptionMessage message);
        StmtConversionEntity Update(StmtConversionEntity entity, ExceptionMessage message);
    }

    public interface IBLSetupStmtConversionSourceUpdate
    {
        List<SetupStmtConversionSourceUpdateEntity> GetRecordList(SetupStmtConversionSourceUpdateEntity searchContext, ExceptionMessage message);
        SetupStmtConversionSourceUpdateEntity GetRecordDetail(SetupStmtConversionSourceUpdateEntity searchContext, ExceptionMessage message);
        void Add(SetupStmtConversionSourceUpdateEntity entity, ExceptionMessage message);
        SetupStmtConversionSourceUpdateEntity Update(SetupStmtConversionSourceUpdateEntity entity, ExceptionMessage message);
        SetupStmtConversionSourceUpdateEntity Delete(SetupStmtConversionSourceUpdateEntity deleteEntity, ExceptionMessage message);
    }
}