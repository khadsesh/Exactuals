using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    #region Setup Contract Hierarchy
    public class BLSetupContractHierarchy : IBLSetupContractHierarchy
    {
        private readonly ISetupContractHierarchyRepository _SetupContractHierarchyRepo;
        private readonly ISetupContractStmtFrequencyRepository _SetupContractStmtFrequencyRepo;

        public BLSetupContractHierarchy(ISetupContractHierarchyRepository SetupContractHierarchyRepo, ISetupContractStmtFrequencyRepository SetupContractStmtFrequencyRepo
            )
        {
            _SetupContractHierarchyRepo = SetupContractHierarchyRepo;
            _SetupContractStmtFrequencyRepo = SetupContractStmtFrequencyRepo;
        }

        public List<SetupContractHierarchyTreeModel> GetContractGroupList(SetupContractHierarchyTreeModel SearchContext, ExceptionMessage message)
        {
            return _SetupContractHierarchyRepo.GetSPData(new
            {
                @Pcontract_grp_nbr = SearchContext.GroupId,
                @Pcontract_nbr = SearchContext.ContractId,
                @Ppart_dept_cd = SearchContext.ParDeptCode,
                @Ppart_job_categ_cd = SearchContext.ParJobCategoryCode,
            }, true, message).EntityList;
        }
    }

    public class BLSetupContractStmtFrequency : IBLSetupContractStmtFrequency
    {
        private readonly ISetupContractStmtFrequencyRepository _SetupContractStmtFrequencyRepo;
        private readonly ISetupContractStmtFrequencyDetailRepository _SetupContractStmtFrequencyDetailRepo;
        private readonly ISetupContractStmtFrequencyAUDRepository _SetupContractStmtFrequencyAUDRepo;


        public BLSetupContractStmtFrequency(ISetupContractStmtFrequencyRepository SetupContractStmtFrequencyRepo,
            ISetupContractStmtFrequencyDetailRepository SetupContractStmtFrequencyDetailRepo, ISetupContractStmtFrequencyAUDRepository SetupContractStmtFrequencyAUDRepo)
        {
            _SetupContractStmtFrequencyRepo = SetupContractStmtFrequencyRepo;
            _SetupContractStmtFrequencyDetailRepo = SetupContractStmtFrequencyDetailRepo;
            _SetupContractStmtFrequencyAUDRepo = SetupContractStmtFrequencyAUDRepo;
        }

        public List<SetupContractStmtFrequencyEntity> GetStmtFrequencyList(SetupContractStmtFrequencyEntity SearchContext, ExceptionMessage message)
        {
            return _SetupContractStmtFrequencyRepo.GetSPData(new
            {
                @Pcontract_nbr = SearchContext.ContractId,
                @Pind = SearchContext.Indicator,
            }, message).EntityList;
        }

        public SetupContractStmtFrequencyEntity GetRecordDetail(SetupContractStmtFrequencyEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupContractStmtFrequencyEntity> ModelData = _SetupContractStmtFrequencyDetailRepo.GetSPData(
              new
              {
                  @Pcontract_nbr = searchContext.ContractId,
                  @Pcal_source_cd = searchContext.CalcSource,
                  @Pday_id = searchContext.DayId,
                  @Pind = searchContext.Indicator,
              }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public SetupContractStmtFrequencyEntity Update(SetupContractStmtFrequencyEntity updateEntity, ExceptionMessage message)
        {
            return _SetupContractStmtFrequencyAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupContractStmtFrequencyEntity newEntity, char action)
        {
            return new
            {
                @Pcontract_grp_nbr = newEntity.Groupid,
                @Pcontract_nbr = newEntity.ContractId,
                @Pcal_source_cd = newEntity.CalcSource,
                @Pfreq_cd = newEntity.StmtfrequencyCode,
                @Pday_id = newEntity.DayId,
                @Pnbr = newEntity.NumberOfPeriod,
                @Pfreq_cd_old = newEntity.StmtFrequencyOld,
                @Ptop_ind = newEntity.BeginIndicator,
                @Pday_id_old = newEntity.DayIdOld,
                @Plast_ind = newEntity.LastIndicator,
                @Pind = newEntity.Indicator,
                @Pdays_before_penalty = newEntity.DaysDue,
                @PChangedate = newEntity.Updatedate == 1 ? newEntity.Updatedate : null,
                @PAction = action,
            };
        }
    }
    #endregion

    public class BLSetupContractHistory : IBLSetupContractHistory
    {
        private readonly ISetupContractHistoryRepository _SetupContractHistoryRepo;
        private readonly ISetupContractHistoryReportDetailRepository _SetupContractHistoryReportDetailRepo;
        private readonly ISetupContractHistoryReportHeaderRepository _SetupContractHistoryReportHeaderRepo;

        public BLSetupContractHistory(ISetupContractHistoryRepository SetupContractHistoryRepo, ISetupContractHistoryReportDetailRepository SetupContractHistoryReportDetailRepo, ISetupContractHistoryReportHeaderRepository SetupContractHistoryReportHeaderRepo)
        {
            _SetupContractHistoryRepo = SetupContractHistoryRepo;
            _SetupContractHistoryReportDetailRepo = SetupContractHistoryReportDetailRepo;
            _SetupContractHistoryReportHeaderRepo = SetupContractHistoryReportHeaderRepo;
        }

        public List<SetupContractHistoryEntity> GetRecordList(SetupContractHistoryEntity searchContext, ExceptionMessage message)
        {
            return _SetupContractHistoryRepo.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId,
                @Pday_id = searchContext.DayId,
                @Pdescending_ind = searchContext.DescendingIndicator
            }, true, message).EntityList;
        }

        public List<SetupContractHistoryReportEntity> GetReport(SetupContractHistoryReportEntity searchContext, ExceptionMessage message)
        {
            List<SetupContractHistoryReportEntity> modelData = new List<SetupContractHistoryReportEntity>();
            List<SetupContractHistoryReportDetailEntity> modelDataTemp = new List<SetupContractHistoryReportDetailEntity>();
            modelData.Add(new SetupContractHistoryReportEntity());
            modelData[0].SetupContractHistoryReportHeader = _SetupContractHistoryReportHeaderRepo.GetSPData(new { @Pmode = 'H', @Pcontract_id = searchContext.ContractId, @Pperiod_end_dt = searchContext.DayId }, true, message).EntityList;
            modelDataTemp = _SetupContractHistoryReportDetailRepo.GetSPData(new { @Pmode = 'D', @Pcontract_id = searchContext.ContractId, @Pperiod_end_dt = searchContext.DayId }, true, message).EntityList;
            string oldContractNumber = "", oldPeriod = "";
            foreach (SetupContractHistoryReportDetailEntity r in modelDataTemp)
            {
                SetupContractHistoryReportDetailEntity o = new SetupContractHistoryReportDetailEntity();
                if (r.ContractNumber == oldContractNumber)
                    o.ContractNumber = "";
                else
                    o.ContractNumber = r.ContractNumber + " - " + r.Participant;
                if (r.Period == oldPeriod && r.ContractNumber == oldContractNumber)
                    o.Period = "";
                else
                    o.Period = r.Period;
                o.Participant = r.Participant;
                o.ExecutedDate1 = r.ExecutedDate1;
                o.AssigneeUser = r.AssigneeUser;
                o.ActionDescription = r.ActionDescription;
                o.ActivityExecutedByUserid = r.ActivityExecutedByUserid;
                o.ExecutedDate2 = r.ExecutedDate2;
                o.DayId = r.DayId;
                o.ContractId = r.ContractId;
                oldContractNumber = r.ContractNumber;
                oldPeriod = r.Period;
                modelData[0].SetupContractHistoryReportDetail.Add(o);
            }
            modelDataTemp = null;
            return modelData;
        }
    }

    public class BLSetupContractStmtProcOrder : IBLSetupContractStmtProcOrder
    {
        private readonly ISetupContractStmtProcOrderRepository _SetupContractStmtProcOrderRepo;
        private readonly IStmtProcOrderReseqRepository _StmtProcOrderReseqRepo;
        private readonly IStmtProcOrderUnassignRepository _StmtProcOrderUnassignRepo;
        private readonly IStmtProcOrderAssignRemoveRepository _StmtProcOrderAssignRemoveRepo;

        public BLSetupContractStmtProcOrder
            (ISetupContractStmtProcOrderRepository SetupContractStmtProcOrderRepo, IStmtProcOrderReseqRepository StmtProcOrderReseqRepo, IStmtProcOrderUnassignRepository StmtProcOrderUnassignRepo, IStmtProcOrderAssignRemoveRepository StmtProcOrderAssignRemoveRepo)
        {
            _SetupContractStmtProcOrderRepo = SetupContractStmtProcOrderRepo;
            _StmtProcOrderReseqRepo = StmtProcOrderReseqRepo;
            _StmtProcOrderUnassignRepo = StmtProcOrderUnassignRepo;
            _StmtProcOrderAssignRemoveRepo = StmtProcOrderAssignRemoveRepo;
        }

        public List<SetupContractStmtProcOrderEntity> GetRecordList(SetupContractStmtProcOrderEntity searchContext, ExceptionMessage message)
        {
            return _SetupContractStmtProcOrderRepo.GetSPData(new { @Pcontract_grp_nbr = searchContext.ContractGroupId, @Pcontract_nbr = searchContext.ContractId == 0 ? null : searchContext.ContractId }, true, message).EntityList;
        }

        public SetupContractStmtProcOrderEntity Resequence(SetupContractStmtProcOrderEntity resequenceEntity, ExceptionMessage message)
        {
            return _StmtProcOrderReseqRepo.SaveUpdateDeleteSPData(new { @Pcontract_group_nbr = resequenceEntity.ContractGroupId, @Pcontract_nbr = resequenceEntity.ContractId, @PStr_Seq = resequenceEntity.StringSequence }, true, message).Entity;
        }

        public List<SetupContractStmtProcOrderEntity> GetUnassignList(SetupContractStmtProcOrderEntity searchContext, ExceptionMessage message)
        {
            return _StmtProcOrderUnassignRepo.GetSPData(new
            {
                @Pcontract_grp_id = searchContext.ContractId,
                @Pgroup_id = searchContext.ContractGroupId,
                @Pstk_role_id = searchContext.StakeHolderRoleId == 0 ? null : searchContext.StakeHolderRoleId,
                @Pproduct_id = searchContext.ProductId == 0 ? null : searchContext.ProductId
            }, true, message).EntityList;
        }

        public void UpdateAssignUnassignList(SetupContractStmtProcOrderEntity entity, ExceptionMessage message)
        {
            List<AssignRemoveEntity> ContractsToAssign = (from assign in entity.AssignRemoveEntity
                                                          where assign.Mode
                                                          select assign).ToList();
            List<AssignRemoveEntity> ContractsToRemove = (from remove in entity.AssignRemoveEntity
                                                          where !remove.Mode
                                                          select remove).ToList();
            int MaxLength = ContractsToAssign.Count > ContractsToRemove.Count ? ContractsToAssign.Count : ContractsToRemove.Count;
            object objparams;
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Pgroup_id = entity.ContractGroupId,
                    @Passign_group_id = (ContractsToAssign.Count - 1) >= i ? ContractsToAssign[i].AssignGroupId : null,
                    @Passign_stmt_nbr = (ContractsToAssign.Count - 1) >= i ? ContractsToAssign[i].AssignStatementNumber : null,
                    @PUnassign_group_id = (ContractsToRemove.Count - 1) >= i ? ContractsToRemove[i].UnAssignGroupId : null,
                    @PUnassign_stmt_nbr = (ContractsToRemove.Count - 1) >= i ? ContractsToRemove[i].UnAssignStatementNumber : null,
                };
                MainViewModel<SetupContractStmtProcOrderEntity> ModelData = _StmtProcOrderAssignRemoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
            }
        }
    }

    public class BLSetupContractStmtCopy : IBLSetupContractStmtCopy
    {
        private readonly ISetupContractStmtCopyRepository _SetupContractStmtCopyRepository;

        public BLSetupContractStmtCopy(ISetupContractStmtCopyRepository SetupContractStmtCopyRepo)
        {
            _SetupContractStmtCopyRepository = SetupContractStmtCopyRepo;
        }

        public SetupContractStmtCopyEntity Update(SetupContractStmtCopyEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity);
            return _SetupContractStmtCopyRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        private object SetSaveUpdateParams(SetupContractStmtCopyEntity updateEntity)
        {
            object objparams = new
            {
                @pcont_nbr = updateEntity.ContractId,
                @pstmt_desc = updateEntity.NewStmtName,
                @pexhibit_stmt_nbr = updateEntity.StmtNbr,
                @porientation_ind = updateEntity.OrientationIndex,
                @pselection_ind = updateEntity.SelectionIndex,
                @pexist_stmt_id = updateEntity.ExistingStmtId,
                @pproduct_ind = updateEntity.CopyProducts,
                @padj_ind = updateEntity.CopyAdjustments,
                @pconv_ind = updateEntity.CopyConversion,
                @pinc_ind = updateEntity.CopyIncExc,
                @pfee_ind = updateEntity.CopyFee,
                @pprorate_expenses_ind = updateEntity.ProrateExpensesIndex,
                @ppaper_size_ind = updateEntity.PaperSizeIndex,
                @pmulti_product_ind = updateEntity.MultiProductIndex,
                @roll_3rdparty_ind = updateEntity.RollPartyIndex,
                @stmt_nbr_ind = updateEntity.StmtNbrIndex,
                @pcopy_contract_ind = updateEntity.CopyContractIndex,
                @paction = updateEntity.PAction,
                @precon_rpt_ind = updateEntity.ReconRptIndex,
                @ptotal_colm_visible_ind = updateEntity.TotalColmVisibleIndex,
                @pdrilldown_rpt_ind = updateEntity.DrilldownRptIndex,
                @precon_rpt_multi_product_ind = updateEntity.ReconRptMultiProductIndex,
                @Pitd = updateEntity.ITD,
                @Pcurrent_period = updateEntity.CurrentPeriod,
                @Pcollapse = updateEntity.Collapse
            };
            return objparams;
        }

    }

    public class BLSetupContractComments : IBLSetupContractComments
    {
        private readonly ISetupContractCommentsRepository _ISetupContractCommentsRepo;
        private readonly ISetupContractCommentsDetailRepository _ISetupContractCommentsDetailRepo;
        private readonly ISetupContractCommentsAUDRepository _ISetupContractCommentsAUDRepo;

        public BLSetupContractComments(ISetupContractCommentsRepository SetupContractCommentsRepo, ISetupContractCommentsDetailRepository SetupContractCommentsDetailRepo, ISetupContractCommentsAUDRepository SetupContractCommentsAUDRepo)
        {
            _ISetupContractCommentsRepo = SetupContractCommentsRepo;
            _ISetupContractCommentsDetailRepo = SetupContractCommentsDetailRepo;
            _ISetupContractCommentsAUDRepo = SetupContractCommentsAUDRepo;
        }

        public List<SetupContractCommentsEntity> GetRecordList(SetupContractCommentsEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pgroup_id = searchContext.GroupId,
                @Pcreated_dt_from = searchContext.CreatedDateFrom,
                @Pcreated_dt_to = searchContext.CreatedDateTo,
                @Pday_id_from = searchContext.DayIdFrom,
                @Pday_id_to = searchContext.DayIdTo,
                @Prevised_dt_from = searchContext.RevisedDateFrom,
                @Prevised_dt_to = searchContext.RevisedDateTo,
                @Preason_type_cd_str = searchContext.Reason
            };
            MainViewModel<SetupContractCommentsEntity> ModelData = _ISetupContractCommentsRepo.GetSPData(objparams, message);
            foreach (SetupContractCommentsEntity Entity in ModelData.EntityList)
            {
                if (Entity.CommentDescription != null)
                    Entity.CommentDescription = Entity.CommentDescription.Replace("[br]", "<br>");
            }
            return ModelData.EntityList;
        }


        public SetupContractCommentsEntity GetRecordDetail(SetupContractCommentsEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupContractCommentsEntity> ModelData = _ISetupContractCommentsDetailRepo.GetSPData(new { @Pgroup_comment_id = searchContext.GroupCommentId }, true, message, true);
            if (ModelData.EntityList[0].CommentDescription != null)
                ModelData.EntityList[0].CommentDescription = ModelData.EntityList[0].CommentDescription.Replace("[br]", "<br>");
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupContractCommentsEntity updateEntity, ExceptionMessage message)
        {
            _ISetupContractCommentsAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public SetupContractCommentsEntity Update(SetupContractCommentsEntity updateEntity, ExceptionMessage message)
        {
            return _ISetupContractCommentsAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupContractCommentsEntity newEntity, char action)
        {
            if (newEntity.CommentDescription != null)
                newEntity.CommentDescription = newEntity.CommentDescription.Replace("\n", "[br]");
            return new
            {
                @Pgroup_comment_id = newEntity.GroupCommentId,
                @Pgroup_id = newEntity.GroupId,
                @Preason_type_cd = newEntity.ReasonCode,
                @Pcomment_desc = newEntity.CommentDescription,
                @PAction = action
            };
        }
    }

    public class BLSetupContractTerrHier : IBLSetupContractTerrHier
    {
        private readonly ISetupContractTerrHierListRepository _SetupContractTerritoryHierarchyListRepo;
        private readonly ISetupContractTerrHierMoveToRepository _SetupContractTerritoryHierarchyMoveToRepo;
        private readonly ISetupContractTerrHierIdentifyNewListRepository _SetupContractTerrHierIdentifyNewListRepo;
        private readonly ISetupContractTerrHierIdentifyNewRepository _SetupContractTerrHierIdentifyNewRepo;
        private readonly ISetupContractTerrHierMassMoveListRepository _SetupContractTerrHierMassMoveListRepo;
        private readonly ISetupContractTerrHierMassMoveRepository _SetupContractTerrHierMassMoveRepo;
        private readonly ISetupContractTerrHierDetailRepository _SetupContractTerrHierDetailRepo;
        private readonly ISetupContractTerrHierADURepository _SetupContractTerrHierADURepo;

        public BLSetupContractTerrHier(ISetupContractTerrHierListRepository SetupContractTerritoryHierarchyListRepo, ISetupContractTerrHierMoveToRepository SetupContractTerritoryHierarchyMoveToRepo,
             ISetupContractTerrHierIdentifyNewListRepository SetupContractTerrHierIdentifyNewListRepo, ISetupContractTerrHierIdentifyNewRepository SetupContractTerrHierIdentifyNewRepo,
        ISetupContractTerrHierMassMoveListRepository SetupContractTerritoryHierarchyMassMoveListRepo, ISetupContractTerrHierMassMoveRepository SetupContractTerritoryHierarchyMassMoveRepo,
             ISetupContractTerrHierDetailRepository SetupContractTerrHierDetailRepo, ISetupContractTerrHierADURepository SetupContractTerrHierADURepo)
        {
            _SetupContractTerritoryHierarchyListRepo = SetupContractTerritoryHierarchyListRepo;
            _SetupContractTerritoryHierarchyMoveToRepo = SetupContractTerritoryHierarchyMoveToRepo;
            _SetupContractTerrHierIdentifyNewListRepo = SetupContractTerrHierIdentifyNewListRepo;
            _SetupContractTerrHierIdentifyNewRepo = SetupContractTerrHierIdentifyNewRepo;
            _SetupContractTerrHierMassMoveListRepo = SetupContractTerritoryHierarchyMassMoveListRepo;
            _SetupContractTerrHierMassMoveRepo = SetupContractTerritoryHierarchyMassMoveRepo;
            _SetupContractTerrHierDetailRepo = SetupContractTerrHierDetailRepo;
            _SetupContractTerrHierADURepo = SetupContractTerrHierADURepo;
        }

        public TerritoryHierarchyEntity GetRecordDetail(TerritoryHierarchyEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<TerritoryHierarchyEntity> ModelData = _SetupContractTerrHierDetailRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Pterr_cd = searchContext.TerritoryCode }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
        public void Add(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            _SetupContractTerrHierADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Add), true, message);
        }

        public TerritoryHierarchyEntity Update(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            return _SetupContractTerrHierADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Edit), true, message).Entity;
        }

        public TerritoryHierarchyEntity Delete(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            return _SetupContractTerrHierADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Delete), true, message).Entity;
        }

        public List<TerritoryHierarchyTreeModel> GetRecordList(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            if (searchContext.RootTerritoryCode == "SHOWALL_FOR_MASSMOVE" || searchContext.RootTerritoryCode == "SHOWALL_ONLY_Z_AND_R")
                return _SetupContractTerrHierMassMoveListRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @root_terr_cd = searchContext.RootTerritoryCode }, true, message).EntityList;
            else
                return _SetupContractTerritoryHierarchyListRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @root_terr_cd = searchContext.RootTerritoryCode }, true, message).EntityList;
        }

        public TerritoryHierarchyEntity MoveTo(List<TerritoryHierarchyEntity> moveToEntity, ExceptionMessage message)
        {
            return _SetupContractTerritoryHierarchyMoveToRepo.SaveUpdateDeleteSPData(new
            {
                @Pcopymove_ind = moveToEntity[0].MoveCopyIndicator,
                @Pcontract_id = moveToEntity[0].ContractId,
                @Psrc_terr_root_cd = moveToEntity[0].RootTerritoryCode,
                @Psrc_terr_cd = moveToEntity[0].TerritoryCode,
                @Psrc_terr_type_cd = moveToEntity[0].TerritoryTypeCode,
                @Pdest_terr_root_cd = moveToEntity[1].RootTerritoryCode,
                @Pdest_terr_cd = moveToEntity[1].TerritoryCode,
                @Pdest_terr_type_cd = moveToEntity[1].TerritoryTypeCode,
                @Psuper_terr_cd = moveToEntity[1].RootTerritoryCode
            }, true, message).Entity;
        }

        public List<TerritoryHierarchyEntity> GetRecordListIdentifyNew(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            return _SetupContractTerrHierIdentifyNewListRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId }, true, message).EntityList;
        }

        public TerritoryHierarchyEntity IdentifyNewUpdate(TerritoryHierarchyEntity identifyNewEntity, ExceptionMessage message)
        {
            return _SetupContractTerrHierIdentifyNewRepo.SaveUpdateDeleteSPData(new
            {
                @Pcontract_id = identifyNewEntity.ContractId,
                @Pcontract_terr_cd = identifyNewEntity.TerritoryCode,
                @Pcontract_parent_terr_cd = identifyNewEntity.RootTerritoryCode,
                @Plvl_no = identifyNewEntity.LevelNo
            }, true, message).Entity;
        }

        public TerritoryHierarchyEntity MassMoveUpdate(TerritoryHierarchyEntity massMoveEntity, ExceptionMessage message)
        {
            string[] strarray = new string[20];
            string[] strlst = BusinessUtilities.SplitString(massMoveEntity.TerritoryCode, 7500, strarray.Length, "|");
            return _SetupContractTerrHierMassMoveRepo.SaveUpdateDeleteSPData(new
            {
                @Pcontract_id = massMoveEntity.ContractId,
                @Pregion_to = massMoveEntity.RootTerritoryCode,
                @Pid_str1 = strlst[0].ToString(),
                @Pid_str2 = strlst[1].ToString(),
                @Pid_str3 = strlst[2].ToString(),
                @Pid_str4 = strlst[3].ToString(),
                @Pid_str5 = strlst[4].ToString(),
                @Pid_str6 = strlst[5].ToString(),
                @Pid_str7 = strlst[6].ToString(),
                @Pid_str8 = strlst[7].ToString(),
                @Pid_str9 = strlst[8].ToString(),
                @Pid_str10 = strlst[9].ToString(),
                @Pid_str11 = strlst[10].ToString(),
                @Pid_str12 = strlst[11].ToString(),
                @Pid_str13 = strlst[12].ToString(),
                @Pid_str14 = strlst[13].ToString(),
                @Pid_str15 = strlst[14].ToString(),
                @Pid_str16 = strlst[15].ToString(),
                @Pid_str17 = strlst[16].ToString(),
                @Pid_str18 = strlst[17].ToString(),
                @Pid_str19 = strlst[18].ToString(),
                @Pid_str20 = strlst[19].ToString(),
            }, false, message).Entity;
        }

        private object SetParams(TerritoryHierarchyEntity newEntity, char action)
        {
            return new
            {
                @Pcontract_id = newEntity.ContractId,
                @Pterr_cd = newEntity.TerritoryCode,
                @Plang_cd = newEntity.LanguageCode,
                @Pshort_nm = newEntity.ShortName,
                @Pterr_nm = newEntity.LongName,
                @Pparent_terr_cd = newEntity.ParentTerrCode,
                @Pparent_level_nbr = newEntity.ParentLevelNumber,
                @Proot_cd = newEntity.RootTerritoryCode,
                @PAction = action
            };
        }
    }

    public class BLSetupContractGroup : IBLSetupContractGroup
    {
        private readonly ISetupContractRouteStatusRepository _SetupContractRouteStatusRepo;
        public BLSetupContractGroup(ISetupContractRouteStatusRepository SetupContractRouteStatusRepo)
        {
            _SetupContractRouteStatusRepo = SetupContractRouteStatusRepo;
        }

        public ContractRouteStatus GetContractRouteStatus(ContractRouteStatus searchContext, ExceptionMessage message)
        {
            MainViewModel<ContractRouteStatus> ModelData = _SetupContractRouteStatusRepo.GetSPData(new
            { @Pcontract_id = searchContext.ContractId }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }

    public class BLSetupContract : IBLSetupContract
    {
        private readonly ISetupContractGroupDetailRepository _SetupContractGroupDetailRepo;
        private readonly ISetupContractGroupAUDRepository _SetupContractGroupAUDRepo;
        private readonly ISetupContractAbstractRepository _SetupContractAbstractRepo;
        private readonly ISetupContractOverrideRouteRepository _SetupContractOverrideRouteRepo;
        private readonly ISetupContractOverrideRouteFCARepository _SetupContractOverrideRouteFCARepo;
        private readonly ISetupContractOverrideRouteACRRepository _SetupContractOverrideRouteACRRepo;
        private readonly ISetupContractDetailRepository _SetupContractDetailRepo;
        private readonly ISetupContractAUDRepository _SetupContractAUDRepo;
        private readonly ISetupContractRevisionDetailRepository _SetupContractRevisionRepo;
        private readonly ISetupContractRevisionAUDRepository _SetupContractRevisionAUDRepo;
        private readonly ISetupContractPayeeAUDRepository _SetupContractPayeeAUDRepo;
        private readonly ISetupContractPayeeDetailRepository _SetupContractPayeeDetailRepo;
        private readonly ISetupContractStatementAUDRepository _SetupContractStatementAUDRepo;
        private readonly ISetupContractStatementDetailRepository _SetupContractStatementDetailRepo;
        private readonly ICCsDetailRepository _CCsDetailRepo;
        private readonly ICCsAUDRepository _CCsAUDRepo;
        private readonly IParticipantDetailsRepository _ParticipationDetailsRepo;
        private readonly IParticipantAUDRepository _ParticipationAUDRepo;
        private readonly IGroupProductAUDRepository _GroupProductAUDRepo;
        private readonly IGroupProductDetailRepository _GroupProductDetailRepo;
        private readonly IBCCAUDRepository _BCCAUDRepo;
        private readonly IBCCDetailRepository _BCCDetailRepo;
        private readonly IFSOAUDRepository _FSOAUDRepo;
        private readonly IFSODetailRepository _FSODetailRepo;
        private readonly IContractProductUpdateDeleteRepository _ContractProductUpdateDeleteRepo;
        private readonly IContractProductDetailRepository _ContractProductDetailRepo;
        private readonly IContractProductAssignRemoveDetailRepository _ContractProductAssignRemoveDetailRepo;
        private readonly IContractProductAssignRemoveRepository _ContractProductAssignRemoveRepo;
        private readonly ISetupStmtProductDetailRepository _SetupStmtProductDetailRepo;
        private readonly ISetupStmtProductUpdateDeleteRepository _SetupStmtProductUpdateDeleteRepo;
        private readonly IParticipantCountFlagRepository _ParticipantCountFlagRepo;
        public BLSetupContract(
            ISetupContractGroupDetailRepository SetupContractGroupDetailRepo,
            ISetupContractGroupAUDRepository SetupContractGroupAUDRepo,
            ISetupContractAbstractRepository SetupContractAbstractRepo,
            ISetupContractOverrideRouteRepository SetupContractOverrideRouteRepo,
            ISetupContractOverrideRouteFCARepository SetupContractOverrideRouteFCARepo,
            ISetupContractOverrideRouteACRRepository SetupContractOverrideRouteACRRepo,
            ISetupContractDetailRepository SetupContractDetailRepo,
            ISetupContractAUDRepository SetupContractAUDRepo,
            ISetupContractRevisionDetailRepository SetupContractRevisionRepo,
            ISetupContractRevisionAUDRepository SetupContractRevisionAUDRepo,
            ISetupContractPayeeAUDRepository SetupContractPayeeAUDRepo,
            ISetupContractPayeeDetailRepository SetupContractPayeeDetailRepo,
            ISetupContractStatementAUDRepository SetupContractStatementAUDRepo,
            ISetupContractStatementDetailRepository SetupContractStatementDetailRepo,
            ICCsDetailRepository CCsDetailRepo,
            ICCsAUDRepository CCsAUDRepo,
            IGroupProductAUDRepository GroupProductAUDRepo, IGroupProductDetailRepository GroupProductDetailRepo,
            IBCCAUDRepository BCCAUDRepo,
            IBCCDetailRepository BCCDetailRepo,
            IFSOAUDRepository FSOAUDRepo,
            IFSODetailRepository FSODetailRepo,
            IParticipantDetailsRepository ParticipationDetailsRepo,
            IParticipantAUDRepository ParticipationAUDRepo,
             IContractProductUpdateDeleteRepository ContractProductUpdateDeleteRepo, IContractProductDetailRepository ContractProductDetailRepo,
            IContractProductAssignRemoveDetailRepository ContractProductAssignRemoveDetailRepo, IContractProductAssignRemoveRepository ContractProductAssignRemoveRepo
            , ISetupStmtProductDetailRepository SetupStmtProductDetailRepo, ISetupStmtProductUpdateDeleteRepository SetupStmtProductUpdateDeleteRepo
            , IParticipantCountFlagRepository ParticipantCountFlagRepo
            )
        {
            _SetupContractGroupDetailRepo = SetupContractGroupDetailRepo;
            _SetupContractGroupAUDRepo = SetupContractGroupAUDRepo;
            _SetupContractAbstractRepo = SetupContractAbstractRepo;
            _SetupContractOverrideRouteRepo = SetupContractOverrideRouteRepo;
            _SetupContractOverrideRouteFCARepo = SetupContractOverrideRouteFCARepo;
            _SetupContractOverrideRouteACRRepo = SetupContractOverrideRouteACRRepo;
            _SetupContractDetailRepo = SetupContractDetailRepo;
            _SetupContractAUDRepo = SetupContractAUDRepo;
            _SetupContractRevisionRepo = SetupContractRevisionRepo;
            _SetupContractRevisionAUDRepo = SetupContractRevisionAUDRepo;
            _SetupContractPayeeAUDRepo = SetupContractPayeeAUDRepo;
            _SetupContractPayeeDetailRepo = SetupContractPayeeDetailRepo;
            _SetupContractStatementAUDRepo = SetupContractStatementAUDRepo;
            _SetupContractStatementDetailRepo = SetupContractStatementDetailRepo;
            _CCsDetailRepo = CCsDetailRepo;
            _CCsAUDRepo = CCsAUDRepo;
            _GroupProductAUDRepo = GroupProductAUDRepo;
            _GroupProductDetailRepo = GroupProductDetailRepo;
            _BCCAUDRepo = BCCAUDRepo;
            _BCCDetailRepo = BCCDetailRepo;
            _FSOAUDRepo = FSOAUDRepo;
            _FSODetailRepo = FSODetailRepo;
            _ParticipationDetailsRepo = ParticipationDetailsRepo;
            _ParticipationAUDRepo = ParticipationAUDRepo;
            _ContractProductUpdateDeleteRepo = ContractProductUpdateDeleteRepo;
            _ContractProductDetailRepo = ContractProductDetailRepo;
            _ContractProductAssignRemoveDetailRepo = ContractProductAssignRemoveDetailRepo;
            _ContractProductAssignRemoveRepo = ContractProductAssignRemoveRepo;
            _SetupStmtProductDetailRepo = SetupStmtProductDetailRepo;
            _SetupStmtProductUpdateDeleteRepo = SetupStmtProductUpdateDeleteRepo;
            _ParticipantCountFlagRepo = ParticipantCountFlagRepo;
        }

        public SetupContractEntity GetRecordDetail(SetupContractEntity searchContext, ExceptionMessage message)
        {
            SetupContractEntity ModelData = new SetupContractEntity();
            string ActionFlag;
            switch (searchContext.NodeType)
            {
                case "CG":
                    MainViewModel<GroupEntity> ContractGroupEntity = _SetupContractGroupDetailRepo.GetSPData(new { @Pcontract_grp_nbr = searchContext.GroupId, }, true, message, true);
                    ModelData.GroupEntity = ContractGroupEntity.EntityList != null ? ContractGroupEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CO":
                    ActionFlag = searchContext.Flag == ActionFlags.Add ? "a" : null;
                    MainViewModel<ContractEntity> ContractEntity = _SetupContractDetailRepo.GetSPData(new { @Pcontract_grp_nbr = searchContext.GroupId, @Pcontract_nbr = searchContext.ContractId, @Pmode = ActionFlag }, true, message, true);
                    ModelData.ContractEntity = ContractEntity.EntityList != null ? ContractEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "PA":
                    MainViewModel<ParticipantEntity> ParticipantEntity = _ParticipationDetailsRepo.GetSPData(new { @Pparticipant_id = searchContext.NodeId1 }, true, message);
                    ModelData.ParticipantEntity = ParticipantEntity.EntityList != null ? ParticipantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BC":
                    MainViewModel<BCCEntity> BCCEntity = _BCCDetailRepo.GetSPData(new { @Pbcc_id = searchContext.NodeId1 }, true, message, true);
                    ModelData.BCCEntity = BCCEntity.EntityList != null ? BCCEntity.EntityList.FirstOrDefault() : null;

                    break;
                case "FS":
                    MainViewModel<FSOEntity> FSOEntity = _FSODetailRepo.GetSPData(new { @Pfso_id = searchContext.NodeId1, }, true, message, true);
                    ModelData.FSOEntity = FSOEntity.EntityList != null ? FSOEntity.EntityList.FirstOrDefault() : null;

                    break;
                case "PY":
                    MainViewModel<PayeeEntity> payeeEntity = _SetupContractPayeeDetailRepo.GetSPData(new { @Ppayee_id = searchContext.NodeId1, }, true, message, true);
                    ModelData.PayeeEntity = payeeEntity.EntityList != null ? payeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CC":
                    MainViewModel<CCsEntity> CCsEntity = _CCsDetailRepo.GetSPData(new { @Pcc_id = searchContext.NodeId1 }, true, message, true);
                    ModelData.CCsEntity = CCsEntity.EntityList != null ? CCsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ST":
                    MainViewModel<StmtEntity> SetupContractStatementEntity = _SetupContractStatementDetailRepo.GetSPData(new
                    {
                        @Pcontract_grp_nbr = searchContext.GroupId,
                        @Pcontract_nbr = searchContext.ContractId,
                        @Pstmt_nbr = searchContext.NodeId1,
                    }, true, message, true);
                    ModelData.StmtEntity = SetupContractStatementEntity.EntityList != null ? SetupContractStatementEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RV":
                    MainViewModel<RevisionEntity> ContractRevisionEntity = _SetupContractRevisionRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Prevision_dt = searchContext.NodeId1 }, true, message, true);
                    ModelData.RevisionEntity = ContractRevisionEntity.EntityList != null ? ContractRevisionEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "PG":
                    MainViewModel<GroupProductEntity> groupProductEntity = _GroupProductDetailRepo.GetSPData(new { @Pcongrp_id = searchContext.GroupId, @Pproduct_id = searchContext.NodeId1 }, true, message, true);
                    ModelData.GroupProductEntity = groupProductEntity.EntityList != null ? groupProductEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PR":
                    MainViewModel<GroupProductEntity> groupProductEntityPR = _GroupProductDetailRepo.GetSPData(new { @Pcongrp_id = searchContext.GroupId, @Pproduct_id = searchContext.NodeId1 }, true, message, true);
                    ModelData.GroupProductEntity = groupProductEntityPR.EntityList != null ? groupProductEntityPR.EntityList.FirstOrDefault() : null;
                    break;
                case "PC":
                    MainViewModel<ProductBaseEntity> lstContractProductMapping = _ContractProductAssignRemoveDetailRepo.GetSPData(new { @PGroup_id = searchContext.GroupId, @PCont_id = searchContext.ContractId, @PStmt_id = searchContext.StatementId, @PMode = searchContext.CalledFrom, @TVlvl = searchContext.DisplayTitlesLevel }, true, message, true);
                    ModelData.ContractProductEntity = new ContractProductEntity();
                    ModelData.ContractProductEntity.AssignRemoveDetail = lstContractProductMapping.EntityList;
                    break;
                case "PD":
                    MainViewModel<ContractProductEntity> ContractProductEntityPD =
                        searchContext.CalledFrom == "C" ? _ContractProductDetailRepo.GetSPData(new { @PContractId = searchContext.ContractId, @Pproduct_id = searchContext.NodeId }, true, message, true)
                        : _SetupStmtProductDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pproduct_id = searchContext.NodeId }, true, message, true);
                    ModelData.ContractProductEntity = ContractProductEntityPD.EntityList != null ? ContractProductEntityPD.EntityList.FirstOrDefault() : null;
                    break;
                case "IC":
                    break;
                case "Abstract":
                    MainViewModel<AbstractEntity> SetupContractAbstractEntity = _SetupContractAbstractRepo.GetSPData(new
                    {
                        @pFilepath = DBNull.Value,
                        @pFileName = DBNull.Value,
                        @paction = 'R',
                        @pContractId = searchContext.NodeId1,
                    }, true, message);
                    ModelData.AbstractEntity = SetupContractAbstractEntity.EntityList != null ? SetupContractAbstractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "OverrideRoute":
                    MainViewModel<OverrideRouteEntity> OverrideRouteEntity = _SetupContractOverrideRouteRepo.GetSPData(new { @Pgroup_id = searchContext.NodeId1 }, false, message, true);
                    ModelData.OverrideRouteEntity = OverrideRouteEntity.EntityList != null ? OverrideRouteEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GetParticipantCount":
                    MainViewModel<ParticipantEntity> ParticipantCountFlagEntity = _ParticipantCountFlagRepo.GetSPData(new { @Pcont_id = searchContext.ContractId, @Ppart_id = searchContext.NodeId1 }, true, message);
                    ModelData.ParticipantEntity = ParticipantCountFlagEntity.EntityList != null ? ParticipantCountFlagEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GetContractGroupProductReport":
                    MainViewModel<GroupEntity> ContractGroupEntity1 = _SetupContractGroupDetailRepo.GetSPData(new { @Pcontract_grp_nbr = searchContext.GroupId, }, true, message, true);
                    ModelData.GroupEntity = ContractGroupEntity1.EntityList != null ? ContractGroupEntity1.EntityList.FirstOrDefault() : null;
                    ModelData.GroupId = searchContext.GroupId;
                    CreateContractGroupProductReport(ModelData, ref message);
                    break;

            }
            return ModelData;

        }

        public void CreateContractGroupProductReport(SetupContractEntity ModelData, ref ExceptionMessage message)
        {

            var con_str = System.Configuration.ConfigurationManager.ConnectionStrings["PPCAdminEntities"].ConnectionString;
            var file_path = System.Configuration.ConfigurationManager.AppSettings["PARISDownloads"];
            var report_file_name = file_path + "\\contract_group_product_report_" + ModelData.GroupId.ToString() + ".xlsx";

            string sqlquery = string.Format("select 'exec npc_sp_par_get_contract_group_product_report @group_id={0} ' as sp_name,  'GROUP_PRODUCT_REPORT' as tab_name", ModelData.GroupId.ToString());

            List<string> sqlQueries = new List<string>();

            System.Data.SqlClient.SqlConnection mcon = new System.Data.SqlClient.SqlConnection(con_str);
            string dbserver = mcon.DataSource;
            string dbname = mcon.Database;

            string strSupportPath = System.IO.Path.GetDirectoryName(System.Reflection.Assembly.GetExecutingAssembly().Location) + @"\";

            sqlQueries.Add(sqlquery);

            List<string> lHeaders = new List<string>();

            string mheader = "Contract Group Product Report";
            string mheader1 = "Contract Group: " + ModelData.GroupEntity.ContractGroupDescription;

            lHeaders.Add(mheader);
            lHeaders.Add(mheader1);


            string m_errorpreamble = string.Empty;
            bool blnAnyErrors = false;

            var l1 = new List<Infrastructure.TabQuery>();
            var l2 = new List<Infrastructure.TabQuery>();
            var l3 = new List<Infrastructure.TabQuery>();

            Infrastructure.ExcelUtilities excel_utility = new Infrastructure.ExcelUtilities(con_str);

            string myExcel = excel_utility.createMultiTabExcelFromQuery(report_file_name,
                dbserver,
                dbname,
                "",
                "",
                strSupportPath,
                sqlQueries,
                "true",
                ref l1
                , ref l2
                , ref l3,
                lHeaders,
                ref m_errorpreamble,
                ref blnAnyErrors);


            
            

        }

        public void Add(SetupContractEntity newEntity, ExceptionMessage message)
        {
            switch (newEntity.NodeType)
            {
                case "CG":
                    MainViewModel<GroupEntity> GroupModelData = _SetupContractGroupAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;
                case "CO":
                    MainViewModel<ContractEntity> ContractModelData = _SetupContractAUDRepo.GetSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message, true);
                    break;

                case "PA":
                    _ParticipationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "BC":
                    _BCCAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "FS":
                    _FSOAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "PY":
                    _SetupContractPayeeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "CC":
                    _CCsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "ST":
                    _SetupContractStatementAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "RV":
                    _SetupContractRevisionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "PG":
                    _GroupProductAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
                    break;
                case "PC":
                    List<int> itemsToAssign = new List<int>();
                    List<int> itemsToRemove = new List<int>();
                    itemsToAssign = (from product in newEntity.ContractProductEntity.AssignRemoveDetail where product.Status == "A" select product.ProductId).ToList();
                    itemsToRemove = (from product in newEntity.ContractProductEntity.AssignRemoveDetail where product.Status == "U" select product.ProductId).ToList();
                    int MaxLength = itemsToAssign.Count > itemsToRemove.Count ? itemsToAssign.Count : itemsToRemove.Count;
                    object objparams;
                    for (int i = 0; i < MaxLength; i++)
                    {
                        objparams = new
                        {
                            @contract_id = newEntity.ContractId,
                            @stmt_id = newEntity.NodeParentId1,
                            @mode = newEntity.CalledFrom,
                            @apply_to_all = newEntity.ContractProductEntity.ApplyToAllIndicator ? 1 : 0,
                            @product_id_AS = (itemsToAssign.Count - 1) >= i ? itemsToAssign[i].ToString() : null,
                            @product_id_UA = (itemsToRemove.Count - 1) >= i ? itemsToRemove[i].ToString() : null,
                        };
                        _ContractProductAssignRemoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
                    }
                    break;
                case "IC":
                    break;
                case "Abstract":
                    MainViewModel<AbstractEntity> SetupContractAbstractEntity = _SetupContractAbstractRepo.GetSPData(new
                    {
                        @pFilepath = newEntity.AbstractEntity.FilePath,
                        @pFileName = newEntity.AbstractEntity.FileName,
                        @paction = 'A',
                        @pContractId = newEntity.ContractId,
                    }, true, message);
                    break;
                default:
                    break;
            }
        }

        public SetupContractEntity Update(SetupContractEntity updateEntity, ExceptionMessage message)
        {
            SetupContractEntity ModelData = new SetupContractEntity();
            switch (updateEntity.NodeType)
            {
                case "CG":
                    MainViewModel<GroupEntity> ContractGroupEntity = _SetupContractGroupAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.GroupEntity = ContractGroupEntity.EntityList != null ? ContractGroupEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "CO":
                    MainViewModel<ContractEntity> ContractEntity = _SetupContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ContractEntity = ContractEntity.EntityList != null ? ContractEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "PA":
                    MainViewModel<ParticipantEntity> ParticipantEntity = _ParticipationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ParticipantEntity = ParticipantEntity.EntityList != null ? ParticipantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BC":
                    MainViewModel<BCCEntity> BCCEntity = _BCCAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.BCCEntity = BCCEntity.EntityList != null ? BCCEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FS":
                    MainViewModel<FSOEntity> SetupContractFSOEntity = _FSOAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.FSOEntity = SetupContractFSOEntity.EntityList != null ? SetupContractFSOEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PY":
                    MainViewModel<PayeeEntity> payeeEntity = _SetupContractPayeeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.PayeeEntity = payeeEntity.EntityList != null ? payeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CC":
                    MainViewModel<CCsEntity> CCsEntity = _CCsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.CCsEntity = CCsEntity.EntityList != null ? CCsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ST":
                    MainViewModel<StmtEntity> SetupContractStatementEntity = _SetupContractStatementAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.StmtEntity = SetupContractStatementEntity.EntityList != null ? SetupContractStatementEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RV":
                    MainViewModel<RevisionEntity> revisionEntity = _SetupContractRevisionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.RevisionEntity = revisionEntity.EntityList != null ? revisionEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "PR":
                    MainViewModel<GroupProductEntity> groupProductEntity = _GroupProductAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.GroupProductEntity = groupProductEntity.EntityList != null ? groupProductEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PD":
                    MainViewModel<ContractProductEntity> contractProductEntity =
                       updateEntity.CalledFrom == "C" ? _ContractProductUpdateDeleteRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message) :
                       _SetupStmtProductUpdateDeleteRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.ContractProductEntity = contractProductEntity.EntityList != null ? contractProductEntity.EntityList.FirstOrDefault() : null;
                    if (message.Status == false)
                    {
                        message.UserMessages.Add("");
                        message.LastUserMessage = (" Statements failed to Cancel");
                    }
                    break;
                case "IC":
                    break;
                case "OverrideRoute":
                    if (updateEntity.OverrideRouteEntity.ActionType == "ACR")
                    {
                        MainViewModel<OverrideRouteEntity> OverrideRouteEntity = _SetupContractOverrideRouteACRRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
                        ModelData.OverrideRouteEntity = OverrideRouteEntity.EntityList != null ? OverrideRouteEntity.EntityList.FirstOrDefault() : null;
                    }
                    else
                    {
                        if (updateEntity.OverrideRouteEntity.ActionType == "FCA")
                            updateEntity.OverrideRouteEntity.ChangeOTSIndicator = 0;
                        else
                        {
                            updateEntity.OverrideRouteEntity.ChangeOTSIndicator = 1;
                            if (updateEntity.OverrideRouteEntity.ActionType == "FCA_OTS")
                                updateEntity.OverrideRouteEntity.OTSIndicator = 1;
                            else
                                updateEntity.OverrideRouteEntity.OTSIndicator = 0;
                        }
                        MainViewModel<OverrideRouteEntity> OverrideRouteEntity = _SetupContractOverrideRouteFCARepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), message);
                        ModelData.OverrideRouteEntity = OverrideRouteEntity.EntityList != null ? OverrideRouteEntity.EntityList.FirstOrDefault() : null;
                    }
                    break;
                default:
                    break;
            }
            return ModelData;

        }

        public SetupContractEntity Delete(SetupContractEntity updateEntity, ExceptionMessage message)
        {
            SetupContractEntity ModelData = new SetupContractEntity();
            switch (updateEntity.NodeType)
            {
                case "CG":
                    MainViewModel<GroupEntity> ContractGroupEntity = _SetupContractGroupAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.GroupEntity = ContractGroupEntity.EntityList != null ? ContractGroupEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "CO":
                    MainViewModel<ContractEntity> ContractEntity = _SetupContractAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ContractEntity = ContractEntity.EntityList != null ? ContractEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "PA":
                    MainViewModel<ParticipantEntity> ParticipantEntity = _ParticipationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ParticipantEntity = ParticipantEntity.EntityList != null ? ParticipantEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "BC":
                    MainViewModel<BCCEntity> BCCEntity = _BCCAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.BCCEntity = BCCEntity.EntityList != null ? BCCEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FS":
                    MainViewModel<FSOEntity> SetupContractFSOEntity = _FSOAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.FSOEntity = SetupContractFSOEntity.EntityList != null ? SetupContractFSOEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PY":
                    MainViewModel<PayeeEntity> payeeEntity = _SetupContractPayeeAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.PayeeEntity = payeeEntity.EntityList != null ? payeeEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CC":
                    MainViewModel<CCsEntity> CCsEntity = _CCsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.CCsEntity = CCsEntity.EntityList != null ? CCsEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "ST":
                    MainViewModel<StmtEntity> SetupContractStatementEntity = _SetupContractStatementAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.StmtEntity = SetupContractStatementEntity.EntityList != null ? SetupContractStatementEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "RV":
                    MainViewModel<RevisionEntity> revisionEntity = _SetupContractRevisionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.RevisionEntity = revisionEntity.EntityList != null ? revisionEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PG":
                    MainViewModel<GroupProductEntity> groupProductEntity = _GroupProductAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.GroupProductEntity = groupProductEntity.EntityList != null ? groupProductEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "PR":
                    MainViewModel<GroupProductEntity> groupProductEntityPR = _GroupProductAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.GroupProductEntity = groupProductEntityPR.EntityList != null ? groupProductEntityPR.EntityList.FirstOrDefault() : null;
                    break;
                case "PD":
                    MainViewModel<ContractProductEntity> contractProductEntity = updateEntity.CalledFrom == "C" ? _ContractProductUpdateDeleteRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message) : _SetupStmtProductUpdateDeleteRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
                    ModelData.ContractProductEntity = contractProductEntity.EntityList != null ? contractProductEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "IC":
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(SetupContractEntity newEntity, char v)
        {
            object objparams = new object();

            switch (newEntity.NodeType)
            {
                case "CG":
                    objparams = new
                    {
                        @Pcontract_grp_nbr = v == 'a' ? (object)DBNull.Value : newEntity.GroupId,
                        @Pcontract_grp_desc = newEntity.GroupEntity.ContractGroupDescription,
                        @Ppart_dept_cd = newEntity.GroupEntity.ParticipationDepartmentCode,
                        @Pgroup_status_cd = newEntity.GroupEntity.GroupStatusCode,
                        @Pabstract_url = newEntity.GroupEntity.AbstractUrl,
                        @Pasr_ind = newEntity.GroupEntity.ASRIndicator,
                        @PAction = v
                    };
                    break;
                case "CO":
                    objparams = new
                    {
                        @Pcont_grp_nbr = newEntity.GroupId,
                        @Pcont_nbr = newEntity.ContractId,
                        @Pterr_temp_id = newEntity.ContractEntity.TerritoryTemplateId,
                        @Ppart_deal_cd = newEntity.ContractEntity.ParticipationDealTypeCode,
                        @Ppart_contract_type_cd = newEntity.ContractEntity.ParticipationContractTypeCode,
                        @Pfinancial_status_cd = newEntity.ContractEntity.FinancialStatusCode,
                        @Papproval_cd = DBNull.Value,
                        @Pexhibit_ind = newEntity.ContractEntity.ExhibitIndicator ? 1 : 0,
                        @Ppriority_ind = newEntity.ContractEntity.PriorityIndicator ? 1 : 0,
                        @Paudit_ind = newEntity.ContractEntity.AuditIndicator ? 1 : 0,
                        @Plitigation_ind = newEntity.ContractEntity.LitigationIndicator ? 1 : 0,
                        @Peff_dt = newEntity.ContractEntity.EffectiveDate,
                        @Pexp_dt = newEntity.ContractEntity.ExpireDate,
                        @PDay_id = newEntity.ContractEntity.DayId,
                        @Pdays_before_penalty = newEntity.ContractEntity.DaysBeforePenalty,
                        @Pmail_after_days = DBNull.Value,
                        @Pnext_processing_dt = DBNull.Value,
                        @Pcal_source_cd = DBNull.Value,
                        @Pstmt_freq_cd = newEntity.ContractEntity.StmtFrequencyCode,
                        @Ppart_dept_cd = newEntity.ContractEntity.ReponsibleParticipationDeptarmentCode,
                        @Pskill_level_cd = newEntity.ContractEntity.SkillLevelCode,
                        @Pexecuted_ind = newEntity.ContractEntity.ExecutedIndicator ? 1 : 0,
                        @crcy = DBNull.Value,
                        @comp_stkrole_id = newEntity.ContractEntity.CompanystakeholderRoleId,
                        @div_cd = newEntity.ContractEntity.DivisionCode,
                        @behalf_cd = newEntity.ContractEntity.BehalfCode,
                        @Pdeemed_part_ind = newEntity.ContractEntity.DeemedParticipationIndicator ? 1 : 0,
                        @Pdeemed_role_cd = newEntity.ContractEntity.DeemedRoleCode,
                        @Pdeemed_prebreak_pct = newEntity.ContractEntity.DeemedPreBreakPct,
                        @Pdeemed_postbreak_pct = newEntity.ContractEntity.DeemedPostBreakPct,
                        @Pdeemed_initial_comp = newEntity.ContractEntity.DeemedInitialComp,
                        @Pexhibit_type_cd = newEntity.ContractEntity.ExhibitTypeCode,
                        @Pphotoplay = newEntity.ContractEntity.Photoplay,
                        @Pnbr_of_breakevens = newEntity.ContractEntity.NumberOfBeakevens,
                        @Pcontract_status_cd = newEntity.ContractEntity.ContractStatusCode,
                        @Plike_contract_id = newEntity.ContractEntity.LikeContractId,
                        @abstract_url = newEntity.ContractEntity.AbstractUrl,
                        @Ppart_group_type_cd = newEntity.ContractEntity.ParticipationGroupTypeCode,
                        @PAction = v,
                        @PContract_name = newEntity.ContractEntity.ContractName,
                        @Psap_gl_cd = newEntity.ContractEntity.SapGlCode.ToString(),
                        @Pmpm_number = newEntity.ContractEntity.MpmNumber,
                        @Pmpm_Option = newEntity.ContractEntity.MpmNumberOption,
                        @Pvalidated_brief = newEntity.ContractEntity.ValidatedBrief.ToString()
                    };
                    break;

                case "PA":
                    objparams = new
                    {
                        @Pparticipant_id = newEntity.NodeId1,
                        @Pcont_nbr = newEntity.ContractId,
                        @Ppart_stk_role_id = newEntity.ParticipantEntity.ParticipantStakeRoleId,
                        @Ppart_job_categ_cd = newEntity.ParticipantEntity.PartJobCategoryCode,
                        @Pbuyout_dt = newEntity.ParticipantEntity.BuyoutDate,
                        @PAction = v
                    };
                    break;

                case "BC":
                    objparams = new
                    {
                        @Pbcc_id = newEntity.NodeId1,
                        @Pparticipant_id = newEntity.NodeParentId1,
                        @Pbcc_stk_role_id = newEntity.BCCEntity.StakeholderRoleId,
                        @Paddr_id = newEntity.BCCEntity.StakeholderAddressId,
                        @Peff_dt = newEntity.BCCEntity.EffectiveDate,
                        @Pexp_dt = newEntity.BCCEntity.ExpirationDate,
                        @PAction = v
                    };

                    break;
                case "FS":
                    objparams = new
                    {
                        @Pfso_id = v == 'a' ? null : newEntity.NodeId1,
                        @Pfso_id_parent = newEntity.NodeId1,
                        @Pparticipant_id = newEntity.NodeParentId1,
                        @Pfso_stk_role_id = newEntity.FSOEntity.StakeholderRoleId,
                        @Pfso_job_categ_cd = newEntity.FSOEntity.JobCategoryCode,
                        @Peff_dt = newEntity.FSOEntity.EffectiveDate,
                        @Pexp_dt = newEntity.FSOEntity.ExpirationDate,
                        @Pstmt_display_ind = newEntity.FSOEntity.StatementDisplayIndicator,
                        @PAction = v
                    };

                    break;
                case "PY":
                    #region Payee
                    objparams = new
                    {
                        @Ppayee_id = newEntity.NodeId1,
                        @Pparticipant_id = newEntity.NodeParentId1,
                        @Ppayee_id_parent = newEntity.PayeeEntity.PayeeIdParent,
                        @Ppayee_stk_role_id = newEntity.PayeeEntity.PayeeStakeholderRoleId,
                        @Peff_dt = newEntity.PayeeEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.PayeeEntity.ExpirationDateFormatted,
                        @Ppymt_delivery_cd = newEntity.PayeeEntity.PaymentDeliveryCode,
                        @Ppymt_method_cd = DBNull.Value,
                        @Pcrcy_cd = newEntity.PayeeEntity.CurruncyCode,
                        @Pwire_aba_nbr = newEntity.PayeeEntity.WireABANumber,
                        @Pwire_acct_nbr = newEntity.PayeeEntity.WireAccountNumber,
                        @Pstmt_mail_stk_role_id = newEntity.PayeeEntity.StatementMailStakeholderRoleId,
                        @Pstmt_contact_stk_role_id = newEntity.PayeeEntity.StatementContactStakeholderRoleId,
                        @Ppymt_mail_stk_role_id = newEntity.PayeeEntity.PaymentMailStakeholdeRoleId,
                        @Ppymt_contact_stk_role_id = newEntity.PayeeEntity.PaymentContactStakeholderRoleId,
                        @Pstmt_mail_addr_id = newEntity.PayeeEntity.StatementMailAddressId,
                        @Pstmt_contact_addr_id = newEntity.PayeeEntity.StatementContactAddressId,
                        @Ppymt_mail_addr_id = newEntity.PayeeEntity.PaymentMailAddressId,
                        @Ppymt_contact_addr_id = newEntity.PayeeEntity.PaymentContactAddressId,
                        @Ppymt_hold_ind = newEntity.PayeeEntity.PaymentHoldIndicator ? 1 : 0,
                        @Ppymt_hold_comment = newEntity.PayeeEntity.PaymentHoldcomment,
                        @Ppayee_item_cd = newEntity.PayeeEntity.PayeeItemCode,
                        @Ppayee_stk_role_id_old = newEntity.PayeeEntity.PayeeStakeholderRoleIdold,
                        @Ppayee_pct = newEntity.PayeeEntity.Payeepct,
                        @Pcontract_id = newEntity.ContractId,
                        @Ppymt_duedate_method_cd = newEntity.PayeeEntity.PaymentDueDateMethodCode,
                        @Psingle_check_ind_default = newEntity.PayeeEntity.SingleCheckIndicatorDefault ? 1 : 0,
                        @Pstmt_delivery_method_cd = newEntity.PayeeEntity.StatementDeliveryMethodCode,
                        @Ppymt_delivery_method_cd = newEntity.PayeeEntity.PaymentDeliveryMethodCode,
                        @Pstmt_contact_email_id = newEntity.PayeeEntity.StatementContactEmailId,
                        @Ppymt_contact_email_id = newEntity.PayeeEntity.PaymentContactEmailId,
                        @Pcl_template_cd = newEntity.PayeeEntity.CLTemplateCode,
                        @Pcl_ebsc_sig_cd = newEntity.PayeeEntity.CLEBSCSigCode,
                        @Pcl_on_behalf_cd = newEntity.PayeeEntity.CLOnBehalfCode,
                        @Pemplid = newEntity.PayeeEntity.EmployeeId,
                        @Pemplcl = newEntity.PayeeEntity.EmployeeClass,
                        @Pemplrcd = newEntity.PayeeEntity.EmployeerCode,
                        @Pcompany = newEntity.PayeeEntity.Company,
                        @Ptaxform = newEntity.PayeeEntity.TaxFormCode,
                        @Ppay_tax_cd = newEntity.PayeeEntity.PayTaxCode,
                        @PAction = v
                    };
                    #endregion
                    break;
                case "CC":
                    objparams = new
                    {
                        @Pcc_id = newEntity.NodeId1,
                        @Pcc_stk_role_id = newEntity.CCsEntity.CCStakeholderId,
                        @Ppayee_id = newEntity.CCsEntity.PayeeId,
                        @Paddr_id = newEntity.CCsEntity.AddrId,
                        @Peff_dt = newEntity.CCsEntity.EffectiveDate,
                        @Pexp_dt = newEntity.CCsEntity.ExpirationDate,
                        @Pcc_contact_stk_role_id = newEntity.CCsEntity.CCcontactstkroleId,
                        @Pcc_contact_mail_addr_id = newEntity.CCsEntity.CCContactMailAddrId,
                        @PAction = v
                    };
                    break;
                case "ST":
                    objparams = new
                    {
                        @pcont_grp_nbr = newEntity.StmtEntity.ContractGroupNumber,
                        @pcont_nbr = newEntity.StmtEntity.ContractNumber,
                        @pstmt_nbr = newEntity.StmtEntity.StatementNumber,
                        @pstmt_seq_nbr = newEntity.StmtEntity.StatementSequenceNumber,
                        @pstmt_desc = newEntity.StmtEntity.StatementDescription,
                        @pexhibit_contract_group = newEntity.StmtEntity.ExhibitContractGroup,
                        @pexhibit_contract_nbr = newEntity.StmtEntity.ExhibitContractNumber,
                        @pexhibit_stmt_nbr = newEntity.StmtEntity.ExhibitStatementNumber,
                        @pstmt_type_cd = newEntity.StmtEntity.StatementTypeCode,
                        @pfont_cd = newEntity.StmtEntity.FontCode,
                        @pfont_style_cd = newEntity.StmtEntity.FontStyleCode,
                        @pfont_color_cd = newEntity.StmtEntity.FontColorCode,
                        @pfont_size_cd = newEntity.StmtEntity.FontSizeCode,
                        @phorizontal_alignment_cd = newEntity.StmtEntity.HorizontalAlignmentCode,
                        @pvertical_alignment_cd = newEntity.StmtEntity.VerticalAlignmentCode,
                        @porientation_ind = newEntity.StmtEntity.OrientationIndicator,
                        @poblig_nbr = newEntity.StmtEntity.ObligationNumber,
                        @pselection_ind = newEntity.StmtEntity.SelectionIndicator,
                        @pfee_template_id = newEntity.StmtEntity.FeeTemplateId,
                        @pstmt_category_cd = newEntity.StmtEntity.StatementCategoryCode,
                        @pproperty_title_override = newEntity.StmtEntity.PropertyTitleOverride,
                        @pexists_ind = newEntity.StmtEntity.ExistsIndicator,
                        @pstmt_activity_cd = newEntity.StmtEntity.StatementActivityCode,
                        @pnet_gross_ind = newEntity.StmtEntity.NetGrossIndicator,
                        @ptrigg_stmt_id = newEntity.StmtEntity.TriggerStatementId,
                        @plike_stmt_id = newEntity.StmtEntity.LikeStatementId,
                        @pexist_stmt_id = newEntity.StmtEntity.ExistStatementId,
                        @pproduct_ind = newEntity.StmtEntity.ProductIndicator,
                        @padj_ind = newEntity.StmtEntity.AdjustmentIndicator,
                        @pconv_ind = newEntity.StmtEntity.ConversionIndicator,
                        @pinc_ind = newEntity.StmtEntity.IncrementIndicator,
                        @pfee_ind = newEntity.StmtEntity.FeeIndicator,
                        @pold_oblig_nbr = newEntity.StmtEntity.OldObligationNumber,
                        @pbreak_even_ind = newEntity.StmtEntity.BreakEvenIndicator,
                        @pprorate_expenses_ind = newEntity.StmtEntity.ProrateExpensesIndicator,
                        @ppaper_size_ind = newEntity.StmtEntity.PaperSizeIndicator,
                        @pmulti_product_ind = newEntity.StmtEntity.MultiProductIndicator,
                        @pproducts_per_page = newEntity.StmtEntity.ProductsPerPage,
                        @pmulti_product_sort_ind = newEntity.StmtEntity.MultiProductSortIndicator,
                        @roll_3rdparty_ind = newEntity.StmtEntity.Roll3rdPartyIndicator,
                        @contract_type_override = newEntity.StmtEntity.ContractTypeOverride,
                        @stmt_nbr_ind = newEntity.StmtEntity.StatementNumberIndicator,
                        @ovr_episode_cnt = newEntity.StmtEntity.OverEpisodeCount,
                        @pcopy_contract_ind = newEntity.StmtEntity.CopyContractIndicator,
                        @paction = v,
                        @precon_rpt_ind = newEntity.StmtEntity.ReconReportIndicator,
                        @ptotal_colm_visible_ind = newEntity.StmtEntity.TotalColumnVisibleIndicator,
                        @pdrilldown_rpt_ind = newEntity.StmtEntity.DrilldownReportIndicator,
                        @precon_rpt_multi_product_ind = newEntity.StmtEntity.ReconReportMultiProductIndicator,
                        @Pitd = newEntity.StmtEntity.Itd,
                        @Pcurrent_period = newEntity.StmtEntity.CurrentPeriod,
                        @Pcollapse = newEntity.StmtEntity.Collapse,
                        @PStmt_Package_cd = newEntity.StmtEntity.StatementPackageCode,
                        @pnew_stmt_id = newEntity.StmtEntity.NewStatementId,
                    };
                    break;
                case "RV":
                    #region Revision
                    objparams = new
                    {
                        @Pcontract_id = newEntity.ContractId,
                        @Prevision_dt = newEntity.RevisionEntity.RevisionDate,
                        @Prevision_source = newEntity.RevisionEntity.RevisionSource,
                        @Prevision_desc = newEntity.RevisionEntity.RevisionDesc,
                        @PAction = v
                    };
                    #endregion
                    break;
                case "PG":
                    objparams = new
                    {
                        @Pgroup_id = newEntity.GroupId,
                        @Pproduct_id = newEntity.GroupProductEntity.ProductId,
                        @Palloc_pct = newEntity.GroupProductEntity.AllocatedPercent,
                        @Peff_dt = newEntity.GroupProductEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.GroupProductEntity.ExpirationDateFormatted,
                        @Pmulti_product_heading = newEntity.GroupProductEntity.MultipleProductHeading,
                        @Papply_to_all_ind = newEntity.GroupProductEntity.ApplyToAllIndicator ? 1 : 0,
                        @preport_as_product_id = newEntity.GroupProductEntity.ReportAsProductId,
                        @PAction = v
                    };
                    break;

                case "PR":
                    objparams = new
                    {
                        @Pgroup_id = newEntity.GroupId,
                        @Pproduct_id = newEntity.GroupProductEntity.ProductId,
                        @Palloc_pct = newEntity.GroupProductEntity.AllocatedPercent,
                        @Peff_dt = newEntity.GroupProductEntity.EffectiveDateFormatted,
                        @Pexp_dt = newEntity.GroupProductEntity.ExpirationDateFormatted,
                        @Pmulti_product_heading = newEntity.GroupProductEntity.MultipleProductHeading,
                        @Papply_to_all_ind = newEntity.GroupProductEntity.ApplyToAllIndicator ? 1 : 0,
                        @preport_as_product_id = newEntity.GroupProductEntity.ReportAsProductId,
                        @PAction = v
                    };
                    break;
                case "PD":
                    if (newEntity.CalledFrom == "C")
                        objparams = new
                        {
                            @Pcontract_id = newEntity.ContractId,
                            @Pproduct_id = newEntity.ContractProductEntity.ProductId,
                            @Peff_dt = newEntity.ContractProductEntity.EffectiveDateFormatted,
                            @Pexp_dt = newEntity.ContractProductEntity.ExpirationDateFormatted,
                            @Palloc_pct = newEntity.ContractProductEntity.AllocatedPercent,
                            @PAction = v
                        };
                    else
                        objparams = new
                        {
                            @Pstmt_id = newEntity.StatementId,
                            @Pproduct_id = newEntity.ContractProductEntity.ProductId,
                            @Peff_dt = newEntity.ContractProductEntity.EffectiveDateFormatted,
                            @Pexp_dt = newEntity.ContractProductEntity.ExpirationDateFormatted,
                            @Palloc_pct = newEntity.ContractProductEntity.AllocatedPercent,
                            @PAction = v
                        };
                    break;
                case "IC":
                    break;
                case "OverrideRoute":
                    if (newEntity.OverrideRouteEntity.ActionType == "ACR")
                        objparams = new
                        {
                            @Pgroup_id = newEntity.OverrideRouteEntity.GroupId,
                            @Pperiod_end = newEntity.OverrideRouteEntity.PeriodEnd,
                        };
                    else
                        objparams = new
                        {
                            @Pgroup_id = newEntity.OverrideRouteEntity.GroupId,
                            @Pchange_OTS_ind = newEntity.OverrideRouteEntity.ChangeOTSIndicator,
                            @Pots_ind = newEntity.OverrideRouteEntity.OTSIndicator,
                            @Pperiod_end = newEntity.OverrideRouteEntity.PeriodEnd,
                        };
                    break;
                default:
                    break;
            }
            return objparams;
        }
    }

    public class BLSetupContractCopyContract : IBLSetupContractCopyContract
    {
        private readonly ISetupContractCopyContractAUDRepository _SetupContractCopyContractAUDRepo;
        private readonly ISetupContractCopyContractValidateRepository _SetupContractCopyContractValidateRepo;
        private readonly ISetupContractCopyToDiffrentContractValidateRepository _SetupContractCopyToDiffrentContractValidateRepo;

        public BLSetupContractCopyContract
            (
            ISetupContractCopyContractAUDRepository SetupContractCopyContractAUDRepo,
            ISetupContractCopyContractValidateRepository SetupContractCopyContractValidateRepo,
            ISetupContractCopyToDiffrentContractValidateRepository SetupContractCopyToDiffrentContractValidateRepo
            )
        {
            _SetupContractCopyContractAUDRepo = SetupContractCopyContractAUDRepo;
            _SetupContractCopyContractValidateRepo = SetupContractCopyContractValidateRepo;
            _SetupContractCopyToDiffrentContractValidateRepo = SetupContractCopyToDiffrentContractValidateRepo;
        }

        public void Copy(SetupContractCopyContractEntity entity, ExceptionMessage message)
        {
            if (entity.CopyStmtAdjustments || entity.CopyStmtConversion)
            {
                var objValOut = _SetupContractCopyToDiffrentContractValidateRepo.GetSPData(new
                {
                    @Source_group = entity.ContractGroupId,
                    @Dest_group = entity.DestinationContractGroupId,
                    @contract_id = entity.ContractId,
                }, message);
                if (objValOut.EntityList[0].Count != 0)
                {
                    message.Fail();
                    message.LastUserMessage = "Adjustments and Conversion amounts cannot be copied as the Source Contract and Destination Contract Group have diferent Product Numbers";
                }
            }
            else
            {
                BLSharedServices blSharedServices = new BLSharedServices();
                DateValidationEntity objDateValidationResult = blSharedServices.GetDateValidationResult(new BusinessModelEntities.Common.DateValidationEntity { IsValidDate = entity.FirstStmtDateFormatted.ConvertStringToYYYYMMDD() }, message);
                if (objDateValidationResult == null || objDateValidationResult.IsValidDate.GetValueOrDefault() != 1)
                {
                    message.Fail();
                    message.LastUserMessage = "Please enter a valid 1st Stmt Date";
                }
            }
            if (message.Status)
            {
                ValidateCopyContract(entity, message);
                if (message.Status)
                {
                    _SetupContractCopyContractAUDRepo.SaveUpdateDeleteSPData(
                        new
                        {
                            @psource_group_id = entity.ContractGroupId,
                            @psource_contract_id = entity.ContractId,
                            @pdest_group_id = entity.DestinationContractGroupId,
                            @Peff_dt = entity.EffectiveDateFormatted,
                            @Pterr_template_id = entity.TerrTemplateId,
                            @Pfirst_Stmt_Dt = entity.FirstStmtDateFormatted,
                            @PInit_freq_cd = entity.InitFrequency,
                            @Pfinancial_status_cd = entity.FinancialStatus,
                            @participant_Stk_role_id = entity.ParticipantStakholderId,
                            @participant_role_cd = entity.RoleID,
                            @pcopy_contract_products_ind = entity.CopyStmtProducts ? 1 : 0,
                            @pcopy_contract_participants_ind = entity.CopyConParticipants ? 1 : 0,
                            @pcopy_stmt_products_ind = entity.CopyStmtProducts ? 1 : 0,
                            @pcopy_stmt_adjustments_ind = entity.CopyStmtAdjustments ? 1 : 0,
                            @pcopy_stmt_conversion_ind = entity.CopyStmtConversion ? 1 : 0,
                            @pcopy_stmt_inclexcl_ind = entity.CopyStmtStatementIncExcl ? 1 : 0,
                            @pcopy_stmt_fee_overrides_ind = entity.CopyStmtFeeOverrides ? 1 : 0,
                            @papplication_id = entity.ApplicationId
                        }, message);
                }
            }
        }

        public void ValidateCopyContract(SetupContractCopyContractEntity entity, ExceptionMessage message)
        {
            _SetupContractCopyContractValidateRepo.SaveUpdateDeleteSPData(new
            {
                @pdest_group_id = entity.DestinationContractGroupId,
                @psource_contract_id = entity.ContractGroupId,
                @pcopy_contract_products_ind = entity.CopyConProducts,
                @pcopy_stmt_products_ind = entity.CopyStmtProducts
            }, message);
        }
    }

    public class BLSetupContractSnapshot : IBLSetupContractSnapshot
    {
        private readonly ISetupContractSnapshotRepository _SetupContractSnapshotRepo;

        public BLSetupContractSnapshot(ISetupContractSnapshotRepository SetupContractSnapshotRepo)
        {
            _SetupContractSnapshotRepo = SetupContractSnapshotRepo;
        }

        public List<SetupContractSnapshotEntity> GetRecordList(SetupContractSnapshotEntity searchContext, ExceptionMessage message)
        {
            return _SetupContractSnapshotRepo.GetSPData(new { }, true, message).EntityList;
        }
    }

    public class BLSetupContractAbstract : IBLSetupContractAbstract
    {
        private readonly ISetupContractAbstractRepository _SetupContractAbstractRepo;

        public BLSetupContractAbstract(ISetupContractAbstractRepository SetupContractAbstractRepo)
        {
            _SetupContractAbstractRepo = SetupContractAbstractRepo;
        }

        public void Add(AbstractEntity updateEntity, ExceptionMessage message)
        {
            _SetupContractAbstractRepo.SaveUpdateDeleteSPData(new
            {
                @pFilepath = BusinessUtilities.UploadAbstractPath,
                @pFileName = updateEntity.FileName,
                @paction = BusinessUtilities.Add,
                @pContractId = updateEntity.ContractId,
            }, true, message);
        }

        public AbstractEntity Update(AbstractEntity updateEntity, ExceptionMessage message)
        {
            return _SetupContractAbstractRepo.SaveUpdateDeleteSPData(new
            {
                @pFilepath = BusinessUtilities.UploadAbstractPath,
                @pFileName = updateEntity.FileName,
                @paction = BusinessUtilities.Add,
                @pContractId = updateEntity.ContractId,
            }, true, message).Entity;
        }
    }
}