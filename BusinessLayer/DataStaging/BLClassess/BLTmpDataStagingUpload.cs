using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLTmpDataStagingUpload : IBLTmpDataStagingUpload
    {
        private readonly ITmpDataStagingUploadRepository _TmpDataStagingUploadRepo;
        private readonly ITmpDataStagingUploadAUDRepository _TmpDataStagingUploadAUDRepo;

        public BLTmpDataStagingUpload(ITmpDataStagingUploadRepository TmpDataStagingUploadRepo, ITmpDataStagingUploadAUDRepository TmpDataStagingUploadAUDRepo)
        {
            _TmpDataStagingUploadRepo = TmpDataStagingUploadRepo;
            _TmpDataStagingUploadAUDRepo = TmpDataStagingUploadAUDRepo;
        }

        public List<TmpDataStagingUploadEntity> GetTmpDataStagingUploadList(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message)
        {
            return _TmpDataStagingUploadRepo.GetSPData(new { }, message).EntityList.OrderByDescending(list => list.UploadDateTime).ToList();
        }

        public TmpDataStagingUploadEntity GetDetail(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message)
        {
            MainViewModel<TmpDataStagingUploadEntity> ModelData = _TmpDataStagingUploadAUDRepo.GetSPData(new
            {
                @pupload_file_id = SearchContext.UploadFileId,
                @puser_filename = SearchContext.DataFileName,
                @pfin_source_ind = SearchContext.SourceIndicator,
                @paction = BusinessUtilities.Add,
            }, false, message);
            return ModelData.EntityList != null ?  ModelData.EntityList.FirstOrDefault(): null;
        }
    }
}