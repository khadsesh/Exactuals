using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLTmpDataStagingUpload
    {
        List<TmpDataStagingUploadEntity> GetTmpDataStagingUploadList(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message);
        TmpDataStagingUploadEntity GetDetail(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message);
    }
}
