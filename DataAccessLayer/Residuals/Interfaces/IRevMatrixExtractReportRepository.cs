using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IRevMatrixExtractReportUpdateRepository : IGenericSPRepository<RevMatrixExtractReportEntity, npc_sp_res_updTV_revenue_matrix_batch_submit_Result> { }
}