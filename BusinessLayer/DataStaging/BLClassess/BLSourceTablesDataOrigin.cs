using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSourceTablesDataOrigin : IBLSourceTablesDataOrigin
    {
        private readonly ISourceTablesDataOriginRepository _SourceTablesDataOriginRepo;
        private readonly ISourceTablesDataOriginDetailRepository _SourceTablesDataOriginDetailRepo;
        private readonly ISourceTablesDataOriginAUDRepository _SourceTablesDataOriginAUDRepo;

        public BLSourceTablesDataOrigin(ISourceTablesDataOriginRepository SourceTablesDataOriginRepo, ISourceTablesDataOriginDetailRepository SourceTablesDataOriginDetailRepo, ISourceTablesDataOriginAUDRepository SourceTablesDataOriginAUDRepo)
        {
            _SourceTablesDataOriginRepo = SourceTablesDataOriginRepo;
            _SourceTablesDataOriginDetailRepo = SourceTablesDataOriginDetailRepo;
            _SourceTablesDataOriginAUDRepo = SourceTablesDataOriginAUDRepo;
        }

        public List<SourceTablesDataOriginEntity> GetRecordList(SourceTablesDataOriginEntity searchContext, ExceptionMessage message)
        {
            return _SourceTablesDataOriginRepo.GetSPData(
                new
                {
                    @Pdata_origin_source_cd = searchContext.DataOriginSourceCode,
                }, true, message).EntityList;
        }

        public SourceTablesDataOriginEntity GetRecordDetail(SourceTablesDataOriginEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesDataOriginEntity> ModelData = _SourceTablesDataOriginDetailRepo.GetSPData(
              new
              {
                  @Pdata_origin_source_cd = searchContext.DataOriginSourceCode,
                  @Pdata_origin_cd = searchContext.DataOriginCode,
              }
              , true, message);

            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }

        public void Add(SourceTablesDataOriginEntity sourceTablesDataOriginEntity, ExceptionMessage message)
        {
           _SourceTablesDataOriginAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(sourceTablesDataOriginEntity, BusinessUtilities.Add), message);
        }

        public SourceTablesDataOriginEntity Update(SourceTablesDataOriginEntity sourceTablesDataOriginSourceEntity, ExceptionMessage message)
        {
            return _SourceTablesDataOriginAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(sourceTablesDataOriginSourceEntity, BusinessUtilities.Edit), message).Entity;
        }

        public void Delete(SourceTablesDataOriginEntity entity, ExceptionMessage message)
        {
           _SourceTablesDataOriginAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Delete), true, message);
        }

        private object SetSaveUpdateParams(SourceTablesDataOriginEntity newEntity, char action)
        {
            return new
            {
                @Pdata_origin_source_cd = newEntity.DataOriginSourceCode,
                @Pdata_origin_cd = newEntity.DataOriginCode,
                @Pdata_origin_type_cd = newEntity.DataOriginTypeCode,
                @Pdata_origin_desc = newEntity.Description,
                @PAction = action
            };
        }
    }
}