using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLQueueUsage
    {
        List<QueueUsageGridModel> GetRecordList(QueueUsageEntity searchContext, ExceptionMessage message);
        QueueUsageEntity GetRecordDetail(QueueUsageEntity searchContext, ExceptionMessage message);
        List<MarketSelectionEntity> MarketSelectionSearch(MarketSelectionEntity searchContext, ExceptionMessage message);
        QueueUsageEntity Update(QueueUsageEntity entity, ExceptionMessage message);
        void Add(QueueUsageEntity entity, ExceptionMessage message);
    }
}