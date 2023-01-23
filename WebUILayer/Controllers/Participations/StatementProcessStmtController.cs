using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{
    public class StatementProcessStmtController : PageController<StatementProcessStmtEntity>
    {
        private readonly IBLStatementProcessStmt _BLLogicClass;

        public StatementProcessStmtController(IBLStatementProcessStmt blStatementProcessStmt)
        {
            _BLLogicClass = blStatementProcessStmt;
        }

        protected override StatementProcessStmtEntity GetRecordDetail(StatementProcessStmtEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<StatementProcessStmtEntity> GridSearch(StatementProcessStmtEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);            
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StatementProcessStmtEntity InternalUpdateExistingDetails(StatementProcessStmtEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (updatedEntity != null)
                updatedEntity.UserId = message.UserIdentity.UserId;
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}
