using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLDataStagingAdjustments : IBLDataStagingAdjustments
    {
        private readonly IDataStagingAdjustmentsRepository _DataStagingAdjustmentsRepo;
        private readonly IDataStagingAdjustmentsAUDRepository _DataStagingAdjustmentsAUDRepo;

        public BLDataStagingAdjustments(IDataStagingAdjustmentsRepository DataStagingAdjustmentsRepo, IDataStagingAdjustmentsAUDRepository DataStagingAdjustmentsAUDRepo)
        {
            _DataStagingAdjustmentsRepo = DataStagingAdjustmentsRepo;
            _DataStagingAdjustmentsAUDRepo = DataStagingAdjustmentsAUDRepo;
        }

        public List<DataStagingAdjustmentsEntity> GetDataStagingAdjustmentsList(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            return _DataStagingAdjustmentsRepo.GetSPData(new { }, message).EntityList.OrderByDescending(list => list.UploadDateTime).ToList();
        }

        public DataStagingAdjustmentsEntity GetDetail(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            MainViewModel<DataStagingAdjustmentsEntity> ModelData = _DataStagingAdjustmentsAUDRepo.GetSPData(new
            {
                @puser_filename = SearchContext.UserFileName,
                @pfin_source_ind = SearchContext.SourceIndex,
                @paction = BusinessUtilities.Add,
            }, false, message);

            return ModelData.EntityList!=null ? ModelData.EntityList.FirstOrDefault(): null;
        }
    }
}
