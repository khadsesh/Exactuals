using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class StmtIncomingGroupController : GridController<StmtIncomingGroupDetailEntity, StmtIncomingGroupGridModel>
    {
        private readonly IBLStmtIncomingGroup _BLLogicClass;

        public StmtIncomingGroupController(IBLStmtIncomingGroup blStmtIncomingGrp)
        {
            _BLLogicClass = blStmtIncomingGrp;
        }

        protected override StmtIncomingGroupDetailEntity GetRecordDetail(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override List<StmtIncomingGroupGridModel> GridSearch(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(StmtIncomingGroupDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override StmtIncomingGroupDetailEntity InternalUpdateExistingDetails(StmtIncomingGroupDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(StmtIncomingGroupDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class StmtIncomingGroupViewPymtController : GridController<StmtIncomingGroupPymtDetailEntity, StmtIncomingGroupPymtGridModel>
    {
        private readonly IBLStmtIncomingGroupPymt _BLLogicClass;

        public StmtIncomingGroupViewPymtController(IBLStmtIncomingGroupPymt blStmtIncomingGrp)
        {
            _BLLogicClass = blStmtIncomingGrp;
        }

        protected override List<StmtIncomingGroupPymtGridModel> GridSearch(StmtIncomingGroupPymtDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtIncomingGroupPymtDetailEntity GetRecordDetail(StmtIncomingGroupPymtDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override StmtIncomingGroupPymtDetailEntity InternalUpdateExistingDetails(StmtIncomingGroupPymtDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    public class StmtIncomingActiveFrequencyController : GridController<StmtIncomingGroupFreqDetailEntity, StmtIncomingGroupFreqGridModel>
    {
        private readonly IBLStmtIncomingGroupFreq _BLLogicClass;

        public StmtIncomingActiveFrequencyController(IBLStmtIncomingGroupFreq blStmtIncomingGrp)
        {
            _BLLogicClass = blStmtIncomingGrp;
        }

        protected override StmtIncomingGroupFreqDetailEntity GetRecordDetail(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override List<StmtIncomingGroupFreqGridModel> GridSearch(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtIncomingGroupFreqDetailEntity InternalUpdateExistingDetails(StmtIncomingGroupFreqDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}
