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
    public class BLDataStagingConsole : IBLDataStagingConsole
    {
        private readonly IDataStagingConsoleRepository _DataStagingConsoleRepo;
        private readonly IDataStagingConsoleClosePeriodRepository _DataStagingConsoleClosePeriodRepo;
        private readonly IDataStagingConsoleAUDRepository _DataStagingConsoleAUDRepo;
        private readonly IDataStagingConsoleCheckDependencyRepository _DataStagingConsoleCheckDependencyRepo;
        private readonly IDataStagingConsoleClosePeriodAUDRepository _DataStagingConsoleClosePeriodAUDRepo;
        private readonly IDataStagingConsoleRoleForwardDetailRepository _DataStagingConsoleRoleForwardDetailRepo;
        private readonly IDataStagingRequestStatusErrorRepository _DataStagingRequestStatusErrorRepo;
        private readonly IBLDataStagingRequestStatus _bLDataStagingRequestStatus;

        private const string errorDetail = "D";
        private const string errorHeader = "H";
        public BLDataStagingConsole
            (
            IDataStagingConsoleRepository DataStagingConsoleRepo,
            IDataStagingConsoleClosePeriodRepository DataStagingConsoleClosePeriodRepo,
            IDataStagingConsoleAUDRepository DataStagingConsoleAUDRepo,
            IDataStagingConsoleCheckDependencyRepository DataStagingConsoleCheckDependencyRepo,
            IDataStagingConsoleClosePeriodAUDRepository DataStagingConsoleClosePeriodAUDRepo,
            IDataStagingConsoleRoleForwardDetailRepository DataStagingConsoleRoleForwardDetailRepo,
            IDataStagingRequestStatusErrorRepository DataStagingRequestStatusErrorRepo,
            IBLDataStagingRequestStatus bLDataStagingRequestStatus
            )
        {
            _DataStagingConsoleRepo = DataStagingConsoleRepo;
            _DataStagingConsoleClosePeriodRepo = DataStagingConsoleClosePeriodRepo;
            _DataStagingConsoleAUDRepo = DataStagingConsoleAUDRepo;
            _DataStagingConsoleCheckDependencyRepo = DataStagingConsoleCheckDependencyRepo;
            _DataStagingConsoleClosePeriodAUDRepo = DataStagingConsoleClosePeriodAUDRepo;
            _DataStagingConsoleRoleForwardDetailRepo = DataStagingConsoleRoleForwardDetailRepo;
            _DataStagingRequestStatusErrorRepo = DataStagingRequestStatusErrorRepo;
            _bLDataStagingRequestStatus = bLDataStagingRequestStatus;
        }

        public List<DataStagingConsoleEntity> GetRecordList(DataStagingConsoleEntity searchContext, ExceptionMessage message)
        {
            return _DataStagingConsoleRepo.GetSPData(
             new
             {
                 @Pperiod_end_day_id = searchContext.PeriodEndDayId,
                 @Paction_task_id = searchContext.ActionTaskId,
                 @Psource_type_cd = searchContext.SourceTypeCode
             }
             , true, message).EntityList;
        }
        public DataStagingConsoleEntity Update(DataStagingConsoleEntity dataStagingConsoleEntity, ExceptionMessage message)
        {
            return _DataStagingConsoleAUDRepo.SaveUpdateDeleteSPData(
           new
           {
               @Pperiod_end_day_id = dataStagingConsoleEntity.DataStagingConsoleUpdateEntity.PeriodEndDayId,
               @Paction_task_id = dataStagingConsoleEntity.DataStagingConsoleUpdateEntity.ActionTaskId,
               @Pprocess_mode = Convert.ToInt32(dataStagingConsoleEntity.DataStagingConsoleUpdateEntity.ProcessMode),
               @Pdetail_row_str = dataStagingConsoleEntity.DataStagingConsoleUpdateEntity.DetailRowString,
               @Proll_forward_day_id = dataStagingConsoleEntity.DataStagingConsoleUpdateEntity.RollForwardDayId
           }, true, message).Entity;

        }
        public List<DataStagingConsoleClosePeriodEntity> GetClosePeriodRecordList(DataStagingConsoleClosePeriodEntity searchContext, ExceptionMessage message)
        {
            return _DataStagingConsoleClosePeriodRepo.GetSPData(
            new
            {
                @Pperiod_end_day_id = searchContext.PeriodEndDayId
            }
            , true, message).EntityList;
        }
        public List<DataStagingConsoleCheckDependencyEntity> GetDependencyRecordList(DataStagingConsoleCheckDependencyEntity searchContext, ExceptionMessage message)
        {
            return _DataStagingConsoleCheckDependencyRepo.GetSPData(
             new
             {
                 @Source_cd = searchContext.SourceCode
             }
             , true, message).EntityList;
        }
        public void UpdateClosePeriod(DataStagingConsoleClosePeriodUpdateEntity dataStagingConsoleClosePeriodUpdateEntity, ExceptionMessage message)
        {
            _DataStagingConsoleClosePeriodAUDRepo.GetSPData(
           new
           {
               @Pperiod_end_day_id = dataStagingConsoleClosePeriodUpdateEntity.PeriodEndDayId
           }
           , true, message);
        }
        public DataStagingConsoleRollForwardDetailEntity GetRollForwardDetail(DataStagingConsoleRollForwardDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<DataStagingConsoleRollForwardDetailEntity> ModelData = _DataStagingConsoleRoleForwardDetailRepo.GetSPData(
              new
              {
                  @Pday_id = searchContext.DayId
              }
              , message);

            return ModelData != null ? ModelData.EntityList != null ? ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null : null : null;
        }
        public DataStagingConsoleEntity GetRecordDetail(DataStagingConsoleEntity searchContext, ExceptionMessage message)
        {
            List<DataStagingRequestStatusErrorEntity> lst = _bLDataStagingRequestStatus.GetDataStagingRequestStatusErrorList(new { @Prequest_id = searchContext.RequestId, @PType = errorDetail }, message);
            searchContext.DataStagingRequestStatusErrorEntity.lstErrorDesc = (from result in lst
                                                                              select new ErrorDesc
                                                                              {
                                                                                  ErrorCode = result.ErrorCode,
                                                                                  ErrorDescription = result.ErrorDescription
                                                                              }).ToList();
            lst = _bLDataStagingRequestStatus.GetDataStagingRequestStatusErrorList(new { @Prequest_id = searchContext.RequestId, @PType = errorHeader }, message);
            searchContext.DataStagingRequestStatusErrorEntity.ErrorHeader = (lst != null && lst.Count > 0) ? lst[0].ErrorHeader : "";
            return searchContext;
        }
    }
}