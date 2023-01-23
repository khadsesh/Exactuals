using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLRulesTemplatesTerritoryPercentageTemplates
    {
        List<RulesTemplatesTerritoryPercentageTemplatesEntity> GetRecordList(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message);
        RulesTemplatesTerritoryPercentageTemplatesEntity GetRecordDetail(RulesTemplatesTerritoryPercentageTemplatesEntity searchContext, ExceptionMessage message);
        void Add(RulesTemplatesTerritoryPercentageTemplatesEntity addEntity, ExceptionMessage message);
        RulesTemplatesTerritoryPercentageTemplatesEntity Update(RulesTemplatesTerritoryPercentageTemplatesEntity updateEntity, ExceptionMessage message);
        RulesTemplatesTerritoryPercentageTemplatesEntity Delete(RulesTemplatesTerritoryPercentageTemplatesEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLRulesTemplatesTerritoryList
    {
        List<RulesTemplatesTerritoryPercentageEntity> GetRecordList(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message);
        RulesTemplatesTerritoryPercentageEntity GetRecordDetail(RulesTemplatesTerritoryPercentageEntity searchContext, ExceptionMessage message);
        void Add(RulesTemplatesTerritoryPercentageEntity addEntity, ExceptionMessage message);
        RulesTemplatesTerritoryPercentageEntity Update(RulesTemplatesTerritoryPercentageEntity updateEntity, ExceptionMessage message);
    }
}