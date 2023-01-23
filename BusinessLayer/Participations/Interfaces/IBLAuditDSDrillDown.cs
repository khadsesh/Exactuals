using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLAuditDSDrillDown
    {
        List<AuditDSDrillDownEntity> GetRecordList(AuditDSDrillDownEntity searchContext, ExceptionMessage message);
        AuditDSDrillDownEntity GetRecordDetail(AuditDSDrillDownEntity searchContext, ExceptionMessage message);
        void SubmitRequest(AuditDSDrillDownEntity updateEntity, ExceptionMessage message);

    }
}