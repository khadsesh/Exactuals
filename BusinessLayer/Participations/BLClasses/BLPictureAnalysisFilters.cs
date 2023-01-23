using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLPictureAnalysisFilters : IBLPictureAnalysisFilters
    {
        private readonly IPictureAnalysisFiltersRepository _PictureAnalysisFiltersRepo;
        private readonly IPictureAnalysisFiltersDetailRepository _PictureAnalysisFiltersDetailRepo;
        private readonly IPictureAnalysisFiltersAUDRepository _PictureAnalysisFiltersAUDRepo;

        public BLPictureAnalysisFilters(IPictureAnalysisFiltersRepository PictureAnalysisFiltersRepo, IPictureAnalysisFiltersDetailRepository PictureAnalysisFiltersDetailRepo, IPictureAnalysisFiltersAUDRepository PictureAnalysisFiltersAUDRepo)
        {
            _PictureAnalysisFiltersRepo = PictureAnalysisFiltersRepo;
            _PictureAnalysisFiltersDetailRepo = PictureAnalysisFiltersDetailRepo;
            _PictureAnalysisFiltersAUDRepo = PictureAnalysisFiltersAUDRepo;
        }

        public List<PictureAnalysisFiltersEntity> GetRecordList(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersRepo.GetSPData(new { }, message).EntityList;
        }

        public PictureAnalysisFiltersEntity GetRecordDetail(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PictureAnalysisFiltersEntity> ModelData = _PictureAnalysisFiltersDetailRepo.GetSPData(new { @Pfilter_id = searchContext.FilterId, }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(PictureAnalysisFiltersEntity addEntity, ExceptionMessage message)
        {
            _PictureAnalysisFiltersAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public PictureAnalysisFiltersEntity Update(PictureAnalysisFiltersEntity updateEntity, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public PictureAnalysisFiltersEntity Delete(PictureAnalysisFiltersEntity deleteEntity, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(PictureAnalysisFiltersEntity entity, char action)
        {
            return new
            {
                @Pfilter_id = entity.FilterId,
                @Pfilter_desc = entity.FilterDescription,
                @PAction = action
            };
        }
    }

    public class BLPictureAnalysisFiltersIncludeExclude : IBLPictureAnalysisFiltersIncludeExclude
    {
        private readonly IPictureAnalysisFiltersIncludeExcludeRepository _PictureAnalysisFiltersIncludeExcludeRepo;
        private readonly IPictureAnalysisFiltersIncludeExcludeDetailRepository _PictureAnalysisFiltersIncludeExcludeDetailRepo;
        private readonly IPictureAnalysisFiltersIncludeExcludeAUDRepository _PictureAnalysisFiltersIncludeExcludeAUDRepo;

        public BLPictureAnalysisFiltersIncludeExclude(IPictureAnalysisFiltersIncludeExcludeRepository PictureAnalysisFiltersIncludeExcludeRepo, IPictureAnalysisFiltersIncludeExcludeDetailRepository PictureAnalysisFiltersIncludeExcludeDetailRepo, IPictureAnalysisFiltersIncludeExcludeAUDRepository PictureAnalysisFiltersIncludeExcludeAUDRepo)
        {
            _PictureAnalysisFiltersIncludeExcludeRepo = PictureAnalysisFiltersIncludeExcludeRepo;
            _PictureAnalysisFiltersIncludeExcludeDetailRepo = PictureAnalysisFiltersIncludeExcludeDetailRepo;
            _PictureAnalysisFiltersIncludeExcludeAUDRepo = PictureAnalysisFiltersIncludeExcludeAUDRepo;
        }

        public List<PictureAnalysisFiltersIncludeExcludeEntity> GetRecordList(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersIncludeExcludeRepo.GetSPData(new { @Pfilter_id = searchContext.FilterId }, message).EntityList;
        }

        public PictureAnalysisFiltersIncludeExcludeEntity GetRecordDetail(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PictureAnalysisFiltersIncludeExcludeEntity> ModelData = _PictureAnalysisFiltersIncludeExcludeDetailRepo.GetSPData(new { @Pfilter_exclude_id = searchContext.FilterExcludeId, }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(PictureAnalysisFiltersIncludeExcludeEntity addEntity, ExceptionMessage message)
        {
            _PictureAnalysisFiltersIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public PictureAnalysisFiltersIncludeExcludeEntity Update(PictureAnalysisFiltersIncludeExcludeEntity updateEntity, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public PictureAnalysisFiltersIncludeExcludeEntity Delete(PictureAnalysisFiltersIncludeExcludeEntity deleteEntity, ExceptionMessage message)
        {
            return _PictureAnalysisFiltersIncludeExcludeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(PictureAnalysisFiltersIncludeExcludeEntity entity, char action)
        {
            return new
            {
                @Pfilter_id = entity.FilterId,
                @Pfilter_exclude_id = entity.FilterExcludeId,
                @Pinclude_ind = entity.IncludeIndicator,
                @Pexclude_desc = entity.ExcludeDescription,
                @Pr2m_group_cd = entity.R2mGroupCode,
                @Pterr_cd = entity.TerritoryCode,
                @Psource_cd = entity.SourceCode,
                @Pvideo_ind = entity.VideoIndicator,
                @Plabel_cd = entity.LabelCode,
                @Pdata_origin_source_cd = entity.DataOriginSourceCode,
                @Pdata_origin_cd = entity.DataOriginCode,
                @Pcoll_type_cd = entity.CollectionTypeCode,
                @Prev_type_cd = entity.RevenueTypeCode,
                @Pdist_channel_id = entity.DistChannelId,
                @Psales_category = entity.SalesCategoryCode,
                @PAction = action
            };
        }
    }
}
