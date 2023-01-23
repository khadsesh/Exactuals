using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Territory Percentage Templates
    public class BLRulesTemplatesTerritoryPercentageTemplates : IBLRulesTemplatesTerritoryPercentageTemplates
    {
        private readonly IRulesTemplatesTerritoryPercentageTemplatesListRepository _RulesTemplatesTerritoryPercentageTemplatesListRepo;
        private readonly IRulesTemplatesTerritoryPercentageTemplatesAUDRepository _RulesTemplatesTerritoryPercentageTemplatesAUDRepo;
        public BLRulesTemplatesTerritoryPercentageTemplates(IRulesTemplatesTerritoryPercentageTemplatesListRepository RulesTemplatesTerritoryPercentageTemplatesListRepo, IRulesTemplatesTerritoryPercentageTemplatesAUDRepository RulesTemplatesTerritoryPercentageTemplatesAUDRepo)
        {
            _RulesTemplatesTerritoryPercentageTemplatesListRepo = RulesTemplatesTerritoryPercentageTemplatesListRepo;
            _RulesTemplatesTerritoryPercentageTemplatesAUDRepo = RulesTemplatesTerritoryPercentageTemplatesAUDRepo;
        }

        public List<RulesTemplatesTerritoryPercentageTemplatesEntity> GetRecordList(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message)
        {
            return _RulesTemplatesTerritoryPercentageTemplatesListRepo.GetSPData(new { @pterr_pct_template_id = DBNull.Value }, false, message).EntityList;
        }

        public RulesTemplatesTerritoryPercentageTemplatesEntity GetRecordDetail(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RulesTemplatesTerritoryPercentageTemplatesEntity> ModelData = _RulesTemplatesTerritoryPercentageTemplatesListRepo.GetSPData(new { @pterr_pct_template_id = searchContext.TerritoryPercentageTemplateId }, false, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(RulesTemplatesTerritoryPercentageTemplatesEntity addEntity, ExceptionMessage message)
        {
            _RulesTemplatesTerritoryPercentageTemplatesAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), false, message);
        }

        public RulesTemplatesTerritoryPercentageTemplatesEntity Update(RulesTemplatesTerritoryPercentageTemplatesEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTemplatesTerritoryPercentageTemplatesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public RulesTemplatesTerritoryPercentageTemplatesEntity Delete(RulesTemplatesTerritoryPercentageTemplatesEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTemplatesTerritoryPercentageTemplatesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetParams(RulesTemplatesTerritoryPercentageTemplatesEntity entity, char action)
        {
            return new
            {
                @pterr_pct_template_id = entity.TerritoryPercentageTemplateId,
                @ptemplate_desc = entity.TerritoryPercentageTemplateDesc.ToDatabaseValue(),
                @paction = entity.CopyFlag == true ? 'p' : action
            };
        }
    }
    #endregion

    #region Territory Percentage List
    public class BLRulesTemplatesTerritoryList : IBLRulesTemplatesTerritoryList
    {
        private readonly IRulesTemplatesTerritoryPercentageListRepository _RulesTemplatesTerritoryPercentageListRepo;
        private readonly IRulesTemplatesTerritoryPercentageDetailRepository _RulesTemplatesTerritoryPercentageDetailRepo;
        private readonly IRulesTemplatesTerritoryPercentageAUDRepository _RulesTemplatesTerritoryPercentageAUDRepo;
        public BLRulesTemplatesTerritoryList(IRulesTemplatesTerritoryPercentageListRepository RulesTemplatesTerritoryPercentageListRepo, IRulesTemplatesTerritoryPercentageDetailRepository RulesTemplatesTerritoryPercentageDetailRepo,
          IRulesTemplatesTerritoryPercentageAUDRepository RulesTemplatesTerritoryPercentageAUDRepo)
        {
            _RulesTemplatesTerritoryPercentageListRepo = RulesTemplatesTerritoryPercentageListRepo;
            _RulesTemplatesTerritoryPercentageDetailRepo = RulesTemplatesTerritoryPercentageDetailRepo;
            _RulesTemplatesTerritoryPercentageAUDRepo = RulesTemplatesTerritoryPercentageAUDRepo;
        }

        public List<RulesTemplatesTerritoryPercentageEntity> GetRecordList(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message)
        {
            return _RulesTemplatesTerritoryPercentageListRepo.GetSPData(new { @pterr_pct_template_id = searchContext.TerritoryPercentTemplateId }, false, message, true).EntityList;
        }

        public RulesTemplatesTerritoryPercentageEntity GetRecordDetail(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message)
        {
            RulesTemplatesTerritoryPercentageEntity ModelData = new RulesTemplatesTerritoryPercentageEntity();
            ModelData.RulesTemplatesTerritoryPercentageDetailEntity = new List<RulesTemplatesTerritoryPercentageDetailEntity>();
            List<RulesTemplatesTerritoryPercentageDetailEntity> RulesTemplatesTerritoryPercentageDetailEntity = _RulesTemplatesTerritoryPercentageDetailRepo.GetSPData(new { @pterr_pct_template_id = searchContext.TerritoryPercentTemplateId }, false, message, true).EntityList;
            ModelData.RulesTemplatesTerritoryPercentageDetailEntity = RulesTemplatesTerritoryPercentageDetailEntity;
            return ModelData;
        }

        public void Add(RulesTemplatesTerritoryPercentageEntity addEntity, ExceptionMessage message)
        {
            _RulesTemplatesTerritoryPercentageAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity), false, message);
        }

        public RulesTemplatesTerritoryPercentageEntity Update(RulesTemplatesTerritoryPercentageEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTemplatesTerritoryPercentageAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity), false, message).Entity;
        }

        private object SetParams(RulesTemplatesTerritoryPercentageEntity entity)
        {
            return new
            {
                @pterr_pct_template_id = entity.TerritoryPercentTemplateId,
                @pterrpct_rows_str = entity.TerritoryString.ToDatabaseValue()
            };
        }
    }
    #endregion
}