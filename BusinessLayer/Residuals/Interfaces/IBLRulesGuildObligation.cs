using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLRulesGuildObligationContractHier
    {
        List<RulesGuildObligationContractHierTreeModel> GetRecordList(RulesGuildObligationContractHierTreeModel searchContext, ExceptionMessage message); 
    }

    public interface IBLRulesGuildObligation
    {
        List<RulesGuildObligationCalculationMatrixEntity> GetRecordList(RulesGuildObligationModelEntity searchContext, ExceptionMessage message);
        RulesGuildObligationModelEntity GetRecordDetail(RulesGuildObligationModelEntity searchContext, ExceptionMessage message);
        void Add(RulesGuildObligationModelEntity entity, ExceptionMessage message);
        RulesGuildObligationModelEntity Update(RulesGuildObligationModelEntity entity, ExceptionMessage message);
        RulesGuildObligationModelEntity Delete(RulesGuildObligationModelEntity deleteEntity, ExceptionMessage message);
    }
}