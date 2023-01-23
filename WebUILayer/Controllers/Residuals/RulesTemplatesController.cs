using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Territory Percentage Templates
    public class RulesTemplatesTerritoryPercentageTemplateController : PageController<RulesTemplatesTerritoryPercentageTemplatesEntity>
    {
        private readonly IBLRulesTemplatesTerritoryPercentageTemplates _BLLogicClass;

        public RulesTemplatesTerritoryPercentageTemplateController(IBLRulesTemplatesTerritoryPercentageTemplates bLRulesTemplatesTerritoryPercentageTemplates)
        {
            _BLLogicClass = bLRulesTemplatesTerritoryPercentageTemplates;
        }

        protected override List<RulesTemplatesTerritoryPercentageTemplatesEntity> GridSearch(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTemplatesTerritoryPercentageTemplatesEntity GetRecordDetail(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(RulesTemplatesTerritoryPercentageTemplatesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesTemplatesTerritoryPercentageTemplatesEntity InternalUpdateExistingDetails(RulesTemplatesTerritoryPercentageTemplatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesTemplatesTerritoryPercentageTemplatesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Territory Percentage List
    public class RulesTemplatesTerritoryPercentageListController : PageController<RulesTemplatesTerritoryPercentageEntity>
    {
        private readonly IBLRulesTemplatesTerritoryList _BLLogicClass;

        public RulesTemplatesTerritoryPercentageListController(IBLRulesTemplatesTerritoryList bLRulesTemplatesTerritoryList)
        {
            _BLLogicClass = bLRulesTemplatesTerritoryList;
        }

        protected override List<RulesTemplatesTerritoryPercentageEntity> GridSearch(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTemplatesTerritoryPercentageEntity GetRecordDetail(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(RulesTemplatesTerritoryPercentageEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesTemplatesTerritoryPercentageEntity InternalUpdateExistingDetails(RulesTemplatesTerritoryPercentageEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion
}