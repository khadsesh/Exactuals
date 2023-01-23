using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLStmtWizardAssignTemplates
    {
        StmtWizardAssignTemplatesEntity GetRecordDetail(StmtWizardAssignTemplatesEntity searchContext, ExceptionMessage message);
        StmtWizardAssignTemplatesEntity GetCloneWizardId(StmtWizardAssignTemplatesEntity entity, ExceptionMessage message);
        StmtWizardAssignTemplatesEntity Update(StmtWizardAssignTemplatesEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardGrossStmtTerms
    {
        List<StmtWizardGrossStmtTermsEntity> GetRecordList(StmtWizardGrossStmtTermsEntity grossStatementTermsEntity, ExceptionMessage message);
        StmtWizardGrossStmtTermsEntity GetRecordDetail(StmtWizardGrossStmtTermsEntity grossStatementTermsEntity, ExceptionMessage message);
        StmtWizardGrossStmtTermsEntity Update(StmtWizardGrossStmtTermsEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardNetStmtTerms
    {
        List<StmtWizardNetStmtTermsEntity> GetRecordList(StmtWizardNetStmtTermsEntity netStatementTermsEntity, ExceptionMessage message);
        StmtWizardNetStmtTermsEntity GetRecordDetail(StmtWizardNetStmtTermsEntity netStatementTermsEntity, ExceptionMessage message);
        StmtWizardNetStmtTermsEntity Update(StmtWizardNetStmtTermsEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardRoyaltyRateOverride
    {
        List<StmtWizardRoyaltyRateOverrideGridModel> GetRecordList(StmtWizardRoyaltyRateOverrideEntity royaltyRateEntity, ExceptionMessage message);
        StmtWizardRoyaltyRateOverrideEntity GetRecordDetail(StmtWizardRoyaltyRateOverrideEntity royaltyRateEntity, ExceptionMessage message);
        StmtWizardRoyaltyRateOverrideEntity Update(StmtWizardRoyaltyRateOverrideEntity updatedEntity, ExceptionMessage message);
        void Add(StmtWizardRoyaltyRateOverrideEntity addedEntity, ExceptionMessage message);
        void Delete(StmtWizardRoyaltyRateOverrideEntity deleteEntity, ExceptionMessage message);
        RoyaltyRateWizardEntity GetRoyaltyOverride(StmtWizardRoyaltyRateOverrideEntity entity, ExceptionMessage message);
        void UpdateRoyaltyOverride(RoyaltyRateWizardEntity entity, ExceptionMessage message);
        StmtWizardRoyaltyRateOverrideEntity GetTVRoyaltyOverrideTemplateId(StmtWizardRoyaltyRateOverrideEntity royaltyRateEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardContractStmt
    {
        List<StmtWizardContractStmtEntity> GetRecordList(StmtWizardContractStmtEntity breakevenEntity, ExceptionMessage message);
        StmtWizardContractStmtEntity GetRecordDetail(StmtWizardContractStmtEntity breakevenEntity, ExceptionMessage message);
        StmtWizardContractStmtEntity Update(StmtWizardContractStmtEntity updatedEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardPartShare
    {
        List<StmtWizardPartShareGridModel> GetRecordList(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message);
        StmtWizardPartShareEntity GetRecordDetail(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message);
        StmtWizardPartShareEntity Update(StmtWizardPartShareEntity updatedEntity, ExceptionMessage message);
        void Add(StmtWizardPartShareEntity addedEntity, ExceptionMessage message);
        void Delete(StmtWizardPartShareEntity deleteEntity, ExceptionMessage message);
        StmtWizardPartShareEntity GetPresentationTemplate(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardBonus
    {
        List<StmtWizardBonusEntity> GetRecordList(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        void Add(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        StmtWizardBonusEntity Update(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        void Delete(StmtWizardBonusEntity searchContext, ExceptionMessage message);
    }

    public interface IBLStmtWizardBreakBonus
    {
        List<StmtWizardBonusEntity> GetRecordList(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        void Add(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        StmtWizardBonusEntity Update(StmtWizardBonusEntity searchContext, ExceptionMessage message);
        void Delete(StmtWizardBonusEntity searchContext, ExceptionMessage message);
    }

    public interface IBLStmtWizardFinalize
    {
        List<StmtWizardFinalizeEntity> GetRecordList(StmtWizardFinalizeEntity finalizeEntity, ExceptionMessage message);
        StmtWizardFinalizeEntity Finalize(StmtWizardFinalizeEntity finalizeEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardTVStmts
    {
        List<StmtWizardTVStmtEntity> GetStmtWizardTVStmts(StmtWizardTVStmtEntity tvStmtEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardTVProductAssign
    {
        List<StmtWizardTVProductAssignEntity> GetAssignUnassignList(StmtWizardTVProductAssignEntity searchContext, ExceptionMessage message);
        void UpdateAssignUnassignList(StmtWizardTVProductAssignEntity assignRemoveEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardTV
    {
        List<StmtWizardContractStmtEntityTV> GetRecordList(StmtWizardContractStmtEntityTV stmtWizardContractStmtEntityTV, ExceptionMessage message);
        StmtWizardContractStmtEntityTV GetRecordDetail(StmtWizardContractStmtEntityTV stmtWizardContractStmtEntityTV, ExceptionMessage message);
        StmtWizardContractStmtEntityTV Update(StmtWizardContractStmtEntityTV stmtWizardContractStmtEntityTV, ExceptionMessage message);
    }

    public interface IBLStmtWizardTVUpdatePercent
    {
        List<StmtWizardTVUpdatePercentEntity> GetRecordList(StmtWizardTVUpdatePercentEntity stmtWizardTVUpdatePercentEntity, ExceptionMessage message);
        StmtWizardTVUpdatePercentEntity Update(StmtWizardTVUpdatePercentEntity stmtWizardTVUpdatePercentEntity, ExceptionMessage message);
    }

    public interface IBLStmtWizardTVUpdateInterest
    {
        StmtWizardTVUpdateInterestEntity GetRecordDetail(StmtWizardTVUpdateInterestEntity searchContext, ExceptionMessage message);
        StmtWizardTVUpdateInterestEntity Update(StmtWizardTVUpdateInterestEntity searchContext, ExceptionMessage message);
    }
}