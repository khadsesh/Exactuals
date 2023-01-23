using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;
using BusinessModelEntities.ParticipationsEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IAutomatedStmtReviewListRepository : IGenericSPRepository<AutomatedStmtReviewRulesGridModel, npc_sp_par_asr_get_all_asr_rules_result>
    {
    }

    public interface IAutomatedStmtReviewDetailRepository : IGenericSPRepository<AutomatedStmtReviewRulesEntity, npc_sp_par_get_asr_rule_result>
    {
    }

    public interface IAutomatedStmtReviewAUDRepository : IGenericSPRepository<AutomatedStmtReviewRulesEntity, npc_sp_par_asr_updset_asr_rule_result>
    {
    }

    public interface IAutomatedStmtReviewExceptionListRepository : IGenericSPRepository<AutomatedStmtReviewExceptionGridModel, npc_sp_par_asr_get_all_asr_rule_exception_result>
    {
    }

    public interface IAutomatedStmtReviewExceptionDetailRepository : IGenericSPRepository<AutomatedStmtReviewExceptionEntity, npc_sp_par_asr_get_asr_rule_exception_result>
    {
    }

    public interface IAutomatedStmtReviewExceptionAUDRepository : IGenericSPRepository<AutomatedStmtReviewExceptionEntity, npc_sp_par_asr_updset_asr_rule_exception_result>
    {
    }

    public interface IAutomatedStmtReviewHistoricalExceptionRepository : IGenericSPRepository<AutomatedStmtReviewHistoricalExceptionEntity, npc_sp_par_asr_get_asr_rule_exception_historical_Result>
    {

    }

    public interface IAutomatedStmtReviewContractGroupExclusionListRepository : IGenericSPRepository<AutomatedStmtReviewContractGroupExclusionGridModel, npc_sp_par_asr_get_all_asr_con_group_exclusion_Result>
    {
    }

    public interface IAutomatedStmtReviewContractGroupExclusionDetailRepository : IGenericSPRepository<AutomatedStmtReviewContractGroupExclusionEntity, npc_sp_par_get_asr_con_group_exclusion_Result>
    {
    }

    public interface IAutomatedStmtReviewContractGroupExclusionAUDRepository : IGenericSPRepository<AutomatedStmtReviewContractGroupExclusionEntity, npc_sp_par_asr_updset_asr_con_group_exclusion_Result>
    {
    }

    public interface IAutomatedStmtReviewListQueueListRepository : IGenericSPRepository<AutomatedStmtReviewListQueueGridModel, npc_sp_par_get_asr_job_list_Result>
    {
    }
}
