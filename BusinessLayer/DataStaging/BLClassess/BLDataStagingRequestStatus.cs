using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLDataStagingRequestStatus : IBLDataStagingRequestStatus
    {
        private readonly IDataStagingRequestStatusRepository _DataStagingRequestStatusRepo;
        private readonly IDataStagingRequestStatusAUDModeRepository _DataStagingRequestStatusAUDModeRepo;
        private readonly IDataStagingRequestStatusAUDStatusRepository _DataStagingRequestStatusAUDStatusRepo;
        private readonly IDataStagingRequestStatusErrorRepository _DataStagingRequestStatusErrorRepo;
               
        private const string errorDetail = "D";
        private const string errorHeader = "H";

        public BLDataStagingRequestStatus(
            IDataStagingRequestStatusRepository DataStagingRequestStatusRepo,
            IDataStagingRequestStatusAUDModeRepository DataStagingRequestStatusAUDModeRepo,
            IDataStagingRequestStatusAUDStatusRepository DataStagingRequestStatusAUDStatusRepo,
            IDataStagingRequestStatusErrorRepository DataStagingRequestStatusErrorRepo
            )
        {
            _DataStagingRequestStatusRepo = DataStagingRequestStatusRepo;
            _DataStagingRequestStatusAUDModeRepo = DataStagingRequestStatusAUDModeRepo;
            _DataStagingRequestStatusAUDStatusRepo = DataStagingRequestStatusAUDStatusRepo;
            _DataStagingRequestStatusErrorRepo = DataStagingRequestStatusErrorRepo;

        }

        public DataStagingRequestStatusEntity GetRecordDetail(DataStagingRequestStatusEntity searchContext, ExceptionMessage message)
        {
            List<DataStagingRequestStatusErrorEntity> lst = GetDataStagingRequestStatusErrorList(new { @Prequest_id = searchContext.RequestId, @PType = errorDetail }, message);
            searchContext.DataStagingRequestStatusErrorEntity.lstErrorDesc = (from result in lst
                                                                              select new ErrorDesc
                                                                              {
                                                                                  ErrorCode = result.ErrorCode,
                                                                                  ErrorDescription = result.ErrorDescription
                                                                              }).ToList();
            lst = GetDataStagingRequestStatusErrorList(new { @Prequest_id = searchContext.RequestId, @PType = errorHeader }, message);
            searchContext.DataStagingRequestStatusErrorEntity.ErrorHeader = (lst != null && lst.Count > 0) ? lst[0].ErrorHeader : "";
            return searchContext;
        }

        public List<DataStagingRequestStatusErrorEntity> GetDataStagingRequestStatusErrorList(object objparams, ExceptionMessage message)
        {
            MainViewModel<DataStagingRequestStatusErrorEntity> ModelData = null;
            ModelData = _DataStagingRequestStatusErrorRepo.GetSPData(objparams, true, message);           
            return ModelData.EntityList;
        }

        public List<DataStagingRequestStatusEntity> GetRecordList(DataStagingRequestStatusEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<DataStagingRequestStatusEntity> ModelData = _DataStagingRequestStatusRepo.GetSPData(
                new
                {
                    @Pperiod_end_day_id = searchContext.PeriodEndDayId,
                    @Paction_task_id = searchContext.ActionTaskId,
                    @Pprocess_mode = Convert.ToInt32(searchContext.ProcessModeId),
                    @Prequested_by = searchContext.RequestedBy,
                    @Prequested_day_id = searchContext.RequestedDayId,
                    @Prequest_status = searchContext.RequestStatusId,
                    @Psource_cd = searchContext.SourceCodeId,
                }
                , true, message);
            return ModelData.EntityList;
        }

        public void UpdateProcessMode(int requestId, ExceptionMessage message)
        {
            _DataStagingRequestStatusAUDModeRepo.SaveUpdateDeleteSPData(new
            {
                @Prequest_id = requestId,
            }, message);
        }

        public void UpdateRequestStatus(int requestId, ExceptionMessage message)
        {
            _DataStagingRequestStatusAUDStatusRepo.SaveUpdateDeleteSPData(new
            {
                @Prequest_id = requestId,
            }, message);
        }
    }
}