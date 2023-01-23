using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    #region Processing Manager Queue List
    public interface IBLProMgrProcessingQueue
    {
        List<ProMgrProcessingQueueEntity> GetRecordList(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message);
        ProMgrProcessingQueueEntity GetRecordDetail(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message);
        ProMgrProcessingQueueEntity Update(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message);
    }

    #endregion

    #region Processing Manager Queue List History
    public interface IBLProMgrProcessingQueueHist
    {
        List<ProMgrProcessingQueueHistoryEntity> GetRecordList(ProMgrProcessingQueueHistoryEntity searchContext, ExceptionMessage message);
    }
    #endregion
    
    #region Processing Manager Blackout Window
    public interface IBLBlackoutWindows
    {
        List<BlackoutWindowsGridModelEntity> GetRecordList(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message);
        BlackoutWindowsDetailEntity GetRecordDetail(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message);
        void Add(BlackoutWindowsDetailEntity entity, ExceptionMessage message);
        BlackoutWindowsDetailEntity Delete(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message);
        BlackoutWindowsDetailEntity Update(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message);
    }

    #endregion

    #region Contract Group Priority
    public interface IBLProMgrContractGroupPriority
    {
        List<ContractGroupPriorityEntity> GetRecordList(ContractGroupPriorityEntity searchContext, ExceptionMessage message);
        ContractGroupPriorityEntity Update(ContractGroupPriorityEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Route/Approval
    public interface IBLRouteApproval
    {
        List<RouteApprovalEntity> GetRecordList(RouteApprovalEntity searchContext, ExceptionMessage message);
        RouteApprovalEntity Update(RouteApprovalEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Print E-statements
    public interface IBLPrintStatements
    {
        List<PrintStatementEntity> GetRecordList(PrintStatementEntity searchContext, ExceptionMessage message);
        PrintStatementEntity GetRecordDetail(PrintStatementEntity searchContext, ExceptionMessage message);
        PrintStatementEntity Update(PrintStatementEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Payment Jobs
    public interface IBLProMgrPaymentJobs
    {
        List<PaymentJobsEntity> GetRecordList(PaymentJobsEntity searchContext, ExceptionMessage message);
    }
    #endregion
}