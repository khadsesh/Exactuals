using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Process Monitor
    public class ProcessMonitorController : TreePageController<ProcessMonitorTreeModel, ProcessMonitorEntity>
    {
        private readonly IBLProcessMonitor _BLLogicClass;

        public ProcessMonitorController(IBLProcessMonitor bLProcessMonitor)
        {
            _BLLogicClass = bLProcessMonitor;
        }

        protected override ProcessMonitorEntity GetRecordDetail(ProcessMonitorEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetailList(searchModel, message);
        }

        protected override List<ProcessMonitorEntity> GridSearch(ProcessMonitorEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<ProcessMonitorEntity> gridList = new List<ProcessMonitorEntity>();
            gridList.Add(_BLLogicClass.GetRecordDetailList(searchContext, message));
            return gridList;
        }

        protected override List<ProcessMonitorTreeModel> TreeSearch(ProcessMonitorTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(ProcessMonitorTreeModel sourceObj, ProcessMonitorTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.NodeLevelNumber2 = sourceObj.NodeLevelNumber2;
            destinationObj.NodeLevelNumber3 = sourceObj.NodeLevelNumber3;
        }
    }

    public class ProcessMonitorActionsController : GridController<ProcessMonitorActionEntity, ProcessMonitorActionGridModel>
    {

        private readonly IBLProcessMonitorActions _BLLogicClass;

        public ProcessMonitorActionsController(IBLProcessMonitorActions bLProcessMonitorActions)
        {
            _BLLogicClass = bLProcessMonitorActions;
        }
        protected override ProcessMonitorActionEntity GetRecordDetail(ProcessMonitorActionEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<ProcessMonitorActionGridModel> GridSearch(ProcessMonitorActionEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ProcessMonitorActionEntity InternalUpdateExistingDetails(ProcessMonitorActionEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            message.OutParam = _BLLogicClass.GetRecordList(updatedEntity,message);
            return updatedEntity;
        }
    }
    #endregion

    #region Process Monitor Offline
    public class ProcessMonitorOfflineController : PageController<ProcessMonitorOfflineEntity>
    {

        private readonly IBLProcessMonitorOffline _BLLogicClass;

        public ProcessMonitorOfflineController(IBLProcessMonitorOffline bLProcessMonitorOffline)
        {
            _BLLogicClass = bLProcessMonitorOffline;
        }

        protected override List<ProcessMonitorOfflineEntity> GridSearch(ProcessMonitorOfflineEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }
        protected override ProcessMonitorOfflineEntity GetRecordDetail(ProcessMonitorOfflineEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ProcessMonitorOfflineEntity InternalUpdateExistingDetails(ProcessMonitorOfflineEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion
}