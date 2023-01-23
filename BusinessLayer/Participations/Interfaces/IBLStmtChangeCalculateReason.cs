using DataAccessLayer.Participations.DBEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLStmtChangeCalculateReason
    {
        List<StmtChangeCalculateReasonEntity> GetRecordList(StmtChangeCalculateReasonEntity searchContext, ExceptionMessage message);
        StmtChangeCalculateReasonEntity Update(StmtChangeCalculateReasonEntity updatedEntity, ExceptionMessage message);
        StmtChangeCalculateReasonValidateContractGroupEntity ValidateContractGroup(StmtChangeCalculateReasonValidateContractGroupEntity updatedEntity, ExceptionMessage message);
        void RollbackContractGroup(StmtChangeCalculateReasonValidateContractGroupEntity updateEntity, ExceptionMessage message);
    }
}