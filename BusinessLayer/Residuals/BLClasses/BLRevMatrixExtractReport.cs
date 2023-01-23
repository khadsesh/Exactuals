using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLRevMatrixExtractReport : IBLRevMatrixExtractReport
    {
        private readonly IRevMatrixExtractReportUpdateRepository _RevMatrixExtractReportUpdateRepo;

        public BLRevMatrixExtractReport(IRevMatrixExtractReportUpdateRepository RevMatrixExtractReportUpdateRepo)
        {
            _RevMatrixExtractReportUpdateRepo = RevMatrixExtractReportUpdateRepo;
        }

        public RevMatrixExtractReportEntity Add(RevMatrixExtractReportEntity addEntity, ExceptionMessage message)
        {
            return _RevMatrixExtractReportUpdateRepo.SaveUpdateDeleteSPData(new
            {
                @procmode = 1,
                @pdate_to = addEntity.ToDate.ToDatabaseValue(),
                @rpt_param = addEntity.ReportParameter.ToDatabaseValue(),
            }, message).Entity;
        }
    }
}