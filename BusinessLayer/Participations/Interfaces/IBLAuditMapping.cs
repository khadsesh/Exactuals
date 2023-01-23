using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;


namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLAuditMapping
    {
        List<AuditMappingEntity> GetRecordList(AuditMappingEntity searchContext, ExceptionMessage message);
        AuditMappingEntity GetRecordDetail(AuditMappingEntity searchContext, ExceptionMessage message);
        AuditMappingEntity Update(AuditMappingEntity updateEntity, ExceptionMessage message);
    }
}
