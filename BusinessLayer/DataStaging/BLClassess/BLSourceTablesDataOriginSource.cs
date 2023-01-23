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
    public class BLSourceTablesDataOriginSource : IBLSourceTablesDataOriginSource
    {
        private readonly ISourceTablesDataOriginSourceRepository _SourceTablesDataOriginSourceRepo;
        private readonly ISourceTablesDataOriginSourceDetailRepository _SourceTablesDataOriginSourceDetailRepo;
        private readonly ISourceTablesDataOriginSourceAUDRepository _SourceTablesDataOriginSourceAUDRepo;

        public BLSourceTablesDataOriginSource(ISourceTablesDataOriginSourceRepository SourceTablesDataOriginSourceRepo, ISourceTablesDataOriginSourceDetailRepository SourceTablesDataOriginSourceDetailRepo, ISourceTablesDataOriginSourceAUDRepository SourceTablesDataOriginSourceAUDRepo)
        {
            _SourceTablesDataOriginSourceRepo = SourceTablesDataOriginSourceRepo;
            _SourceTablesDataOriginSourceDetailRepo = SourceTablesDataOriginSourceDetailRepo;
            _SourceTablesDataOriginSourceAUDRepo = SourceTablesDataOriginSourceAUDRepo;

        }

        public List<SourceTablesDataOriginSourceEntity> GetRecordList(SourceTablesDataOriginSourceEntity searchContext, ExceptionMessage message)
        {
            return _SourceTablesDataOriginSourceRepo.GetSPData(new { @Ptype_ind = 0 }, true, message).EntityList;
        }

        public SourceTablesDataOriginSourceEntity GetRecordDetail(SourceTablesDataOriginSourceEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesDataOriginSourceEntity> ModelData = _SourceTablesDataOriginSourceDetailRepo.GetSPData(
              new
              {
                  @Pdata_origin_source_cd = searchContext.DataOriginSourceCode,
              }
              , true, message);

            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SourceTablesDataOriginSourceEntity sourceTablesDataOriginSourceEntity, ExceptionMessage message)
        {
            _SourceTablesDataOriginSourceAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(sourceTablesDataOriginSourceEntity, BusinessUtilities.Add), message);
        }

        public SourceTablesDataOriginSourceEntity Update(SourceTablesDataOriginSourceEntity sourceTablesDataOriginSourceEntity, ExceptionMessage message)
        {
            return _SourceTablesDataOriginSourceAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(sourceTablesDataOriginSourceEntity, BusinessUtilities.Edit), message).Entity;
        }

        public void Delete(SourceTablesDataOriginSourceEntity entity, ExceptionMessage message)
        {
            _SourceTablesDataOriginSourceAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Delete), true, message);
        }

        private object SetSaveUpdateParams(SourceTablesDataOriginSourceEntity newEntity, char action)
        {
            return new
            {
                @Pdata_origin_source_cd = newEntity.DataOriginSourceCode,
                @Pdata_origin_source_desc = newEntity.Description,
                @PAction = action
            };
        }
    }
}