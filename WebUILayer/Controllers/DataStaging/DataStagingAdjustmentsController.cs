using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utilities;
using System;

namespace WebUILayer.Controllers.DataStaging
{
    public class DataStagingAdjustmentsController : PageController<DataStagingAdjustmentsEntity>
    {
        private readonly IBLDataStagingAdjustments _BLLogicClass;
        private readonly IConfig _config;

        public DataStagingAdjustmentsController(IBLDataStagingAdjustments blDataStagingAdjustments, IConfig config )
        {
            _BLLogicClass = blDataStagingAdjustments;
            _config = config;
        }

        protected override DataStagingAdjustmentsEntity GetRecordDetail(DataStagingAdjustmentsEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<DataStagingAdjustmentsEntity> GridSearch(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetDataStagingAdjustmentsList(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(DataStagingAdjustmentsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            DataStagingAdjustmentsEntity uploadedFileDetails = _BLLogicClass.GetDetail(searchModel, message);
            SaveFile(searchModel.FileContent, uploadedFileDetails.UploadFileName, _config.STGAdjustmentFolderPath);            
        }
    }
}
