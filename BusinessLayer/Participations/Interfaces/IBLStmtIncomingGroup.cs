using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLStmtIncomingGroup
    {
        List<StmtIncomingGroupGridModel> GetRecordList(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message);
        StmtIncomingGroupDetailEntity GetRecordDetail(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message);
        void Add(StmtIncomingGroupDetailEntity entity, ExceptionMessage message);
        StmtIncomingGroupDetailEntity Update(StmtIncomingGroupDetailEntity entity, ExceptionMessage message);
        StmtIncomingGroupDetailEntity Delete(StmtIncomingGroupDetailEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLStmtIncomingGroupPymt
    {
        List<StmtIncomingGroupPymtGridModel> GetRecordList(StmtIncomingGroupPymtDetailEntity searchContext, ExceptionMessage message);
        StmtIncomingGroupPymtDetailEntity GetRecordDetail(StmtIncomingGroupPymtDetailEntity searchContext, ExceptionMessage message);
        StmtIncomingGroupPymtDetailEntity Update(StmtIncomingGroupPymtDetailEntity entity, ExceptionMessage message);
    }

    public interface IBLStmtIncomingGroupFreq
    {
        List<StmtIncomingGroupFreqGridModel> GetRecordList(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message);
        StmtIncomingGroupFreqDetailEntity GetRecordDetail(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message);
        StmtIncomingGroupFreqDetailEntity Update(StmtIncomingGroupFreqDetailEntity entity, ExceptionMessage message);
    }
}