using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utilities;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class AuditMappingController : PageController <AuditMappingEntity>
    {
        private readonly IBLAuditMapping _BLLogicClass;
        private readonly IConfig _config;

        public AuditMappingController(IBLAuditMapping blAuditMapping, IConfig config)
        {
            _BLLogicClass = blAuditMapping;
            _config = config;
        }

        protected override List<AuditMappingEntity> GridSearch(AuditMappingEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override AuditMappingEntity GetRecordDetail(AuditMappingEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            searchModel.UserId = message.UserIdentity.UserId;
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override AuditMappingEntity InternalUpdateExistingDetails(AuditMappingEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            SaveFile(newEntity.MappingFileContent, newEntity.MappingFileName, _config.STGAdjustmentFolderPath);
            return _BLLogicClass.Update(newEntity, message);
        }
    }
}
