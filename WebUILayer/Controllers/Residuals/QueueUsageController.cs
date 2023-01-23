using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utilities;

namespace WebUILayer.Controllers.Residuals
{
    public class QueueUsageController : GridController<QueueUsageEntity, QueueUsageGridModel>
    {
        private readonly IBLQueueUsage _BLLogicClass;
        public QueueUsageController(IBLQueueUsage bLQueueUsage)
        {
            _BLLogicClass = bLQueueUsage;
        }

        protected override List<QueueUsageGridModel> GridSearch(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override QueueUsageEntity GetRecordDetail(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override QueueUsageEntity InternalUpdateExistingDetails(QueueUsageEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(QueueUsageEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(updatedEntity, message);
        }
    }

    public class QueueUsageUploadUsageController : PageController<QueueUsageEntity>
    {
        private readonly IBLQueueUsage _BLLogicClass;
        private readonly IConfig _config;
        public QueueUsageUploadUsageController(IBLQueueUsage bLQueueUsage, IConfig config)
        {
            _BLLogicClass = bLQueueUsage;
            _config = config;
        }

        protected override List<QueueUsageEntity> GridSearch(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override QueueUsageEntity GetRecordDetail(QueueUsageEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(QueueUsageEntity updatedEntity, ExceptionMessage message)
        {
            if (!System.IO.File.Exists(_config.STGAdjustmentFolderPath + updatedEntity.FileName))
            {
                SetUserIdentity(message);
                SaveFile(updatedEntity.FileContent, updatedEntity.FileName, _config.STGAdjustmentFolderPath);
                _BLLogicClass.Add(updatedEntity, message);
            }
            else
            {
                message.Fail();
                message.UserMessages.Add("File Path -" + updatedEntity.FileName);
                message.LastUserMessage = "Upload failed.  This filename already exists on the server.";
            }
        }
    }
}