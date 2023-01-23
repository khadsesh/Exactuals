using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class ReportsPictureReconRepository : GenericSPRepository<ReportsPictureReconRetrieveEntity, npc_sp_stg_getsum_dsparep_Result>, IReportsPictureReconRetrieveRepository
    {
        public ReportsPictureReconRepository() : base(DataStagingProcNames.ReportsPictureReconRepository)
        {
        }

        protected override List<ReportsPictureReconRetrieveEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsum_dsparep_Result> spResult)
        {
            return (from a in spResult
                    select new ReportsPictureReconRetrieveEntity
                    {
                        PeriodId = a.Period_id,
                        PeriodEnd = a.period_end,
                        ProductTitle = a.product_title,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                    }).ToList();
        }
    }

    public class ReportsPictureReconAUDRepository : GenericSPRepository<ReportsPictureReconEntity, npc_sp_stg_getsum_dspareplst_Result>, IReportsPictureReconAUDRepository
    {
        public ReportsPictureReconAUDRepository() : base(DataStagingProcNames.ReportsPictureReconAUDRepository)
        {
        }

        //protected override List<ReportsPictureReconSaveEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsum_dspareplst_Result> spResult)
        //{
        //    return (from a in spResult
        //            select new ReportsPictureReconSaveEntity
        //            {
        //                RowId = a.row_id,
        //                SectionLabel = a.section_label,
        //                RowLabel = a.row_label,
        //                DollarAmount = a.dollar_amt,
        //                UnitAmount = a.unit_amt,
        //                UlineIndicator = a.uline_ind,
        //            }).ToList();
        //}
    }
}