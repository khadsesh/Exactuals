using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Setup Stmt Pic Analysis Headings
    public class SetupPictureAnalysisHeadingsRepository : GenericSPRepository<SetupPictureAnalysisHeadingsTreeModel, npc_sp_par_getset_sch1acolassign_Result>, ISetupPictureAnalysisHeadingsRepository
    {
        public SetupPictureAnalysisHeadingsRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsTree)
        {
        }
        protected override List<SetupPictureAnalysisHeadingsTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1acolassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisHeadingsTreeModel
                    {
                        NodeId = a.child,
                        NodeParentId = a.parent,
                        NodeDescription = a.desc1,
                        NodeType = a.flag,
                        NodeId1 = a.id1,
                        NodeLevelNumber = a.lvl,
                        Column1Id = a.col1_id,
                        Column2Id = a.col2_id,
                        Column3Id = a.col3_id
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisHeadingsDetailRepository : GenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acoldetail_Result>, ISetupPictureAnalysisHeadingsDetailRepository
    {
        public SetupPictureAnalysisHeadingsDetailRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsDetail)
        {
        }
        protected override List<SetupPictureAnalysisHeadingsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1acoldetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisHeadingsEntity
                    {
                        Description = a.desc1,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        SpIndicator = a.sp_ind
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisHeadingsAUDRepository : GenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_updset_sch1acoldetail_Result>, ISetupPictureAnalysisHeadingsAUDRepository
    {
        public SetupPictureAnalysisHeadingsAUDRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsAUD)
        {
        }
    }

    public class SetupPictureAnalysisHeadingsAssignRepository : GenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acolitmassign_Result>, ISetupPictureAnalysisHeadingsAssignRepository
    {
        public SetupPictureAnalysisHeadingsAssignRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsAssign)
        {
        }

        protected override List<SetupPictureAnalysisHeadingsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1acolitmassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisHeadingsEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisHeadingsUnassignRepository : GenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_getset_sch1acolitmunassign_Result>, ISetupPictureAnalysisHeadingsUnassignRepository
    {
        public SetupPictureAnalysisHeadingsUnassignRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsUnassign)
        {
        }

        protected override List<SetupPictureAnalysisHeadingsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1acolitmunassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisHeadingsEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisHeadingsAssignRemoveRepository : GenericSPRepository<SetupPictureAnalysisHeadingsEntity, npc_sp_par_updset_sch1acolitmassign_Result>, ISetupPictureAnalysisHeadingsAssignRemoveRepository
    {
        public SetupPictureAnalysisHeadingsAssignRemoveRepository() : base(ParProcNames.SetupPictureAnalysisHeadingsAssignRemove)
        {
        }
    }
    #endregion

    #region Setup Stmt Picture Analysis Profitability Analysis
    public class SetupPictureAnalysisProfAnalysisListRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowlst_Result>, ISetupPictureAnalysisProfAnalysisListRepository
    {
        public SetupPictureAnalysisProfAnalysisListRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisList)
        {
        }

        protected override List<SetupPictureAnalysisProfAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_profitrowlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisProfAnalysisEntity
                    {
                        RowDescription = a.row_desc,
                        ExpId = a.exp_id,
                        SequenceNumber = a.seq_nbr
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisProfAnalysisDetailRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowdetail_Result>, ISetupPictureAnalysisProfAnalysisDetailRepository
    {
        public SetupPictureAnalysisProfAnalysisDetailRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisDetail)
        {
        }
        protected override List<SetupPictureAnalysisProfAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_profitrowdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisProfAnalysisEntity
                    {
                        RowDescription = a.row_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisProfAnalysisAUDRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowdetail_Result>, ISetupPictureAnalysisProfAnalysisAUDRepository
    {
        public SetupPictureAnalysisProfAnalysisAUDRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisAUD)
        {
        }
    }

    public class SetupPictureAnalysisProfAnalysisResequenceRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowordrseq_Result>, ISetupPictureAnalysisProfAnalysisResequenceRepository
    {
        public SetupPictureAnalysisProfAnalysisResequenceRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisResequence)
        {
        }
    }

    public class SetupPictureAnalysisProfAnalysisAssignRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowitmassign_Result>, ISetupPictureAnalysisProfAnalysisAssignRepository
    {
        public SetupPictureAnalysisProfAnalysisAssignRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisAssign)
        {
        }

        protected override List<SetupPictureAnalysisProfAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_profitrowitmassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisProfAnalysisEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisProfAnalysisUnassignRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_getset_profitrowitmunassign_Result>, ISetupPictureAnalysisProfAnalysisUnassignRepository
    {
        public SetupPictureAnalysisProfAnalysisUnassignRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisUnassign)
        {
        }

        protected override List<SetupPictureAnalysisProfAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_profitrowitmunassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisProfAnalysisEntity
                    {
                        ItemCode = a.item_cd,
                        ItemDesc = a.item_desc
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisProfAnalysisAssignRemoveRepository : GenericSPRepository<SetupPictureAnalysisProfAnalysisEntity, npc_sp_par_updset_profitrowitmunassign_Result>, ISetupPictureAnalysisProfAnalysisAssignRemoveRepository
    {
        public SetupPictureAnalysisProfAnalysisAssignRemoveRepository() : base(ParProcNames.SetupPictureAnalysisProfAnalysisAssignRemove)
        {
        }
    }
    #endregion

    #region Setup Picture Analysis Schedule 1B
    public class SetupPictureAnalysisSchedule1BLabelCodeRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1b_labelassign_Result>, ISetupPictureAnalysisSchedule1BLabelCodeListRepository
    {
        public SetupPictureAnalysisSchedule1BLabelCodeRepository() : base(ParProcNames.SetupPictureAnalysisSchedule1BLabelCodeList)
        {
        }

        protected override List<SetupPictureAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1b_labelassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisEntity
                    {
                        LabelCode = a.label_cd,
                        LabelDescription = a.label_desc
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisSchedule1BLabelCodeAUDRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1b_labelassign_Result>, ISetupPictureAnalysisSchedule1BLabelCodeAUDRepository
    {
        public SetupPictureAnalysisSchedule1BLabelCodeAUDRepository() : base(ParProcNames.SetupPictureAnalysisSchedule1BLabelCodeAUD)
        {
        }
    }

    public class PictureAnalysisSchedule1BChannelRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1b_channelassign_Result>, ISetupPictureAnalysisSchedule1BChannelListRepository
    {
        public PictureAnalysisSchedule1BChannelRepository() : base(ParProcNames.SetupPictureAnalysisSchedule1BChannelList)
        {
        }

        protected override List<SetupPictureAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1b_channelassign_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisEntity
                    {
                        DistChannelId = a.dist_channel_id,
                        DistChannelDesc = a.dist_channel_desc
                    }).ToList();
        }
    }

    public class PictureAnalysisSchedule1BChannelAUDRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1b_channelassign_Result>, ISetupPictureAnalysisSchedule1BChannelAUDRepository
    {
        public PictureAnalysisSchedule1BChannelAUDRepository() : base(ParProcNames.SetupPictureAnalysisSchedule1BChannelAUD)
        {
        }
    }
    #endregion

    public class SetupPictureAnalysisListRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1alst_Result>, ISetupPictureAnalysisListRepository
    {
        public SetupPictureAnalysisListRepository() : base(ParProcNames.SetupPictureAnalysisList, YesNoFlag.No)
        {
        }

        protected override List<SetupPictureAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1alst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisEntity
                    {
                        Description = a.desc1,
                        RowNumber = a.row_nbr,
                        RptCode = a.rpt_cd.Trim(),
                        TerrTemplateId = a.terr_template_id
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisAUDRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_updset_sch1arowdetail_Result>, ISetupPictureAnalysisAUDRepository
    {
        public SetupPictureAnalysisAUDRepository() : base(ParProcNames.SetupPictureAnalysisAUD)
        {
        }
    }

    public class SetupPictureAnalysisDetailRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1arowdetail_Result>, ISetupPictureAnalysisDetailRepository
    {
        public SetupPictureAnalysisDetailRepository() : base(ParProcNames.SetupPictureAnalysisDetail)
        {
        }

        protected override List<SetupPictureAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1arowdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisEntity
                    {
                        Description = a.desc1,
                        IndentLevel = a.indent_level,
                        BreakoutIndicator = a.breakout_ind,
                        RegionCode = a.terr_cd,
                        RegionName = a.short_nm,
                        SourceCode = a.r2m_group_cd,
                        SourceDesc = a.r2m_group_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisTemplateIdRepository : GenericSPRepository<SetupPictureAnalysisEntity, npc_sp_par_getset_sch1atemp_Result>, ISetupPictureAnalysisTemplateIdRepository
    {
        public SetupPictureAnalysisTemplateIdRepository() : base(ParProcNames.SetupPictureAnalysisTemplateId)
        {
        }

        protected override List<SetupPictureAnalysisEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1atemp_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisEntity
                    {
                        TerrTemplateId = a.terr_template_id
                    }).ToList();
        }
    }

    public class SetupPictureAnalysisSchedulePreviewRepository : GenericSPRepository<SetupPictureAnalysisSchedulePreviewEntity, npc_sp_par_getset_sch1aprev_Result>, ISetupPictureAnalysisSchedulePreviewRepository
    {
        public SetupPictureAnalysisSchedulePreviewRepository() : base(ParProcNames.SetupPictureAnalysisSchedulePreview)
        {
        }

        protected override List<SetupPictureAnalysisSchedulePreviewEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_sch1aprev_Result> spResult)
        {
            return (from a in spResult
                    select new SetupPictureAnalysisSchedulePreviewEntity
                    {
                        Description = a.desc1,
                        Col2 = a.col_2,
                        Col3 = a.col_3,
                        Col3Id = a.col3_id,
                        Col1 = a.col1,
                        Col2Id = a.col2_id,
                        Col1Number = a.col1_nbr,
                        IndentLevel = a.indent_level,
                        BreakoutIndicator = a.breakout_ind,
                        TerrIndicator = a.terr_ind,
                        R2mIndicator = a.r2m_ind,
                        RowIndicator = a.row_ind
                    }).ToList();
        }
    }
}