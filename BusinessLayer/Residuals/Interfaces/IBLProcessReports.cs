using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Reports Pension Extract
    public interface IBLProcessReportsPensionExtract
    {
        ProcessReportsPensionExtractEntity Update(ProcessReportsPensionExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Reports Forecasting Extract
    public interface IBLProcessReportsForecastingExtract
    {
        ProcessReportsForecastingExtractEntity Update(ProcessReportsForecastingExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Payments Extract
    public interface IBLProcessReportsPymtsExtract
    {
        List<ProcessReportsPymtsExtractEntity> GetRecordList(ProcessReportsPymtsExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsPymtsExtractEntity Update(ProcessReportsPymtsExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Payments Extract For SAG
    public interface IBLProcessReportsPymtsExtractForSAG
    {
        List<ProcessReportsPymtsExtractForSAGEntity> GetRecordList(ProcessReportsPymtsExtractForSAGEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Reports EP/Paris Payment Comparison
    public interface IBLProcessReportsEPParisPaymentComparison
    {
        ProcessReportsEPParisPaymentComparisonEntity Update(ProcessReportsEPParisPaymentComparisonEntity entity, ExceptionMessage message);
    }
    #endregion

    #region  Reports Residuals Status
    public interface IBLProcessReportsResidualsStatus
    {
        ProcessReportsResidualsStatusEntity Update(ProcessReportsResidualsStatusEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Re-Bill Extract
    public interface IBLProcessReportsReBillExtract
    {
        List<ProcessReportsReBillExtractEntity> GetRecordList(ProcessReportsReBillExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsReBillExtractEntity Update(ProcessReportsReBillExtractEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Estimating Extract
    public interface IBLProcessReportsEstimatingExtract
    {
        List<ProcessReportsReBillExtractEntity> GetRecordList(ProcessReportsEstimatingExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsEstimatingExtractEntity Update(ProcessReportsEstimatingExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Obligation Detail Extract
    public interface IBLProcessReportsObligationDetailExtract
    {
        List<ProcessReportsObligationDetailExtractEntity> GetRecordList(ProcessReportsObligationDetailExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsObligationDetailExtractEntity Update(ProcessReportsObligationDetailExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Audit Reports
    public interface IBLProcessReportsAuditReports
    {
        List<ProcessReportsAuditReportsEntity> GetRecordList(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message);
        ProcessReportsAuditReportsEntity GetRecordDetail(ProcessReportsAuditReportsEntity searchContext, ExceptionMessage message);
        ProcessReportsAuditReportsEntity Update(ProcessReportsAuditReportsEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public interface IBLProcessReportsTalentAdvanceExtract
    {
        List<ProcessReportsTalentAdvanceExtractEntity> GetRecordList(ProcessReportsTalentAdvanceExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsTalentAdvanceExtractEntity Update(ProcessReportsTalentAdvanceExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public interface IBLProcessReportsGuildRevenueExtract
    {
        List<ProcessReportsGuildRevenueExtractEntity> GetRecordList(ProcessReportsGuildRevenueExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsGuildRevenueExtractEntity Update(ProcessReportsGuildRevenueExtractEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Process Reports SAP Payment Request Extract
    public interface IBLProcessReportsSAPPaymentRequestExtract
    {
        List<ProcessReportsSAPPaymentRequestExtractEntity> GetRecordList(ProcessReportsSAPPaymentRequestExtractEntity searchContext, ExceptionMessage message);
        ProcessReportsSAPPaymentRequestExtractEntity Update(ProcessReportsSAPPaymentRequestExtractEntity entity, ExceptionMessage message);
    }
    #endregion
}