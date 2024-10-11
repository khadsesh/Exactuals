using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{

    #region Process Reports Payments Extract
    public interface IProcessReportsPymtsExtractAUDRepository : IGenericSPRepository<ProcessReportsPymtsExtractEntity, npc_sp_res_updTV_reports_payments_extract_batch_submit_Result> { }
    public interface IProcessReportsPymtsExtractListRepository : IGenericSPRepository<ProcessReportsPymtsExtractEntity, npc_sp_res_getTV_reports_payment_extracts_Result> { }
    #endregion

    #region Process Reports Payments Extract For SAG
    public interface IProcessReportsPymtsExtractForSAGListRepository : IGenericSPRepository<ProcessReportsPymtsExtractForSAGEntity, npc_sp_res_getTV_reports_payment_extracts_SAG_Result> { }
    #endregion

    #region Process Reports Forecasting Extract
    public interface IProcessReportsForecastingExtractAUDRepository : IGenericSPRepository<ProcessReportsForecastingExtractEntity, npc_sp_res_getTV_reports_extract_net_Result> { }
    #endregion

    #region Process Reports Re-Bill Extract
    public interface IProcessReportsReBillExtractAUDRepository : IGenericSPRepository<ProcessReportsReBillExtractEntity, npc_sp_res_gettv_reports_nwrebill_email_net_Result> { }
    public interface IProcessReportsReBillExtractProductListRepository : IGenericSPRepository<ProcessReportsReBillExtractEntity, npc_sp_res_gettv_reports_nwrebill_prodlst_Result> { }
    #endregion

    #region Process Reports Estimating Extract
    public interface IProcessReportsEstimatingExtractAUDRepository : IGenericSPRepository<ProcessReportsEstimatingExtractEntity, npc_sp_res_gettv_reports_estimate_Result> { }
    #endregion

    #region Process Reports Audit Reports
    public interface IProcessReportsAuditReportsAdjAUDRepository : IGenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_calc_adj_rpt_Result> { }
    public interface IProcessReportsAuditReportsRevExpAUDRepository : IGenericSPRepository<ProcessReportsAuditReportsRevenueExpenseEntity, npc_sp_res_gettv_reports_revexp_Result> { }
    public interface IProcessReportsAuditReportsCalcItemAUDRepository : IGenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_calc_item_rpt_Result> { }
    public interface IProcessReportsAuditReportsListRepository : IGenericSPRepository<ProcessReportsAuditReportsEntity, npc_sp_res_gettv_reports_auditrptlst_net_Result> { }
    #endregion

    #region Process Reports EP/Paris Payment Comparison
    public interface IProcessReportsEPParisPaymentComparisonAUDRepository : IGenericSPRepository<ProcessReportsEPParisPaymentComparisonEntity, npc_sp_res_gettv_reports_eppymtcompare_email_net_Result> { }
    #endregion

    #region Process Reports Pension Extract
    public interface IProcessReportsPensionExtractAUDRepository : IGenericSPRepository<ProcessReportsPensionExtractEntity, npc_sp_res_updTV_reports_pension_extract_batch_submit_Result> { }
    #endregion

    #region Process Reports Residuals Status
    public interface IProcessReportsResidualsStatusAUDRepository : IGenericSPRepository<ProcessReportsResidualsStatusEntity, npc_sp_res_gettv_reports_residuals_status_extract_net_Result> { }
    #endregion

    #region Process Reports Obligation Detail Extract
    public interface IProcessReportsObligationDetailExtractAUDRepository : IGenericSPRepository<ProcessReportsObligationDetailExtractEntity, npc_sp_res_updTV_reports_obligation_extract_batch_submit_Result> { }
    public interface IProcessReportsObligationDetailExtractListRepository : IGenericSPRepository<ProcessReportsObligationDetailExtractEntity, npc_sp_res_getTV_reports_Obligation_extracts_Result> { }
    #endregion

    #region Process Reports Talent Advance Extract
    public interface IProcessReportsTalentAdvanceExtractAUDRepository : IGenericSPRepository<ProcessReportsTalentAdvanceExtractEntity, npc_sp_res_updTV_reports_talent_advance_extract_batch_submit_Result> { }
    public interface IProcessReportsTalentAdvanceExtractListRepository : IGenericSPRepository<ProcessReportsTalentAdvanceExtractEntity, npc_sp_res_getTV_reports_talent_advance_extracts_Result> { }
    #endregion

    #region Process Reports Guild Revenue By WorldArea Extract
    public interface IProcessReportsGuildRevenueExtractAUDRepository : IGenericSPRepository<ProcessReportsGuildRevenueExtractEntity, npc_sp_res_updTV_reports_guild_revenue_by_worldarea_extract_batch_submit_Result> { }
    public interface IProcessReportsGuildRevenueExtractListRepository : IGenericSPRepository<ProcessReportsGuildRevenueExtractEntity, npc_sp_res_getTV_reports_guild_revenue_by_worldarea_extracts_Result> { }
    #endregion

    #region Process Reports SAP Payment Request Extract
    public interface IProcessReportsSAPPaymentRequestExtractAUDRepository : IGenericSPRepository<ProcessReportsSAPPaymentRequestExtractEntity, npc_sp_res_updTV_reports_sap_payment_request_batch_submit_Result> { }
    public interface IProcessReportsSAPPaymentRequestExtractListRepository : IGenericSPRepository<ProcessReportsSAPPaymentRequestExtractEntity, npc_sp_res_getTV_reports_sap_payment_request_extracts_Result> { }
    #endregion
}