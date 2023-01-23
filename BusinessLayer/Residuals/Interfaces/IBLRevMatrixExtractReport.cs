using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLRevMatrixExtractReport
    {
        RevMatrixExtractReportEntity Add(RevMatrixExtractReportEntity addEntity, ExceptionMessage message);
    }
}