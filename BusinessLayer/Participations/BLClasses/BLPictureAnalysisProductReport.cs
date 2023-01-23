using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLPictureAnalysisProductReport : IBLPictureAnalysisProductReport
    {
        private readonly IPictureAnalysisProductReportRepository _PictureAnalysisProductReportRepo;
        private readonly IPictureAnalysisProductReportAddRepository _PictureAnalysisProductReportAddRepo;
        private readonly ISelectionNumberSearchRepository _SelectionNumberSearchRepo;
        public BLPictureAnalysisProductReport(IPictureAnalysisProductReportRepository PictureAnalysisProductReportRepo, IPictureAnalysisProductReportAddRepository PictureAnalysisProductReportAddRepo, ISelectionNumberSearchRepository SelectionNumberSearchRepo)
        {
            _PictureAnalysisProductReportRepo = PictureAnalysisProductReportRepo;
            _PictureAnalysisProductReportAddRepo = PictureAnalysisProductReportAddRepo;
            _SelectionNumberSearchRepo = SelectionNumberSearchRepo;
        }

        public List<PictureAnalysisProductReportEntity> GetRecordList(PictureAnalysisProductReportEntity searchContext, ExceptionMessage message)
        {
            return _PictureAnalysisProductReportRepo.GetSPData(new
            {
                @Prpt_cd = searchContext.RptCode,
                @Pproduct_id = searchContext.ProductId,
                @Pbegin_day_id = searchContext.BeginDayId,
                @Pend_day_id = searchContext.EndDayId,
                @Pcur_prd_ind = searchContext.CurrentPeriodIndicator
            }, true, message).EntityList;
        }

        public List<SelectionNumberSearchEntity> SelectionNumberSearch(SelectionNumberSearchEntity searchContext, ExceptionMessage message)
        {
            return _SelectionNumberSearchRepo.GetSPData(new { @product_id = searchContext.ProductId, @label_str = searchContext.Label, @pdate = searchContext.Date }, message).EntityList;
        }

        public void Add(PictureAnalysisProductReportEntity addEntity, ExceptionMessage message)
        {
            _PictureAnalysisProductReportAddRepo.SaveUpdateDeleteSPData(new
            {
                @Pproduct_id = addEntity.ProductId,
                @Pbegin_day_id = addEntity.BeginDayId,
                @Pend_day_id = addEntity.EndDayId,
                @Pcur_period_ind = addEntity.CurrentPeriodIndicator,
                @pbysource_ind = addEntity.SourceIndicator ? 1 : 0,
                @selection_id_str = addEntity.SelectionIDs,
                @Pfilter_id = addEntity.FilterId,
                @pchild_prod_ind = addEntity.IncludeRelatedIndicator ? 1 : 0
            }, message);
        }
    }
}