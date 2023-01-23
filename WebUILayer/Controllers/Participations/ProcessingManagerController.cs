using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    #region Processing Manager Queue 
    public class ProMgrProcessingQueueController : PageController<ProMgrProcessingQueueEntity>
    {
        private readonly IBLProMgrProcessingQueue _BLLogicClass;

        public ProMgrProcessingQueueController(IBLProMgrProcessingQueue blProcessingManagerQueue)
        {
            _BLLogicClass = blProcessingManagerQueue;
        }

        protected override List<ProMgrProcessingQueueEntity> GridSearch(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProMgrProcessingQueueEntity GetRecordDetail(ProMgrProcessingQueueEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override ProMgrProcessingQueueEntity InternalUpdateExistingDetails(ProMgrProcessingQueueEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(newEntity, message);
        }

    }
    #endregion

    #region Processing Manager Queue History
    public class ProMgrProcessingQueueHistoryController : PageController<ProMgrProcessingQueueHistoryEntity>
    {
        private readonly IBLProMgrProcessingQueueHist _BLLogicClass;

        public ProMgrProcessingQueueHistoryController(IBLProMgrProcessingQueueHist blProcessingManagerQueueHist)
        {
            _BLLogicClass = blProcessingManagerQueueHist;
        }

        protected override List<ProMgrProcessingQueueHistoryEntity> GridSearch(ProMgrProcessingQueueHistoryEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProMgrProcessingQueueHistoryEntity GetRecordDetail(ProMgrProcessingQueueHistoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }


    }
    #endregion

    #region Processing Manager Blackout Window
    public class ProMgrBlackoutWindowsController : GridController<BlackoutWindowsDetailEntity, BlackoutWindowsGridModelEntity>
    {
        private readonly IBLBlackoutWindows _BLLogicClass;

        public ProMgrBlackoutWindowsController(IBLBlackoutWindows blBlackoutWindows)
        {
            _BLLogicClass = blBlackoutWindows;
        }

        protected override List<BlackoutWindowsGridModelEntity> GridSearch(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
        protected override BlackoutWindowsDetailEntity GetRecordDetail(BlackoutWindowsDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(BlackoutWindowsDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override BlackoutWindowsDetailEntity InternalUpdateExistingDetails(BlackoutWindowsDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(BlackoutWindowsDetailEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Processing Manager Contract Group Priority
    public class ProMgrContractGroupPriorityController : PageController<ContractGroupPriorityEntity>
    {
        private readonly IBLProMgrContractGroupPriority _BLLogicClass;

        public ProMgrContractGroupPriorityController(IBLProMgrContractGroupPriority blProMgrContractGroupPriority)
        {
            _BLLogicClass = blProMgrContractGroupPriority;
        }
        protected override List<ContractGroupPriorityEntity> GridSearch(ContractGroupPriorityEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
        protected override ContractGroupPriorityEntity GetRecordDetail(ContractGroupPriorityEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ContractGroupPriorityEntity InternalUpdateExistingDetails(ContractGroupPriorityEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(newEntity, message);
        }
    }
    #endregion

    #region Route/Approval
    public class ProMgrRouteApprovalController : PageController<RouteApprovalEntity>
    {
        private readonly IBLRouteApproval _BLLogicClass;
        public ProMgrRouteApprovalController(IBLRouteApproval bLRouteApproval)
        {
            _BLLogicClass = bLRouteApproval;
        }

        protected override List<RouteApprovalEntity> GridSearch(RouteApprovalEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (searchContext != null)
                searchContext.CurrentUser = message.UserIdentity.UserId;
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RouteApprovalEntity GetRecordDetail(RouteApprovalEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RouteApprovalEntity InternalUpdateExistingDetails(RouteApprovalEntity updateEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (updateEntity != null)
                updateEntity.CurrentUser = message.UserIdentity.UserId;
            try
            {
                return _BLLogicClass.Update(updateEntity, message);
            }
            catch
            {
                message.LastUserMessage = "Update Failed.\t\n" + "All the contract in this group should be IN-PROCESS state, Cannot proceed to next activity";
                throw;
            }

        }
    }
    #endregion      

    #region Print E-Statements
    public class PrintStatementController : PageController<PrintStatementEntity>
    {
        private readonly IBLPrintStatements _BLLogicClass;

        public PrintStatementController(IBLPrintStatements bLPrintStatements)
        {
            _BLLogicClass = bLPrintStatements;
        }

        protected override List<PrintStatementEntity> GridSearch(PrintStatementEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override PrintStatementEntity GetRecordDetail(PrintStatementEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override PrintStatementEntity InternalUpdateExistingDetails(PrintStatementEntity updateEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            message.LastUserMessage = "UserInfo";
            if (updateEntity != null)
                updateEntity.UserId = message.UserIdentity.UserId;
            return _BLLogicClass.Update(updateEntity, message);
        }
    }
    #endregion

    #region Payment Jobs
    public class ProMgrPaymentJobsController : PageController<PaymentJobsEntity>
    {
        private readonly IBLProMgrPaymentJobs _BLLogicClass;

        public ProMgrPaymentJobsController(IBLProMgrPaymentJobs blProMgrPaymentJobs)
        {
            _BLLogicClass = blProMgrPaymentJobs;
        }

        protected override List<PaymentJobsEntity> GridSearch(PaymentJobsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override PaymentJobsEntity GetRecordDetail(PaymentJobsEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }       
    }
    #endregion
}