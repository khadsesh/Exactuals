using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLStatementProcessStmt
    {
        List<StatementProcessStmtEntity> GetRecordList(StatementProcessStmtEntity searchContext, ExceptionMessage message);
        StatementProcessStmtEntity Update(StatementProcessStmtEntity entity, ExceptionMessage message);
    }
}