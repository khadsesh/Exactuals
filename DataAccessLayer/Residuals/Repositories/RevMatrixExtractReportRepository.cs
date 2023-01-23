using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;

namespace DataAccessLayer.Residuals.Repositories
{
    public class RevMatrixExtractReportUpdateRepository : GenericSPRepository<RevMatrixExtractReportEntity, npc_sp_res_updTV_revenue_matrix_batch_submit_Result>, IRevMatrixExtractReportUpdateRepository
    {
        public RevMatrixExtractReportUpdateRepository() : base(ResProcNames.RevMatrixExtractReportAUD)
        {
        }
    }
}