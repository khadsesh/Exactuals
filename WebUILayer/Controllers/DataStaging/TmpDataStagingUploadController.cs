using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utilities;
using System;

namespace WebUILayer.Controllers.DataStaging
{
    public class TmpDataStagingUploadController : PageController<TmpDataStagingUploadEntity>
    {
        private readonly IBLTmpDataStagingUpload _BLLogicClass;
        private readonly IConfig _config;
        public TmpDataStagingUploadController(IBLTmpDataStagingUpload blTmpDataStagingUpload, IConfig config)
        {
            _BLLogicClass = blTmpDataStagingUpload;
            _config = config;
        }

        protected override TmpDataStagingUploadEntity GetRecordDetail(TmpDataStagingUploadEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<TmpDataStagingUploadEntity> GridSearch(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetTmpDataStagingUploadList(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(TmpDataStagingUploadEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            TmpDataStagingUploadEntity getEntity = _BLLogicClass.GetDetail(searchModel, message);
            SaveFile(searchModel.ControlFileContent, getEntity.ControlFileName, _config.STGAdjustmentFolderPath);
            SaveFile(searchModel.DataFileContent, getEntity.DataFileName, _config.STGAdjustmentFolderPath);           
        }
    }
}
