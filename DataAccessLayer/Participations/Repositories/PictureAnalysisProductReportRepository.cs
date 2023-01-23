using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class PictureAnalysisProductReportRepository : GenericSPRepository<PictureAnalysisProductReportEntity, npc_sp_par_getpa_sch1lst_Result>, IPictureAnalysisProductReportRepository
    {
        public PictureAnalysisProductReportRepository() : base(ParProcNames.PictureAnalysisProductReportList)
        {
        }

        protected override List<PictureAnalysisProductReportEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_sch1lst_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisProductReportEntity
                    {
                        RptId = a.rpt_id,
                        ProductId = a.product_id,
                        BeginPeriodEndDate = a.beg_day_id,
                        EndPeriodEndDate = a.end_day_id,
                        Calculation = a.calculation,
                        Detail = a.detail,
                        WorkIndicator = a.work_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        SelectionIDs = a.No_column_name1,
                        Filter = a.No_column_name2,
                        RptFilename = a.rpt_file_name
                    }).ToList();
        }
    }

    public class PictureAnalysisProductReportAddRepository : GenericSPRepository<PictureAnalysisProductReportEntity, npc_sp_par_updpa_schreports_Result>, IPictureAnalysisProductReportAddRepository
    {
        public PictureAnalysisProductReportAddRepository() : base(ParProcNames.PictureAnalysisProductReportAdd)
        {
        }
    }

    public class SelectionNumberSearchRepository : GenericSPRepository<SelectionNumberSearchEntity, npc_sp_com_getfly_sellst_Result>, ISelectionNumberSearchRepository
    {
        public SelectionNumberSearchRepository() : base(ParProcNames.SelectionNumbersSearch)
        {
        }

        protected override List<SelectionNumberSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfly_sellst_Result> spResult)
        {
            return (from a in spResult
                    select new SelectionNumberSearchEntity
                    {
                        NoColumnName = a.No_column_name,
                        Selection = a.selection_id,
                        Label = a.label_cd,
                        SelectionTitle = a.systitle,
                        ProdLn = a.prod_ln_cd,
                        Package = a.package
                    }).ToList();
        }
    }
}