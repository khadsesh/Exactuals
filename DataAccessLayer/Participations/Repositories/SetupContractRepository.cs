using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class SetupContractHierarchyRepository : GenericSPRepository<SetupContractHierarchyTreeModel, npc_sp_par_getset_conlst_Result>, ISetupContractHierarchyRepository
    {
        public SetupContractHierarchyRepository() : base(ParProcNames.SetupContractHierarchy)
        {
        }

        protected override List<SetupContractHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conlst_Result> spResult)
        {
            List<SetupContractHierarchyTreeModel> ContractGroupEntityList = new List<SetupContractHierarchyTreeModel>();
            ContractGroupEntityList = (from a in spResult
                                       select new SetupContractHierarchyTreeModel
                                       {
                                           NodeId = a.child,
                                           NodeParentId = a.parent,
                                           NodeDescription = a.desc1,
                                           NodeType = a.flag,
                                           ParticipantStkRoleId = a.participant_stk_role_id,
                                           NodeId1 = a.id1,
                                           NodeParentId1 = a.participant_id.GetValueOrDefault() > 0 ? a.participant_id.ToString() : (a.payee_id.GetValueOrDefault() > 0 ? a.payee_id.ToString() : null),
                                           StmtSequenceNumber = a.stmt_seq_nbr,
                                           GroupId = a.group_id,
                                           ContractId = a.contract_id,
                                           NodeLevelNumber = a.lvl,
                                           PayeeId = a.payee_id
                                       }).ToList();
            return ContractGroupEntityList;
        }
    }

    public class SetupContracStmtFrequencyRepository : GenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_getset_constmtfreqlst_Result>, ISetupContractStmtFrequencyRepository
    {
        public SetupContracStmtFrequencyRepository() : base(ParProcNames.SetupContractStmtFrequency)
        {
        }

        protected override List<SetupContractStmtFrequencyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtfreqlst_Result> spResult)
        {
            List<SetupContractStmtFrequencyEntity> StmtFrequencyEntityList = new List<SetupContractStmtFrequencyEntity>();
            StmtFrequencyEntityList = (from a in spResult
                                       select new SetupContractStmtFrequencyEntity
                                       {
                                           FirstStmtDetail = a.first_stmt_dt,
                                           ContractGroupDesc = a.contract_group_desc,
                                           CalcSource = a.cal_src,
                                           StmtFrequency = a.freq,
                                           DayId = a.dayid,
                                           BeginIndicator = a.begin_ind,
                                           DaysDue = a.daysdue
                                       }).ToList();
            return StmtFrequencyEntityList;
        }
    }

    public class SetupContractStmtFrequencyDetailRepository : GenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_getset_constmtfreqdetail_Result>, ISetupContractStmtFrequencyDetailRepository
    {
        public SetupContractStmtFrequencyDetailRepository() : base(ParProcNames.SetupContractStmtFrequencyDetail)
        {
        }

        protected override List<SetupContractStmtFrequencyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtfreqdetail_Result> spResult)
        {
            List<SetupContractStmtFrequencyEntity> StmtFrequencyEntityList = new List<SetupContractStmtFrequencyEntity>();
            StmtFrequencyEntityList = (from a in spResult
                                       select new SetupContractStmtFrequencyEntity
                                       {
                                           CommonCode = a.common_cd,
                                           StmtfrequencyCode = a.stmt_freq_cd,
                                           DayId = a.dayid,
                                           CalcSource = a.cal_source_cd,
                                           NumberOfPeriod = a.nbr_of_periods,
                                           DaysDue = a.days_before_penalty,
                                           Createdby = a.created_by,
                                           CreatedDate = a.Created_dt ?? a.ceated_dt,
                                           RevisedBy = a.revised_by,
                                           RevisedDate = a.revised_dt
                                       }).ToList();
            return StmtFrequencyEntityList;
        }
    }

    public class SetupContractStmtFrequencyAUDRepository : GenericSPRepository<SetupContractStmtFrequencyEntity, npc_sp_par_updset_constmtfreqdetail_Result>, ISetupContractStmtFrequencyAUDRepository
    {
        public SetupContractStmtFrequencyAUDRepository() : base(ParProcNames.SetupContractStmtFrequencyAUD)
        {
        }
    }

    #region Setup Contract History
    public class SetupContractHistoryRepository : GenericSPRepository<SetupContractHistoryEntity, npc_sp_par_getque_historylst_Result>, ISetupContractHistoryRepository
    {
        public SetupContractHistoryRepository() : base(ParProcNames.SetupContractHistory)
        {
        }
        protected override List<SetupContractHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_historylst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractHistoryEntity
                    {
                        ExecutedDate = a.executed_dt,
                        ActivityExecutedBy = a.activity_executed_by,
                        ToUser = a.to_user,
                        PeriodEndDate = a.period_end_dt,
                        Status = a.status,
                        RoutingHistoryDesc = a.routing_history_desc,
                        ContractId = a.contract_id,
                    }).ToList();
        }
    }

    public class SetupContractHistoryReportHeaderRepository : GenericSPRepository<SetupContractHistoryReportHeaderEntity, npc_sp_par_getque_history_report_Result>, ISetupContractHistoryReportHeaderRepository
    {
        public SetupContractHistoryReportHeaderRepository() : base(ParProcNames.SetupContractHistoryReport)
        {
        }
        protected override List<SetupContractHistoryReportHeaderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_history_report_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractHistoryReportHeaderEntity
                    {
                        ContractGroupDesc = a.contract_group_desc,
                        ProductTitle = a.product_title,
                        ReleaseDate = a.release_dt,
                    }).ToList();
        }
    }

    public class SetupContractHistoryReportDetailRepository : GenericSPRepository<SetupContractHistoryReportDetailEntity, npc_sp_par_getque_history_report_Result>, ISetupContractHistoryReportDetailRepository
    {
        public SetupContractHistoryReportDetailRepository() : base(ParProcNames.SetupContractHistoryReport, true)
        {
        }
        protected override List<SetupContractHistoryReportDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_history_report_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractHistoryReportDetailEntity
                    {
                        ContractNumber = a.contract_nbr,
                        Participant = a.participant,
                        Period = a.period,
                        ExecutedDate1 = a.executed_dt_1,
                        AssigneeUser = a.assignee_user,
                        ActionDescription = a.action_desc,
                        ContractId = a.contract_id,
                        DayId = a.day_id,
                        ActivityExecutedByUserid = a.activity_executed_by_userid,
                        ExecutedDate2 = a.executed_dt_2,
                    }).ToList();
        }
    }
    #endregion

    public class SetupContractStmtProcOrderRepository : GenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_getset_constmtordrlst_Result>, ISetupContractStmtProcOrderRepository
    {
        public SetupContractStmtProcOrderRepository() : base(ParProcNames.SetupContractStmtProcOrder, true)
        {
        }
        protected override List<SetupContractStmtProcOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtordrlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractStmtProcOrderEntity
                    {
                        ObligationNumber = a.oblig_nbr,
                        ContractGroupDescription = a.No_column_name1,
                        ProcessSequenceNumber = a.process_seq_nbr,
                        ParticipantDescription = a.part_desc,
                        StatementDescription = a.stmt_desc,
                        ContractId = a.contract_id_1,
                        StatementId = a.stmt_id,
                        ContractGroupId = a.contract_id_2,
                        NetGrossType = a.net_Gross_ind,
                        BreakType = a.break_type_ind,
                        SystemCodeDescription = a.system_code_desc
                    }).ToList();
        }
    }

    public class StmtProcOrderUnassignRepository : GenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_getset_constmtordrdetail_Result>, IStmtProcOrderUnassignRepository
    {
        public StmtProcOrderUnassignRepository() : base(ParProcNames.StmtProcOrderUnassign)
        {
        }
        protected override List<SetupContractStmtProcOrderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtordrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractStmtProcOrderEntity
                    {
                        ObligationNumber = a.oblig_nbr,
                        ContractGroupDescription = a.contract_group_desc,
                        ProcessSequenceNumber = a.process_seq_nbr,
                        ParticipantDescription = a.part_desc,
                        StatementDescription = a.stmt_desc,
                        ContractGroupId = a.group_id,
                        StatementId = a.stmt_id,
                        ContractId = a.contract_id,
                        NetGrossType = a.net_Gross_ind,
                        BreakType = a.break_type_ind,
                        SystemCodeDescription = a.system_code_desc
                    }).ToList();
        }
    }

    public class StmtProcOrderReseqRepository : GenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_updset_constmtordrseq_Result>, IStmtProcOrderReseqRepository
    {
        public StmtProcOrderReseqRepository() : base(ParProcNames.StmtProcOrderReseq) { }
    }

    public class StmtProcOrderAssignRemoveRepository : GenericSPRepository<SetupContractStmtProcOrderEntity, npc_sp_par_updset_constmtordrdetail_Result>, IStmtProcOrderAssignRemoveRepository
    {
        public StmtProcOrderAssignRemoveRepository() : base(ParProcNames.StmtProcOrderAssignRemove) { }
    }

    public class SetupContractStmtCopyRepository : GenericSPRepository<SetupContractStmtCopyEntity, npc_sp_par_updset_constmtdetail_Result>, ISetupContractStmtCopyRepository
    {
        public SetupContractStmtCopyRepository() : base(ParProcNames.SetupContractStmtCopy)
        {
        }
    }

    #region Setup Contract Comments
    public class SetupContractCommentsRepository : GenericSPRepository<SetupContractCommentsEntity, npc_sp_par_getque_commentslst_Result>, ISetupContractCommentsRepository
    {
        public SetupContractCommentsRepository() : base(ParProcNames.SetupContractCommentsList)
        {
        }

        protected override List<SetupContractCommentsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_commentslst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractCommentsEntity
                    {
                        GroupCommentId = a.group_comment_id,
                        GroupId = a.group_id,
                        PeriodEndDate = a.period_end_dt,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        Status = a.status,
                        CommentDescription = a.comment_desc,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by,
                        MyIndex = a.group_comment_id
                    }).ToList();
        }
    }

    public class SetupContractCommentsDetailRepository : GenericSPRepository<SetupContractCommentsEntity, npc_sp_par_getque_commentsDetail_Result>, ISetupContractCommentsDetailRepository
    {
        public SetupContractCommentsDetailRepository() : base(ParProcNames.SetupContractCommentsDetail)
        {
        }
        protected override List<SetupContractCommentsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_commentsDetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractCommentsEntity
                    {
                        ContractGroupDescription = a.contract_group_desc,
                        PeriodEndDate = a.period_end_dt,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by,
                        ReasonCode = a.reason_type_cd,
                        CommentDescription = a.comment_desc
                    }).ToList();
        }
    }

    public class SetupContractCommentsAUDRepository : GenericSPRepository<SetupContractCommentsEntity, npc_sp_par_updque_commentsDetail_Result>, ISetupContractCommentsAUDRepository
    {
        public SetupContractCommentsAUDRepository() : base(ParProcNames.SetupContractCommentsAUD)
        {
        }
    }
    #endregion

    #region Copy Contarct
    public class SetupContractCopyContractAUDRepository : GenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_updset_ConCopy_Result>, ISetupContractCopyContractAUDRepository
    {
        public SetupContractCopyContractAUDRepository() : base(ParProcNames.SetupContractCopyContractAUD)
        {

        }

        protected override List<SetupContractCopyContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_ConCopy_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractCopyContractEntity
                    {
                    }).ToList();
        }
    }

    public class SetupContractCopyContractValidateRepository : GenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_updset_ConCopy_validate_Result>, ISetupContractCopyContractValidateRepository
    {
        public SetupContractCopyContractValidateRepository() : base(ParProcNames.SetupContractCopyContractValidate)
        {

        }

        protected override List<SetupContractCopyContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_ConCopy_validate_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractCopyContractEntity
                    {
                    }).ToList();
        }
    }
    public class SetupContractCopyToDiffrentContractValidateRepository : GenericSPRepository<SetupContractCopyContractEntity, npc_sp_par_validate_Copy_to_Diff_Cont_Group_Result>, ISetupContractCopyToDiffrentContractValidateRepository
    {
        public SetupContractCopyToDiffrentContractValidateRepository() : base(ParProcNames.SetupContractCopyToDiffContValidate)
        {

        }

        protected override List<SetupContractCopyContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_validate_Copy_to_Diff_Cont_Group_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractCopyContractEntity
                    {
                        Count = a.No_column_name1
                    }).ToList();
        }
    }

    #endregion

    #region Territory Hierarchy
    public class SetupContractTerrHierListRepository : GenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_getset_constmtterrlst_Result>, ISetupContractTerrHierListRepository
    {
        public SetupContractTerrHierListRepository() : base(ParProcNames.TerrHierarchyList)
        {
        }

        protected override List<TerritoryHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtterrlst_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyTreeModel
                    {
                        NodeId = a.ID,
                        NodeParentId = a.ID2,
                        NodeLevelNumber = a.level_no,
                        NodeDescription = a.short_nm,
                        LanguageCode = a.lang_cd,
                        ContractId = a.contract_id,
                        RootTerritory = a.root_terr,
                        TerritoryCode = a.terr_cd,
                        TerritoryTypeCode = a.terr_type_cd,
                        No_column_name1 = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupContractTerrHierMoveToRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updcont_terrhiercm_Result>, ISetupContractTerrHierMoveToRepository
    {
        public SetupContractTerrHierMoveToRepository() : base(ParProcNames.TerrHierarchyMoveToUpdate)
        {
        }
    }

    public class SetupContractTerrHierIdentifyNewListRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_getset_constmtterrneww_Result>, ISetupContractTerrHierIdentifyNewListRepository
    {
        public SetupContractTerrHierIdentifyNewListRepository() : base(ParProcNames.TerrHierarchyIdentifyNewList)
        {
        }

        protected override List<TerritoryHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtterrneww_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyEntity
                    {
                        TerritoryTypeCode = a.terr_type_cd,
                        NodeId = a.ID,
                        nodeDescription = a.short_nm,
                        RootTerritoryCode = a.parent_name,
                    }).ToList();
        }
    }

    public class SetupContractTerrHierIdentifyNewRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrassign_Result>, ISetupContractTerrHierIdentifyNewRepository
    {
        public SetupContractTerrHierIdentifyNewRepository() : base(ParProcNames.TerrHierarchyIdentifyNewUpdate)
        {
        }
    }

    public class SetupContractTerrHierMassMoveListRepository : GenericSPRepository<TerritoryHierarchyTreeModel, npc_sp_par_getset_conterrhierlst_Result>, ISetupContractTerrHierMassMoveListRepository
    {
        public SetupContractTerrHierMassMoveListRepository() : base(ParProcNames.TerrHierarchyMassMoveList)
        {
        }

        protected override List<TerritoryHierarchyTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conterrhierlst_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyTreeModel
                    {
                        NodeId = a.ID,
                        NodeParentId = a.ID2,
                        NodeLevelNumber = a.level_no,
                        NodeDescription = a.short_nm,
                        LanguageCode = a.lang_cd,
                        ContractId = a.contract_id,
                        RootTerritory = a.root_terr,
                        TerritoryCode = a.terr_cd,
                        TerritoryTypeCode = a.terr_type_cd,
                        No_column_name1 = a.No_column_name1
                    }).ToList();
        }
    }

    public class SetupContractTerrHierMassMoveRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_conterrmassmovedetail_Result>, ISetupContractTerrHierMassMoveRepository
    {
        public SetupContractTerrHierMassMoveRepository() : base(ParProcNames.TerrHierarchyMassMoveUpdate)
        {
        }
    }

    public class SetupContractTerrHierDetailRepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_getset_constmtterrdetail_Result>, ISetupContractTerrHierDetailRepository
    {
        public SetupContractTerrHierDetailRepository() : base(ParProcNames.TerritoryNodeDetail)
        {
        }

        protected override List<TerritoryHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtterrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new TerritoryHierarchyEntity
                    {
                        ContractGroupDesc = a.contract_group_desc,
                        ContractGroupNumber = a.contract_group_nbr,
                        TerrTemplateDescription = a.terr_template_desc,
                        TerritoryCode = a.terr_cd,
                        LongName = a.terr_nm,
                        ShortName = a.short_nm,
                        LanguageCode = a.lang_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupContractTerrHierADURepository : GenericSPRepository<TerritoryHierarchyEntity, npc_sp_par_updset_constmtterrdetail_Result>, ISetupContractTerrHierADURepository
    {
        public SetupContractTerrHierADURepository() : base(ParProcNames.TerritoryNodeADU)
        {
        }
    }
    #endregion

    #region Setup Contract Group  
    public class SetupContractGroupDetailRepository : GenericSPRepository<GroupEntity, npc_sp_par_getset_congrpdetail_Result>, ISetupContractGroupDetailRepository
    {
        public SetupContractGroupDetailRepository() : base(ParProcNames.SetupContractGroupDetail)
        {
        }

        protected override List<GroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_congrpdetail_Result> spResult)
        {
            return (from a in spResult
                    select new GroupEntity
                    {
                        ContractGroupCode = a.contract_grp_nbr,
                        ContractGroupDescription = a.contract_group_desc,
                        ParticipationDepartmentCode = a.part_dept_cd,
                        GroupStatusCode = a.group_status_cd,
                        AbstractUrl = a.abstract_url,
                        ASRIndicator = a.asr_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class SetupContractGroupAUDRepository : GenericSPRepository<GroupEntity, npc_sp_par_updset_congrpdetail_Result>, ISetupContractGroupAUDRepository
    {
        public SetupContractGroupAUDRepository() : base(ParProcNames.SetupContractGroupAUD)
        {
        }

        protected override List<GroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_updset_congrpdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name1 : 0;
            return new List<GroupEntity>();
        }
    }

    public class SetupContractRouteStatusRepository : GenericSPRepository<ContractRouteStatus, npc_sp_par_getque_stmtstsrtchk_Result>, ISetupContractRouteStatusRepository
    {
        public SetupContractRouteStatusRepository() : base(ParProcNames.SetupContractRouteStatus)
        {
        }

        protected override List<ContractRouteStatus> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_stmtstsrtchk_Result> spResult)
        {
            return (from a in spResult
                    select new ContractRouteStatus
                    {
                        DBFlag = a.flag,
                        RouteStatus = a.route_status,
                    }).ToList();
        }
    }
    #endregion

    public class SetupContractSnapshotRepository : GenericSPRepository<SetupContractSnapshotEntity, npc_sp_par_getset_consnap_sectionlst_Result>, ISetupContractSnapshotRepository
    {
        public SetupContractSnapshotRepository() : base(ParProcNames.SetupContractSnapshot)
        {
        }
        protected override List<SetupContractSnapshotEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_consnap_sectionlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupContractSnapshotEntity
                    {
                        SectionId = a.section_id,
                        SectionCode = a.section_cd,
                        IncludeIndicator = a.include_ind,
                        SectionName = a.section_nm,
                    }).ToList();
        }
    }

    public class SetupContractAbstractRepository : GenericSPRepository<AbstractEntity, npc_sp_par_setUploadAbstract_Result>, ISetupContractAbstractRepository
    {
        public SetupContractAbstractRepository() : base(ParProcNames.SetupContractAbstract)
        {
        }
        protected override List<AbstractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_setUploadAbstract_Result> spResult)
        {
            return (from a in spResult
                    select new AbstractEntity
                    {
                        AbstractURL = a.abstract_url,
                    }).ToList();
        }
    }

    #region Setup Contract Override Route
    public class SetupContractOverrideRouteRepository : GenericSPRepository<OverrideRouteEntity, npc_sp_par_getque_groute_info_Result>, ISetupContractOverrideRouteRepository
    {
        public SetupContractOverrideRouteRepository() : base(ParProcNames.SetupContractOverrideRouteHeader)
        {
        }
        protected override List<OverrideRouteEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getque_groute_info_Result> spResult)
        {
            return (from a in spResult
                    select new OverrideRouteEntity
                    {
                        ContractGroup = a.No_column_name1,
                        OTSGroup = a.No_column_name2,
                        CurrentRoute = a.No_column_name3,
                        PeriodEnd = a.No_column_name4,
                        CurrentIndicator = a.No_column_name5,
                    }).ToList();
        }
    }

    public class SetupContractOverrideRouteFCARepository : GenericSPRepository<OverrideRouteEntity, npc_sp_par_getque_groute_info_Result>, ISetupContractOverrideRouteFCARepository
    {
        public SetupContractOverrideRouteFCARepository() : base(ParProcNames.SetupContractOverrideRouteFCAAUD)
        {
        }
    }

    public class SetupContractOverrideRouteACRRepository : GenericSPRepository<OverrideRouteEntity, npc_sp_par_getque_groute_info_Result>, ISetupContractOverrideRouteACRRepository
    {
        public SetupContractOverrideRouteACRRepository() : base(ParProcNames.SetupContractOverrideRouteACRAUD)
        {
        }
    }
    #endregion

    #region Setup Contract Statement 
    public class SetupContractStatementAUDRepository : GenericSPRepository<StmtEntity, npc_sp_par_updset_constmtdetail_Result>, ISetupContractStatementAUDRepository
    {
        public SetupContractStatementAUDRepository() : base(ParProcNames.SetupContractStmtCopy)
        {
        }
    }

    public class SetupContractStatementDetailRepository : GenericSPRepository<StmtEntity, npc_sp_par_getset_constmtdetail_Result>, ISetupContractStatementDetailRepository
    {
        public SetupContractStatementDetailRepository() : base(ParProcNames.SetupContractStatementDetail)
        {
        }

        protected override List<StmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_constmtdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtEntity
                    {
                        StatementId = a.stmt_id,
                        SelectionIndicator = a.selection_ind,
                        StatementDescription = a.stmt_desc,
                        OldObligationNumber = a.old_obligation_nbr,
                        ExhibitGroupId = a.exhibit_group_id,
                        ExhibitContractId = a.exhibit_contract_id,
                        ExhibitStatementNumber = a.exhibit_stmt_id,
                        DealType = a.deal_type,
                        StmtTypeCode = a.No_column_name1,
                        FontCode = a.font_cd,
                        FontStyleCode = a.font_style_cd,
                        FontColorCode = a.font_color_cd,
                        FontSizeCode = a.font_size_cd,
                        VerticalAlignmentCode = a.vertical_alignment_cd,
                        HorizontalAlignmentCode = a.horizontal_alignment_cd,
                        OrientationIndicator = a.orientation_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        StatementSequenceNumber = a.stmt_seq_nbr,
                        FeeTemplateId = a.fee_template_id,
                        StatementCategoryCode = a.stmt_category_cd,
                        PropertyTitleOverride = a.property_title_override,
                        ExistsIndicator = a.exist_ind,
                        StatementActivityCode = a.stmt_activity_cd,
                        NetGrossIndicator = a.net_gross_ind,
                        TriggerStatementId = a.trigger_stmt_id,
                        BreakEvenIndicator = a.break_type_ind,
                        LikeStatementId = a.like_Stmt_id,
                        ProrateExpensesIndicator = a.No_column_name2,
                        PaperSizeIndicator = a.paper_size_ind,
                        MultiProductIndicator = a.multi_product_ind,
                        ProductsPerPage = a.products_per_page,
                        DisableProrateIndicator = a.No_column_name3,
                        MultiProductSortIndicator = a.multi_product_sort_ind,
                        Roll3rdPartyIndicator = a.roll_3rdparty_ind,
                        ContractTypeOverride = a.contract_type_override,
                        StatementNumberIndicator = a.stmt_nbr_ind,
                        OverEpisodeCount = a.ovr_episode_cnt,
                        ActEpisodeCount = a.No_column_name4,
                        ReconReportIndicator = a.recon_rpt_ind,
                        TotalColumnVisibleIndicator = a.total_column_visible,
                        DrilldownReportIndicator = a.drilldown_rpt_ind,
                        ReconReportMultiProductIndicator = a.recon_rpt_multi_product_ind,
                        AutocreateGetcellCode = a.Autocreate_Getcell_Cd,
                        Autocreate = a.Autocreate,
                        EsdStatementReportIndicator = a.esd_stmt_rpt_ind,
                        Itd = a.participant_ITD_ind,
                        CurrentPeriod = a.participant_currentp_ind,
                        Collapse = a.participant_collapse_ind,
                        StatementPackageCode = a.participant_stmt_package_cd
                    }).ToList();
        }
    }
    #endregion

    #region Contract 
    public class SetupContractDetailRepository : GenericSPRepository<ContractEntity, npc_sp_par_getset_condetail_Result>, ISetupContractDetailRepository
    {
        public SetupContractDetailRepository() : base(ParProcNames.SetupContractDetail)
        {
        }

        protected override List<ContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_condetail_Result> spResult)
        {
            return (from a in spResult
                    select new ContractEntity
                    {
                        ParticipationDepartmentCode = a.part_dept_cd,
                        ProductCount = a.product_count,

                        TerritoryTemplateId = a.terr_template_id,
                        ParticipationDealTypeCode = a.part_deal_type_cd,
                        ParticipationContractTypeCode = a.part_contract_type_cd,
                        FinancialStatusCode = a.financial_status_cd,
                        ExhibitIndicator = a.exhibit_ind,
                        PriorityIndicator = a.priority_ind,
                        AuditIndicator = a.audit_ind,
                        LitigationIndicator = a.litigation_ind,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt,
                        DayId = a.dayid,
                        DaysBeforePenalty = a.days_before_penalty,
                        CalculationSourceCode = a.cal_source_cd,
                        StmtFrequencyCode = a.stmt_freq_cd,
                        ReponsibleParticipationDeptarmentCode = a.reponsible_part_dept_cd,
                        SkillLevelCode = a.skill_level_cd,
                        ExecutedIndicator = a.executed_ind,
                        CrcyCode = a.Crcy_cd,
                        CompanystakeholderRoleId = a.company_stk_role_id,
                        DivisionCode = a.Division_cd,
                        BehalfCode = a.Behalf_cd,
                        Sname = a.sname,
                        DeemedParticipationIndicator = a.deemed_part_ind,
                        DeemedRoleCode = a.deemed_role_cd,
                        DeemedPreBreakPct = a.deemed_prebreak_pct,
                        DeemedPostBreakPct = a.deemed_postbreak_pct,
                        DeemedInitialComp = a.deemed_initial_comp,
                        ExhibitTypeCode = a.exhibit_type_cd,
                        AssigneeUserId = a.assignee_user_id,
                        Photoplay = a.photoplay,
                        NumberOfBeakevens = a.nbr_of_breakevens,
                        ContractStatusCode = a.contract_status_cd,
                        LikeContractId = a.like_contract_id,
                        DisableIndicator = a.disable_ind,
                        AbstractUrl = a.abstract_url,
                        ParticipationGroupTypeCode = a.part_group_type_cd,
                        ContractName = a.contract_name,
                        SapGlCode = Convert.ToInt32(a.sap_gl_cd),
                        MpmNumber = a.mpm_number,
                        ValidatedBrief = Convert.ToInt32(a.validated_brief),
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class SetupContractAUDRepository : GenericSPRepository<ContractEntity, npc_sp_par_updset_condetail_Result>, ISetupContractAUDRepository
    {
        public SetupContractAUDRepository() : base(ParProcNames.SetupContractAUD)
        {

        }
    }
    #endregion

    #region Setup Contract Revision
    public class SetupContractRevisionDetailRepository : GenericSPRepository<RevisionEntity, npc_sp_par_getset_conrevdetail_Result>, ISetupContractRevisionDetailRepository
    {
        public SetupContractRevisionDetailRepository() : base(ParProcNames.SetupContractRevisionDetail)
        {
        }

        protected override List<RevisionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conrevdetail_Result> spResult)
        {
            return (from a in spResult
                    select new RevisionEntity
                    {
                        RevisionDate = a.revision_dt,
                        RevisionSource = a.revision_source,
                        RevisionDesc = a.revision_desc
                    }).ToList();
        }
    }

    public class SetupContractRevisionAUDRepository : GenericSPRepository<RevisionEntity, npc_sp_par_updset_conrevdetail_Result>, ISetupContractRevisionAUDRepository
    {
        public SetupContractRevisionAUDRepository() : base(ParProcNames.SetupContractRevisionDetailAUD)
        {
        }
    }
    #endregion

    #region Setup Contract Payee
    public class SetupContractPayeeDetailRepository : GenericSPRepository<PayeeEntity, npc_sp_par_getset_conpayeedetail_Result>, ISetupContractPayeeDetailRepository
    {
        public SetupContractPayeeDetailRepository() : base(ParProcNames.SetupContractPayeeDetail, true)
        {
        }

        protected override List<PayeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conpayeedetail_Result> spResult)
        {
            return (from a in spResult
                    select new PayeeEntity
                    {
                        PayeeName = a.payee_nm,
                        PayeeStakeholderRoleId = a.payee_stk_role_id,
                        TaxId = a.taxid,
                        PayeeItemCode = a.payee_item_cd,
                        PayeeTypeCode = a.payee_type_cd,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        CurruncyCode = a.crcy_cd,
                        PaymentDeliveryCode = a.pymt_delivery_cd,
                        PaymentMethodCode = a.pymt_method_cd,
                        StatementStakeholdername = a.stmt_stk_name,
                        StatementMailAddressId = a.stmt_mail_addr_id,
                        StatementCOAddressLine1 = a.addr_line1_1,
                        StatementCOAddressLine2 = a.addr_line2_1,
                        StatementCOAddressLine3 = a.addr_line3_1,
                        WireABANumber = a.wire_aba_nbr,
                        StatementContactStakeholderRoleId = a.stmt_contact_stk_role_id,
                        StatementContact = a.stmt_contact,
                        StatementContactAddressId = a.stmt_contact_addr_id,
                        PaymentMailStakeholdeRoleId = a.pymt_mail_stk_role_id,
                        PaymentStakeholderMailName = a.pymt_stk_mail_nm,
                        PaymentMailAddressId = a.pymt_mail_addr_id,
                        PaymentCOAddressLine1 = a.addr_line1_3,
                        PaymentCOAddressLine2 = a.addr_line2_3,
                        PaymentCOAddressLine3 = a.addr_line3_3,
                        PaymentContactStakeholderRoleId = a.pymt_contact_stk_role_id,
                        PaymentContactName = a.pymt_contact_nm,
                        PaymentContactAddressId = a.pymt_contact_addr_id,
                        PaymentHoldIndicator = a.pymt_hold_ind,
                        PaymentHoldcomment = a.pymt_hold_comment,
                        StatementMailStakeholderRoleId = a.stmt_mail_stk_role_id,
                        ParticipantName = a.participant_nm,
                        ParentPayeeName = a.parent_payee_nm,
                        Payeepct = a.payee_pct,
                        PaymentDueDateMethodCode = a.pymt_duedate_method_cd,
                        SingleCheckIndicatorDefault = a.single_check_ind_default,
                        StatementDeliveryMethodCode = a.stmt_delivery_method_cd,
                        PaymentDeliveryMethodCode = a.pymt_delivery_method_cd,
                        StakeholderId1 = a.stk_id_1,
                        StakeholderRoleCode1 = a.stk_role_cd_1,
                        StatementContactEmailId = a.stmt_contact_email_id,
                        PaymentContactEmailId = a.pymt_contact_email_id,
                        StakeholderId2 = a.stk_id_2,
                        StakeholderRoleCode2 = a.stk_role_cd_2,
                        StakeholderId3 = a.stk_id_3,
                        StakeholderRoleCode3 = a.stk_role_cd_3,
                        CLTemplateCode = a.cl_template_cd,
                        CLEBSCSigCode = a.cl_ebsc_sig_cd,
                        CLOnBehalfCode = a.cl_on_behalf_cd,
                        SAPVendorId = a.sap_vendor_id,
                        EmployeeId = a.empl_id,
                        EmployeeClass = a.empl_class,
                        EmployeerCode = a.empl_rcd,
                        Company = a.company,
                        TaxFormCode = a.cl_taxform_cd,
                        PayTaxCode = a.pay_tax_cd,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by,
                    }).ToList();
        }
    }

    public class SetupContractPayeeAUDRepository : GenericSPRepository<PayeeEntity, npc_sp_par_updset_conpayeedetail_Result>, ISetupContractPayeeAUDRepository
    {
        public SetupContractPayeeAUDRepository() : base(ParProcNames.SetupContractPayeeAUD)
        {
        }
    }
    #endregion

    #region Contract Revision
    public class CCsDetailRepository : GenericSPRepository<CCsEntity, npc_sp_par_getset_conccdetail_Result>, ICCsDetailRepository
    {
        public CCsDetailRepository() : base(ParProcNames.CCsDetail)
        {
        }

        protected override List<CCsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conccdetail_Result> spResult)
        {
            return (from a in spResult
                    select new CCsEntity
                    {
                        StakeholderId = a.stk_id,
                        ContractGroupDesc = a.contract_group_desc,
                        AreaCode = a.area_cd,
                        GroupId = a.group_id,
                        Jobcode = a.job_code,
                        Contractid = a.contract_id,
                        Participantstkroleid = a.participant_stk_role_id,
                        ParticipantName = a.participant_nm,
                        PayeeName = a.payee_nm,
                        CCName = a.cc_name,
                        CCStakeholderId = a.cc_stk_role_id,
                        AddrId = a.addr_id,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        PayeeId = a.payee_id,
                        AddrLine1 = a.addr_line1,
                        AddrLine2 = a.addr_line2,
                        AddrLine3 = a.addr_line3,
                        CCcontactstkroleId = a.cc_contact_stk_role_id,
                        ContactName = a.contact_name,
                        CCContactMailAddrId = a.cc_contact_mail_addr_id,
                        CaddrLine1 = a.Caddr_line1,
                        CaddrLine2 = a.Caddr_line2,
                        CaddrLine3 = a.Caddr_line3,
                        ObligationNo = a.oblig_nbr,
                        CCDeliveryMethodCode = a.cc_delivery_method_cd,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by,
                        EmailAddr = a.email_Addr
                    }).ToList();
        }
    }

    public class CCsAUDRepository : GenericSPRepository<CCsEntity, npc_sp_par_updset_conccdetail_Result>, ICCsAUDRepository
    {
        public CCsAUDRepository() : base(ParProcNames.CCsDetailAUD)
        {
        }
    }
    #endregion

    #region Group Product
    public class GroupProductDetailRepository : GenericSPRepository<GroupProductEntity, npc_sp_par_getset_congrpproddetail_Result>, IGroupProductDetailRepository
    {
        public GroupProductDetailRepository() : base(ParProcNames.SetupContractGroupProductDetail)
        {
        }

        protected override List<GroupProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_congrpproddetail_Result> spResult)
        {
            return (from a in spResult
                    select new GroupProductEntity
                    {
                        ContractGroupDesc = a.contract_group_desc,
                        GroupId = a.group_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        EffectiveDateFormatted = a.No_column_name1,
                        ExpirationDateFormatted = a.exp_dt,
                        AllocatedPercent = a.alloc_pct,
                        MultipleProductHeading = a.multi_product_heading,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        RevisedDate = a.revised_dt,
                        RevisedBy = a.revised_by,
                        ReportAsProductId = a.report_as_product_id,
                    }).ToList();
        }
    }

    public class GroupProductAUDRepository : GenericSPRepository<GroupProductEntity, npc_sp_par_updset_congrpproddetail_Result>, IGroupProductAUDRepository
    {
        public GroupProductAUDRepository() : base(ParProcNames.SetupContractGroupProductAUD)
        {
        }
    }
    #endregion

    #region Setup Contract BCC
    public class BCCAUDRepository : GenericSPRepository<BCCEntity, npc_sp_par_updset_conbccdetail_Result>, IBCCAUDRepository
    {
        public BCCAUDRepository() : base(ParProcNames.BCCDetailAUD)
        {

        }
    }

    public class BCCDetailRepository : GenericSPRepository<BCCEntity, npc_sp_par_getset_conbccdetail_Result>, IBCCDetailRepository
    {
        public BCCDetailRepository() : base(ParProcNames.BCCDetail)
        {
        }
        protected override List<BCCEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conbccdetail_Result> spResult)
        {
            return (from a in spResult
                    select new BCCEntity
                    {
                        BCCId = a.bcc_id,
                        ParticipantId = a.participant_id,
                        StakeholderName = a.bcc_nm,
                        StakeholderRoleId = a.bcc_stk_role_id,
                        StakeholderAddressId = a.addr_id,
                        AddressLine1 = a.addr_line1,
                        AddressLine2 = a.addr_line2,
                        AddressLine3 = a.addr_line3,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    #endregion

    #region Setup Contract FSO
    public class FSOAUDRepository : GenericSPRepository<FSOEntity, npc_sp_par_updset_confsodetail_Result>, IFSOAUDRepository
    {
        public FSOAUDRepository() : base(ParProcNames.FSODetailAUD)
        {

        }

    }

    public class FSODetailRepository : GenericSPRepository<FSOEntity, npc_sp_par_getset_confsodetail_Result>, IFSODetailRepository
    {
        public FSODetailRepository() : base(ParProcNames.FSODetail)
        {
        }
        protected override List<FSOEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_confsodetail_Result> spResult)
        {
            return (from a in spResult
                    select new FSOEntity
                    {
                        ObligationNumber = a.fso_id,
                        ContractGroupDescription = a.contract_group_desc,
                        AreaCode = a.area_cd,
                        JobCode = a.job_code,
                        ContractId = a.contract_id,
                        Name = a.name,
                        FSOId = a.fso_id,
                        ParentFSOId = a.parent_fso_id,
                        ReportsTo = a.fso_reports_to,
                        ParticipantStakeRoleId = a.participant_stk_role_id,
                        ParticipationId = a.participant_id,
                        CreatedBy = a.created_by,
                        ParticipantName = a.participant_name,
                        StakeholderRoleId = a.fso_stk_role_id,
                        JobCategoryCode = a.fso_job_category_cd,
                        EffectiveDate = a.Eff_dt,
                        ExpirationDate = a.exp_dt,
                        StatementDisplayIndicator = a.stmt_display_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }
    #endregion

    #region Participant
    public class ParticipantsDetailRepository : GenericSPRepository<ParticipantEntity, npc_sp_par_getset_conpartdetail_Result>, IParticipantDetailsRepository
    {
        public ParticipantsDetailRepository() : base(ParProcNames.ParticipantDetail)
        {
        }

        protected override List<ParticipantEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conpartdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ParticipantEntity
                    {
                        Name = a.name,
                        BuyoutDate = a.buyout_dt,
                        ParticipantStakeRoleId = a.participant_stk_role_id,
                        AreaCode = a.area_cd,
                        GroupId = a.group_id,
                        JobCode = a.job_code,
                        ContractId = a.contract_id,
                        PartJobCategoryCode = a.part_job_category_cd,
                        ContractGroupNumber = a.contract_group_nbr,
                        ObligationNumber = a.oblig_nbr,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class ParticipantsAUDRepository : GenericSPRepository<ParticipantEntity, npc_sp_par_updset_conpartdetail_Result>, IParticipantAUDRepository
    {
        public ParticipantsAUDRepository() : base(ParProcNames.ParticipantDetailAUD)
        {
        }
    }
    public class ParticipantCountFlagRepository : GenericSPRepository<ParticipantEntity, npc_sp_par_getset_contpartflag_Result>, IParticipantCountFlagRepository
    {
        public ParticipantCountFlagRepository() : base(ParProcNames.ParticipantCountFlag)
        {
        }

        protected override List<ParticipantEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_contpartflag_Result> spResult)
        {
            return (from a in spResult
                    select new ParticipantEntity
                    {
                        NoofParticipants = a.cnt,
                        AllParticipantshaveBuyoutDate = a.exists_flag,
                        OnlyCurrentParthasnoBuyoutDate = a.only_part
                    }).ToList();
        }
    }
    #endregion

    #region Contract Product
    public class ContractProductDetailRepository : GenericSPRepository<ContractProductEntity, npc_sp_par_getset_conproddetail_Result>, IContractProductDetailRepository
    {
        public ContractProductDetailRepository() : base(ParProcNames.SetupContractContractProductDetail)
        {
        }

        protected override List<ContractProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conproddetail_Result> spResult)
        {
            return (from a in spResult
                    select new ContractProductEntity
                    {
                        ProductTitle = a.product_title,
                        EffectiveDateFormatted = a.eff_dt,
                        ExpirationDateFormatted = a.exp_dt,
                        AllocatedPercent = a.alloc_pct,
                        Createdby = a.created_by,
                        CreatedDate = a.No_column_name1,
                        RevisedDate = a.No_column_name2,
                        RevisedBy = a.revised_by
                    }).ToList();
        }
    }

    public class ContractProductUpdateDeleteRepository : GenericSPRepository<ContractProductEntity, npc_sp_par_updset_congrpproddetail_Result>, IContractProductUpdateDeleteRepository
    {
        public ContractProductUpdateDeleteRepository() : base(ParProcNames.SetupContractContractProductUpdateDelete)
        {
        }
    }

    public class ContractProductAssignRemoveDetailRepository : GenericSPRepository<ProductBaseEntity, npc_sp_par_getset_conprdassign_Result>, IContractProductAssignRemoveDetailRepository
    {
        public ContractProductAssignRemoveDetailRepository() : base(ParProcNames.SetupContractContractProductAssignRemoveDetail)
        {
        }
        protected override List<ProductBaseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_conprdassign_Result> spResult)
        {
            return (from a in spResult
                    select new ProductBaseEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        Status = a.status
                    }).ToList();
        }
    }

    public class ContractProductAssignRemoveRepository : GenericSPRepository<ContractProductEntity, npc_sp_par_updset_congrpproddetail_Result>, IContractProductAssignRemoveRepository
    {
        public ContractProductAssignRemoveRepository() : base(ParProcNames.SetupContractContractProductAssignRemove)
        {
        }
    }
    #endregion
}