using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class AuditDSDrillDownController : PageController<AuditDSDrillDownEntity>
    {
        private readonly IBLAuditDSDrillDown _BLLogicClass;

        public AuditDSDrillDownController(IBLAuditDSDrillDown bLAuditDSDrillDown)
        {
            _BLLogicClass = bLAuditDSDrillDown;
        }

        protected override List<AuditDSDrillDownEntity> GridSearch(AuditDSDrillDownEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override AuditDSDrillDownEntity GetRecordDetail(AuditDSDrillDownEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(AuditDSDrillDownEntity entity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (entity != null)
                entity.SystemUserId = message.UserIdentity.UserId;
            _BLLogicClass.SubmitRequest(entity, message);
        }
    }
}