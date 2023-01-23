using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLReportsPictureRecon : IBLReportsPictureRecon
    {
        private readonly IReportsPictureReconRetrieveRepository _ReportsPictureReconRetrieveRepo;
        private readonly IReportsPictureReconAUDRepository _ReportsPictureReconAUDRepo;

        public BLReportsPictureRecon(IReportsPictureReconRetrieveRepository ReportsPictureReconRetrieveRepository, IReportsPictureReconAUDRepository ReportsPictureReconAUDRepository)
        {
            _ReportsPictureReconRetrieveRepo = ReportsPictureReconRetrieveRepository;
            _ReportsPictureReconAUDRepo = ReportsPictureReconAUDRepository;
        }

        public ReportsPictureReconEntity GetRecordList(ReportsPictureReconEntity SearchContext, ExceptionMessage message)
        {
            if (SearchContext.Mode.ToString().ToUpper() == "R")
            {
                SearchContext.reportsPictureReconRetrieveEntity = _ReportsPictureReconRetrieveRepo.GetSPData(new
                {
                    @Product_id = SearchContext.ProductId,
                    @day_dt = SearchContext.DayId.ToString(),
                    @mpm_number = SearchContext.MpmNumber

                }, false, message).EntityList;
            }
            return SearchContext;
        }

        public void Add(ReportsPictureReconEntity reportsPictureReconEntity, ExceptionMessage message)
        {
            MainViewModel<ReportsPictureReconEntity> ModelData = _ReportsPictureReconAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(reportsPictureReconEntity), message);
        }

        private object SetSaveUpdateParams(ReportsPictureReconEntity newEntity)
        {
            return new
            {
                @Product_id = newEntity.ProductId,
                @day_id = newEntity.DayId,
            };
        }
    }
}