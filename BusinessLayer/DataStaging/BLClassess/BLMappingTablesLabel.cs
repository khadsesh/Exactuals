using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLMappingTablesLabel : IBLMappingTablesLabel
    {
        private readonly IMappingTablesLabelRepository _MappingTablesLabelRepo;
        private readonly IMappingTablesLabelDetailRepository _MappingTablesLabelDetailRepo;
        private readonly IMappingTablesLabelAUDRepository _MappingTablesLabelAUDRepo;

        public BLMappingTablesLabel(IMappingTablesLabelRepository MappingTablesLabelRepo, IMappingTablesLabelDetailRepository MappingTablesLabelDetailRepo, IMappingTablesLabelAUDRepository MappingTablesLabelAUDRepo)
        {
            _MappingTablesLabelRepo = MappingTablesLabelRepo;
            _MappingTablesLabelDetailRepo = MappingTablesLabelDetailRepo;
            _MappingTablesLabelAUDRepo = MappingTablesLabelAUDRepo;
        }

        public List<MappingTablesLabelEntity> GetRecordList(MappingTablesLabelEntity searchContext, ExceptionMessage message)
        {
            return _MappingTablesLabelRepo.GetSPData(new { }, true, message).EntityList;
        }

        public MappingTablesLabelEntity GetRecordDetail(MappingTablesLabelEntity SearchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesLabelEntity> ModelData = _MappingTablesLabelDetailRepo.GetSPData(
              new
              {
                  @Pformat_code = SearchContext.FormatCode,
                  @Plabel_code = SearchContext.LabelCode
              }, true, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }

        public void Add(MappingTablesLabelEntity addEntity, ExceptionMessage message)
        {
            _MappingTablesLabelAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public MappingTablesLabelEntity Update(MappingTablesLabelEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesLabelAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesLabelEntity newEntity, char action)
        {
            return new
            {
                @Psap_label_cd = newEntity.LabelCode,
                @Psap_format_cd = newEntity.FormatCode,
                @Poldlabel_cd = newEntity.LabelCode,
                @Pnewlabel_cd = newEntity.LabelCode,
                @PAction = action
            };
        }
    }
}