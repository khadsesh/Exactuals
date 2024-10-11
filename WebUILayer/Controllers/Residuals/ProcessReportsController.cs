using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
namespace WebUILayer.Controllers.Residuals
{
    #region Reports Pension Extract
    public class ProcessReportsPensionExtractController : PageController<ProcessReportsPensionExtractEntity>
    {
        private readonly IBLProcessReportsPensionExtract _BLLogicClass;
        public ProcessReportsPensionExtractController(IBLProcessReportsPensionExtract bLProcessReportsPensionExtract)
        {
            _BLLogicClass = bLProcessReportsPensionExtract;
        }
        protected override List<ProcessReportsPensionExtractEntity> GridSearch(ProcessReportsPensionExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsPensionExtractEntity GetRecordDetail(ProcessReportsPensionExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsPensionExtractEntity InternalUpdateExistingDetails(ProcessReportsPensionExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Reports Forecasting Extract
    public class ProcessReportsForecastingExtractController : PageController<ProcessReportsForecastingExtractEntity>
    {
        private readonly IBLProcessReportsForecastingExtract _BLLogicClass;
        public ProcessReportsForecastingExtractController(IBLProcessReportsForecastingExtract bLProcessReportsForecastingExtract)
        {
            _BLLogicClass = bLProcessReportsForecastingExtract;
        }
        protected override List<ProcessReportsForecastingExtractEntity> GridSearch(ProcessReportsForecastingExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsForecastingExtractEntity GetRecordDetail(ProcessReportsForecastingExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsForecastingExtractEntity InternalUpdateExistingDetails(ProcessReportsForecastingExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Payments Extract 
    public class ProcessReportsPymtsExtractController : PageController<ProcessReportsPymtsExtractEntity>
    {
        private readonly IBLProcessReportsPymtsExtract _BLLogicClass;
        public ProcessReportsPymtsExtractController(IBLProcessReportsPymtsExtract bLProcessReportsPymtsExtract)
        {
            _BLLogicClass = bLProcessReportsPymtsExtract;
        }

        protected override ProcessReportsPymtsExtractEntity GetRecordDetail(ProcessReportsPymtsExtractEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<ProcessReportsPymtsExtractEntity> GridSearch(ProcessReportsPymtsExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsPymtsExtractEntity InternalUpdateExistingDetails(ProcessReportsPymtsExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public class ProcessReportsPymtsExtractForSAGController : PageController<ProcessReportsPymtsExtractForSAGEntity>
    {
        private readonly IBLProcessReportsPymtsExtractForSAG _BLLogicClass;
        public ProcessReportsPymtsExtractForSAGController(IBLProcessReportsPymtsExtractForSAG bLProcessReportsPymtsExtractForSAG)
        {
            _BLLogicClass = bLProcessReportsPymtsExtractForSAG;
        }

        protected override ProcessReportsPymtsExtractForSAGEntity GetRecordDetail(ProcessReportsPymtsExtractForSAGEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<ProcessReportsPymtsExtractForSAGEntity> GridSearch(ProcessReportsPymtsExtractForSAGEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
    }
    #endregion

    #region Reports EP/Paris Payment Comparison
    public class ProcessReportsEPParisPaymentComparisonController : PageController<ProcessReportsEPParisPaymentComparisonEntity>
    {
        private readonly IBLProcessReportsEPParisPaymentComparison _BLLogicClass;
        public ProcessReportsEPParisPaymentComparisonController(IBLProcessReportsEPParisPaymentComparison bLProcessReportsEPParisPaymentComparison)
        {
            _BLLogicClass = bLProcessReportsEPParisPaymentComparison;
        }
        protected override List<ProcessReportsEPParisPaymentComparisonEntity> GridSearch(ProcessReportsEPParisPaymentComparisonEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsEPParisPaymentComparisonEntity GetRecordDetail(ProcessReportsEPParisPaymentComparisonEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsEPParisPaymentComparisonEntity InternalUpdateExistingDetails(ProcessReportsEPParisPaymentComparisonEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Reports Residuals Status
    public class ProcessReportsResidualsStatusController : PageController<ProcessReportsResidualsStatusEntity>
    {
        private readonly IBLProcessReportsResidualsStatus _BLLogicClass;
        public ProcessReportsResidualsStatusController(IBLProcessReportsResidualsStatus bLProcessReportsResidualsStatusController)
        {
            _BLLogicClass = bLProcessReportsResidualsStatusController;
        }
        protected override List<ProcessReportsResidualsStatusEntity> GridSearch(ProcessReportsResidualsStatusEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsResidualsStatusEntity GetRecordDetail(ProcessReportsResidualsStatusEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override ProcessReportsResidualsStatusEntity InternalUpdateExistingDetails(ProcessReportsResidualsStatusEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Re-Bill Extract
    public class ProcessReportsReBillExtractController : PageController<ProcessReportsReBillExtractEntity>
    {
        private readonly IBLProcessReportsReBillExtract _BLLogicClass;
        public ProcessReportsReBillExtractController(IBLProcessReportsReBillExtract bLProcessReportsReBillExtract)
        {
            _BLLogicClass = bLProcessReportsReBillExtract;
        }

        protected override List<ProcessReportsReBillExtractEntity> GridSearch(ProcessReportsReBillExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsReBillExtractEntity GetRecordDetail(ProcessReportsReBillExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ProcessReportsReBillExtractEntity InternalUpdateExistingDetails(ProcessReportsReBillExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Estimating Extract
    public class ProcessReportsEstimatingExtractController : GridController<ProcessReportsEstimatingExtractEntity, ProcessReportsReBillExtractEntity>
    {
        private readonly IBLProcessReportsEstimatingExtract _BLLogicClass;
        public ProcessReportsEstimatingExtractController(IBLProcessReportsEstimatingExtract bLProcessReportsEstimatingExtract)
        {
            _BLLogicClass = bLProcessReportsEstimatingExtract;
        }

        protected override List<ProcessReportsReBillExtractEntity> GridSearch(ProcessReportsEstimatingExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsEstimatingExtractEntity GetRecordDetail(ProcessReportsEstimatingExtractEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ProcessReportsEstimatingExtractEntity InternalUpdateExistingDetails(ProcessReportsEstimatingExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Audit Reports
    public class ProcessReportsAuditReportsController : PageController<ProcessReportsAuditReportsEntity>
    {
        private readonly IBLProcessReportsAuditReports _BLLogicClass;
        public ProcessReportsAuditReportsController(IBLProcessReportsAuditReports bLProcessReportsAuditReports)
        {
            _BLLogicClass = bLProcessReportsAuditReports;
        }

        protected override List<ProcessReportsAuditReportsEntity> GridSearch(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsAuditReportsEntity GetRecordDetail(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override ProcessReportsAuditReportsEntity InternalUpdateExistingDetails(ProcessReportsAuditReportsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Obligation Detail Extract 
    public class ProcessReportsObligationDetailExtractController : PageController<ProcessReportsObligationDetailExtractEntity>
    {
        private readonly IBLProcessReportsObligationDetailExtract _BLLogicClass;
        public ProcessReportsObligationDetailExtractController(IBLProcessReportsObligationDetailExtract bLProcessReportsObligationDetailExtract)
        {
            _BLLogicClass = bLProcessReportsObligationDetailExtract;
        }

        protected override ProcessReportsObligationDetailExtractEntity GetRecordDetail(ProcessReportsObligationDetailExtractEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<ProcessReportsObligationDetailExtractEntity> GridSearch(ProcessReportsObligationDetailExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsObligationDetailExtractEntity InternalUpdateExistingDetails(ProcessReportsObligationDetailExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public class ProcessReportsTalentAdvanceExtractController : PageController<ProcessReportsTalentAdvanceExtractEntity>
    {
        private readonly IBLProcessReportsTalentAdvanceExtract _BLLogicClass;
        public ProcessReportsTalentAdvanceExtractController(IBLProcessReportsTalentAdvanceExtract bLProcessReportsTalentAdvanceExtract)
        {
            _BLLogicClass = bLProcessReportsTalentAdvanceExtract;
        }

        protected override ProcessReportsTalentAdvanceExtractEntity GetRecordDetail(ProcessReportsTalentAdvanceExtractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<ProcessReportsTalentAdvanceExtractEntity> GridSearch(ProcessReportsTalentAdvanceExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsTalentAdvanceExtractEntity InternalUpdateExistingDetails(ProcessReportsTalentAdvanceExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion
    
    #region Process Reports Guild Revenue By WorldArea Extract 
    public class ProcessReportsGuildRevenueExtractController : PageController<ProcessReportsGuildRevenueExtractEntity>
    {
        private readonly IBLProcessReportsGuildRevenueExtract _BLLogicClass;
        public ProcessReportsGuildRevenueExtractController(IBLProcessReportsGuildRevenueExtract bLProcessReportsGuildRevenueExtract)
        {
            _BLLogicClass = bLProcessReportsGuildRevenueExtract;
        }

        protected override ProcessReportsGuildRevenueExtractEntity GetRecordDetail(ProcessReportsGuildRevenueExtractEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<ProcessReportsGuildRevenueExtractEntity> GridSearch(ProcessReportsGuildRevenueExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsGuildRevenueExtractEntity InternalUpdateExistingDetails(ProcessReportsGuildRevenueExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports SAP Payment Request Extract 
    public class ProcessReportsSAPPaymentRequestExtractController : PageController<ProcessReportsSAPPaymentRequestExtractEntity>
    {
        private readonly IBLProcessReportsSAPPaymentRequestExtract _BLLogicClass;
        public ProcessReportsSAPPaymentRequestExtractController(IBLProcessReportsSAPPaymentRequestExtract bLProcessReportsSAPPaymentRequestExtract)
        {
            _BLLogicClass = bLProcessReportsSAPPaymentRequestExtract;
        }

        protected override ProcessReportsSAPPaymentRequestExtractEntity GetRecordDetail(ProcessReportsSAPPaymentRequestExtractEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }

        protected override List<ProcessReportsSAPPaymentRequestExtractEntity> GridSearch(ProcessReportsSAPPaymentRequestExtractEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProcessReportsSAPPaymentRequestExtractEntity InternalUpdateExistingDetails(ProcessReportsSAPPaymentRequestExtractEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion
}
