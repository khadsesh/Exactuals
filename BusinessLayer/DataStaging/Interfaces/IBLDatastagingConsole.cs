using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLDataStagingConsole
    {
        List<DataStagingConsoleEntity> GetRecordList(DataStagingConsoleEntity searchContext, ExceptionMessage message);
        List<DataStagingConsoleClosePeriodEntity> GetClosePeriodRecordList(DataStagingConsoleClosePeriodEntity searchContext, ExceptionMessage message);
        List<DataStagingConsoleCheckDependencyEntity> GetDependencyRecordList(DataStagingConsoleCheckDependencyEntity searchContext, ExceptionMessage message);
        DataStagingConsoleEntity Update(DataStagingConsoleEntity dataStagingConsoleEntity, ExceptionMessage message);
        void UpdateClosePeriod(DataStagingConsoleClosePeriodUpdateEntity dataStagingConsoleClosePeriodUpdateEntity, ExceptionMessage message);
        DataStagingConsoleRollForwardDetailEntity GetRollForwardDetail(DataStagingConsoleRollForwardDetailEntity searchContext, ExceptionMessage message);
        DataStagingConsoleEntity GetRecordDetail(DataStagingConsoleEntity searchContext, ExceptionMessage message);

    }
}
