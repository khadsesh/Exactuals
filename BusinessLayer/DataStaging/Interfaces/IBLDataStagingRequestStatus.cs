using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLDataStagingRequestStatus
    {
        List<DataStagingRequestStatusEntity> GetRecordList(DataStagingRequestStatusEntity searchContext, ExceptionMessage message);
        DataStagingRequestStatusEntity GetRecordDetail(DataStagingRequestStatusEntity searchContext, ExceptionMessage message);
        void UpdateProcessMode(int requestId, ExceptionMessage message);
        void UpdateRequestStatus(int requestId, ExceptionMessage message);
        List <DataStagingRequestStatusErrorEntity> GetDataStagingRequestStatusErrorList(object objparams, ExceptionMessage message);
    }
}