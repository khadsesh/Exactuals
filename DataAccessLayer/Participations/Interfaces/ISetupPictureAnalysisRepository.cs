using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface ISetupPictureAnalysisHeadingsRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsTreeModel, npc_sp_par_getset_sch1acolassign_Result> { }
    public interface ISetupPictureAnalysisHeadingsDetailRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acoldetail_Result> { }
    public interface ISetupPictureAnalysisHeadingsAUDRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_updset_sch1acoldetail_Result> { }

    public interface ISetupPictureAnalysisHeadingsAssignRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acolitmassign_Result> { }
    public interface ISetupPictureAnalysisHeadingsUnassignRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acolitmunassign_Result> { }
    public interface ISetupPictureAnalysisHeadingsAssignRemoveRepository : IGenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_updset_sch1acolitmassign_Result> { }

    public interface ISetupPictureAnalysisProfAnalysisListRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowlst_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisDetailRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowdetail_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisAUDRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowdetail_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisResequenceRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowordrseq_Result> { }

    public interface ISetupPictureAnalysisListRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1alst_Result> { }
    public interface ISetupPictureAnalysisDetailRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1arowdetail_Result> { }
    public interface ISetupPictureAnalysisAUDRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1arowdetail_Result> { }
    public interface ISetupPictureAnalysisTemplateIdRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1atemp_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisAssignRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowitmassign_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisUnassignRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowitmunassign_Result> { }
    public interface ISetupPictureAnalysisProfAnalysisAssignRemoveRepository : IGenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowitmunassign_Result> { }
    public interface ISetupPictureAnalysisSchedule1BLabelCodeListRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1b_labelassign_Result> { }
    public interface ISetupPictureAnalysisSchedule1BLabelCodeAUDRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1b_labelassign_Result> { }
    public interface ISetupPictureAnalysisSchedule1BChannelListRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1b_channelassign_Result> { }
    public interface ISetupPictureAnalysisSchedule1BChannelAUDRepository : IGenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1b_channelassign_Result> { }
    public interface ISetupPictureAnalysisSchedulePreviewRepository : IGenericSPRepository<SetupPictureAnalysisSchedulePreviewEntity, npc_sp_par_getset_sch1aprev_Result> { }
}
