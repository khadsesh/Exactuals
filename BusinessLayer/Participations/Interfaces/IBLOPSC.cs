using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLOPSC
    {

        List<OPSCStatmentQueueEntity> GetStatementRecordList(OPSCStatmentDetailEntity searchContext, ExceptionMessage message);

        List<OPSCContractListEntity> GetContractRecordList(OPSCContractDetailEntity searchContext, ExceptionMessage message);

        List<OPSCStatmentDetailEntity> GetStatementDetailList(OPSCStatmentDetailEntity searchContext, ExceptionMessage message);

        OPSCStatmentDetailEntity GetStatementDetail(OPSCStatmentDetailEntity searchContext, ExceptionMessage message);

        List<OPSCCheckEntity> GetStatementChecks(OPSCCheckEntity searchContext, ExceptionMessage message);

        List<OPSCStatementTransactionEntity> GetStatementTransactions(OPSCStatementTransactionEntity searchContext, ExceptionMessage message);

        List<OPSCContractDetailEntity> GetContractDetailList(OPSCContractDetailEntity searcContext, ExceptionMessage message);

        List<OPSCUsers> GetOPSCUsers(OPSCUsers searcContext, ExceptionMessage message);

        List<OPSCUsersByRole> GetOPSCPrepUsers(OPSCUsersByRole searchContext, ExceptionMessage message);

        List<OPSCUsersByRole> GetOPSCMgrUsers(OPSCUsersByRole searchContext, ExceptionMessage message);

        List<OPSCPaymentType> GetOPSCPaymentTypes(OPSCPaymentType searchContext, ExceptionMessage message);

        //List<OPSCPriority> GetOPSCPriorites(OPSCPriority searchContext, ExceptionMessage message);

        List<OPSCScheduleType> GetOPSCScheduletypes(OPSCScheduleType searchContext, ExceptionMessage message);

        OPSCContractDetailEntity GetContractDetail(OPSCContractDetailEntity searchContext, ExceptionMessage message);

        List<OPSCProductDivision> GetOPSCProductDivisions(OPSCProductDivision searchContext, ExceptionMessage message);

        //List<OPSCProductOwner> GetOPSCProductOwners(OPSCProductOwner searchContext, ExceptionMessage message);

        List<OPSCStatementCycle> GetOPSCStatementCycles(OPSCStatementCycle searchContext, ExceptionMessage message);

        List<OPSCProductTypes>  GetOPSCProductTypes(OPSCProductTypes searchContext, ExceptionMessage message);

        List<OPSCLevels>        GetOPSCLevels(OPSCLevels searchContext, ExceptionMessage message);

        OPSCStatementQueueCompoundEntity GetOPSCStatementQueueCompoundEntity(OPSCStatmentDetailEntity searchContext, ExceptionMessage message);

        OPSCCheckEntity         GetOPSCCheck(OPSCCheckEntity searchContext, ExceptionMessage message);

        void AddOPSCCheckEntity(OPSCStatmentDetailEntity entity, ExceptionMessage message);

        void AddOPSCContractDetailEntity(OPSCContractDetailEntity entity, ExceptionMessage message);

        void AddOPSCFreeFormStatementEntity(OPSCStatmentQueueEntity entity, ExceptionMessage message);

        void UpdateOPSCFreeFormStatementEntity(OPSCStatmentDetailEntity entity, ExceptionMessage message);

        void OPSCForwardStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message);

        void OPSCCycleStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message);

        void OPSCUpdateStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message);

        void SubmitGenericExcelGenerationRequest(GenericExcelGenerationRequest entity, ExceptionMessage message);

        void OPSCUpdateContractNotes(OPSCContractDetailEntity entity, ExceptionMessage message);

        void OPSCDeleteContract(OPSCContractDetailEntity entity, ExceptionMessage message);

        void OPSCDeleteStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message);


    }

}
