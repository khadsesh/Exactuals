using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Process Monitor
    public interface IBLProcessMonitor
    {
        List<ProcessMonitorTreeModel> GetRecordList(ProcessMonitorTreeModel searchContext, ExceptionMessage message);
        ProcessMonitorEntity GetRecordDetailList(ProcessMonitorEntity searchContext, ExceptionMessage message);
    }

    public interface IBLProcessMonitorActions
    {
        List<ProcessMonitorActionGridModel> GetRecordList(ProcessMonitorActionEntity searchContext, ExceptionMessage message);
        List<ProcessMonitorProductResortEnitiy> GetProductResortlList(ProcessMonitorActionEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Process Monitor Offline
    public interface IBLProcessMonitorOffline
    {
        List<ProcessMonitorOfflineEntity> GetRecordList(ProcessMonitorOfflineEntity searchContext, ExceptionMessage message);
        ProcessMonitorOfflineEntity Update(ProcessMonitorOfflineEntity entity, ExceptionMessage message);
    }
    #endregion
}