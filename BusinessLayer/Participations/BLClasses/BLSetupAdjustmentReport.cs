using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLSetupAdjustmentReport : IBLSetupAdjustmentReport
    {
        private readonly ISetupAdjustmentUpdateReportRepository _SetupAdjustmentUpdateReportRepo;
        private readonly ISetupAdjustmentStmtViewHierarchyRepository _SetupAdjustmentStmtViewHierarchyRepo;
        private readonly ISetupAdjustmentViewHvarRepository _SetupAdjustmentViewHvarRepo;
        private readonly ISetupAdjustmentStmtViewHvarRepository _SetupAdjustmentStmtViewHvarRepo;
        private readonly ISetupAdjustmentReportRepository _SetupAdjustmentReportRepos;
        private readonly IRecreateExcelDocumentRepository _RecreateExcelDocumentRepo;
        private readonly IRecreateExcelStmtRepository _RecreateExcelStmtRepo;

        string curr_stmt_item_cd = "";
        string prev_stmt_item_cd = "";
        string curr_detail_item_cd = "";
        string prev_detail_item_cd = "";
        string curr_current_prior = "";
        string prev_current_prior = "";
        int stmt_item_cd_count = 0;
        int detail_item_cd_count = 0;
        int current_prior_count = 0;
        decimal? current_prior_total;
        decimal? detail_item_total;
        decimal? stmt_item_total;
        string curr_stmt = "";
        string prev_stmt = "";
        string exclude_from_add = "";
        string stmt = "";
        string print_current_prior_total = "";
        string print_detail_total = "";
        string print_stmt_total = "";
        string blank_line_printed = "";
        decimal? report_total;
        decimal? amt;
        int unreferenced_items_begin_ind = 0;
        bool reportTotalPrint = true;

        public BLSetupAdjustmentReport(ISetupAdjustmentUpdateReportRepository SetupAdjustmentUpdateReportRepo, ISetupAdjustmentStmtViewHierarchyRepository SetupAdjustmentStmtViewHierarchyRepo,
            ISetupAdjustmentViewHvarRepository SetupAdjustmentViewHvarRepo, ISetupAdjustmentStmtViewHvarRepository SetupAdjustmentStmtViewHvarRepos, ISetupAdjustmentReportRepository SetupAdjustmentReportRepo, IRecreateExcelDocumentRepository RecreateExcelDocumentRepo,
            IRecreateExcelStmtRepository RecreateExcelStmtRepo
            )
        {
            _SetupAdjustmentUpdateReportRepo = SetupAdjustmentUpdateReportRepo;
            _SetupAdjustmentStmtViewHierarchyRepo = SetupAdjustmentStmtViewHierarchyRepo;
            _SetupAdjustmentViewHvarRepo = SetupAdjustmentViewHvarRepo;
            _SetupAdjustmentStmtViewHvarRepo = SetupAdjustmentStmtViewHvarRepos;
            _SetupAdjustmentReportRepos = SetupAdjustmentReportRepo;
            _RecreateExcelDocumentRepo = RecreateExcelDocumentRepo;
            _RecreateExcelStmtRepo = RecreateExcelStmtRepo;
        }

        public List<SetupAdjustmentReportTreeModel> GetStmtViewHierarchy(SetupAdjustmentReportTreeModel searchContext, ExceptionMessage message)
        {
            return _SetupAdjustmentStmtViewHierarchyRepo.GetSPData(new
            {
                @Pgroup_id = searchContext.GroupId,
                @Pday_id = searchContext.DayId,
                @Pprint_ind = searchContext.PrintIndicator,
                @Prun_dt = searchContext.RunDate,
                @Pperiods = searchContext.Period
            }, true, message, true).EntityList.Where(o =>
                (o.NodeDescription != "Foreign Home Video AR" &&
                o.NodeDescription != "Adjustment Report (HV) - Staging" &&
                o.NodeDescription != "Adjustment Report (HV) - Statement" &&
                o.NodeDescription != "Adjustment Report (HV) - Statements")).ToList();
        }

        public List<SetupAdjustmentViewHvarEntity> GetViewHvar(SetupAdjustmentViewHvarEntity searchContext, ExceptionMessage message)
        {
            return _SetupAdjustmentViewHvarRepo.GetSPData(new
            {
                @GroupID = searchContext.GroupId,
                @Pday_id = searchContext.DayId,
            }, true, message).EntityList;
        }

        public List<SetupAdjustmentReportEntity> GetStmtViewHvar(SetupAdjustmentReportEntity searchContext, ExceptionMessage message)
        {
            object objParam = new
            {
                @Pstmt_id = searchContext.StmtId,
                @Pitem_cd = searchContext.ItemCode,
                @Pday_id = searchContext.DayId,
                @Prun_dt = searchContext.RunDate,
                @padj_type = searchContext.AdjustmentType,
            };
            MainViewModel<SetupAdjustmentReportEntity> ModelData = _SetupAdjustmentStmtViewHvarRepo.GetSPData(objParam, true, message, true);
            return ModelData.EntityList.Count > 0 ? setEntityListForReport(ModelData.EntityList) : ModelData.EntityList;
        }

        public List<SetupAdjustmentReportEntity> GetAdjustmentReport(SetupAdjustmentReportEntity searchContext, ExceptionMessage message)
        {
            object objParam = new
            {
                @Pstmt_id = searchContext.StmtId,
                @Pitem_cd = searchContext.ItemCode,
                @Pday_id = searchContext.DayId,
                @Prun_dt = searchContext.RunDate,
                @padj_type = searchContext.AdjustmentType,
            };
            MainViewModel<SetupAdjustmentReportEntity> ModelData = _SetupAdjustmentReportRepos.GetSPData(objParam, true, message, true);
            if (ModelData.EntityList.Count > 0)
            {
                message.OutParam = ModelData.EntityList.Count;
                return setEntityListForReport(ModelData.EntityList);
            }
            else
                return ModelData.EntityList;
        }

        public SetupAdjustmentStmtEntity UpdateStmtAdjutmentReport(SetupAdjustmentStmtEntity updateEntity, ExceptionMessage message)
        {
            return _SetupAdjustmentUpdateReportRepo.SaveUpdateDeleteSPData(new
            {
                @Pgroup_id = updateEntity.GroupId,
                @Pcontract_id = updateEntity.ContractId,
                @Pstmt_id = updateEntity.StmtId,
                @Pperiod_end = updateEntity.PeriodEndDate,
                @Pcurrent_adj_only = updateEntity.CurrentAdjustmentIndicator,
                @Pcalc_stmt_ids = updateEntity.CalcStmtId,
                @Pexclude_expired = updateEntity.ExcludeExpired,
                @Pfrom_calc = updateEntity.FromCalc,
                @Pcalc_reason_cd = updateEntity.CalcReasonCode,

            }, true, message).Entity;
        }

        public SetupAdjustmentReportBase DocumentUpdate(SetupAdjustmentReportBase SearchContext, ExceptionMessage message)
        {
            return _RecreateExcelDocumentRepo.SaveUpdateDeleteSPData(new
            {
                @Pgroup_id = SearchContext.GroupId,
                @Pday_id = SearchContext.DayId
            }, message).Entity;
        }

        public SetupAdjustmentReportBase StmtUpdate(SetupAdjustmentReportBase SearchContext, ExceptionMessage message)
        {
            return _RecreateExcelStmtRepo.GetSPData(new
            {
                @stmt_id = SearchContext.StmtId,
                @day_id = SearchContext.DayId
            }, new
            {
                @ErrorMsg = SearchContext.Message
            }, message).Entity;
        }

        private List<SetupAdjustmentReportEntity> setEntityListForReport(List<SetupAdjustmentReportEntity> entityList)
        {
            List<TempData> objComputedTotal = new List<TempData>();
            for (int iRow = 0; iRow <= entityList.Count; iRow++)
            {
                if (iRow < entityList.Count && ((entityList[iRow].StmtItem) != "Unreferenced" && (entityList[iRow].StmtItem) != "Unapplied"))
                {
                    curr_stmt_item_cd = entityList[iRow].StmtItem;
                    curr_detail_item_cd = entityList[iRow].DetailItem;
                    curr_current_prior = entityList[iRow].CurrentIndicator;
                    curr_stmt = entityList[iRow].Obligation;
                    if (entityList[iRow].Star != null)
                        exclude_from_add = "*";
                    else
                        exclude_from_add = "+";

                    entityList[iRow].StmtItem = "";
                    entityList[iRow].DetailItem = "";
                    entityList[iRow].CurrentIndicator = "";
                    stmt = "";
                    print_current_prior_total = "";
                    print_detail_total = "";
                    print_stmt_total = "";
                    blank_line_printed = "";

                    amt = entityList[iRow].No_column_name1;

                    if (exclude_from_add != "*")
                        report_total = (report_total != null ? report_total : 0) + amt;

                    if (curr_stmt != prev_stmt)
                        stmt = curr_stmt;
                    else
                        stmt = "";

                    if (curr_stmt_item_cd != prev_stmt_item_cd)
                    {
                        entityList[iRow].StmtItem = curr_stmt_item_cd;
                        entityList[iRow].DetailItem = curr_detail_item_cd;
                        entityList[iRow].CurrentIndicator = curr_current_prior;
                        stmt = curr_stmt;
                        print_current_prior(exclude_from_add);
                        print_detail_item(exclude_from_add);
                        print_stmt_item(exclude_from_add);
                    }
                    else
                    {
                        stmt_item_cd_count = stmt_item_cd_count + 1;

                        if (exclude_from_add != "*")
                            stmt_item_total = stmt_item_total + amt;

                        if (curr_detail_item_cd != prev_detail_item_cd)
                        {
                            entityList[iRow].DetailItem = curr_detail_item_cd;
                            entityList[iRow].CurrentIndicator = curr_current_prior;
                            print_current_prior(exclude_from_add);
                            print_detail_item(exclude_from_add);
                        }
                        else
                        {
                            detail_item_cd_count = detail_item_cd_count + 1;

                            if (exclude_from_add != "*")
                                detail_item_total = detail_item_total + amt;

                            if (curr_current_prior != prev_current_prior)
                            {
                                entityList[iRow].CurrentIndicator = curr_current_prior;
                                print_current_prior(exclude_from_add);
                            }
                            else
                            {
                                current_prior_count = current_prior_count + 1;
                                if (exclude_from_add != "*")
                                    current_prior_total = current_prior_total + amt;
                            }
                        }
                    }

                    if (iRow == 0)
                    {
                        entityList[iRow].StmtItem = curr_stmt_item_cd;
                        entityList[iRow].DetailItem = curr_detail_item_cd;
                        entityList[iRow].CurrentIndicator = curr_current_prior;
                        stmt = curr_stmt;
                        stmt_item_cd_count = 1;
                        detail_item_cd_count = 1;
                        current_prior_count = 1;
                    }

                    if (print_current_prior_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_current_prior, amt = current_prior_total });
                        if (exclude_from_add != "*")
                            current_prior_total = amt;
                        else
                            current_prior_total = 0;
                    }

                    if (print_detail_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_detail_item_cd, amt = detail_item_total });
                        if (exclude_from_add != "*")
                            detail_item_total = amt;
                        else
                            detail_item_total = 0;
                    }

                    if (print_stmt_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_stmt_item_cd, amt = stmt_item_total });
                        if (exclude_from_add != "*")
                            stmt_item_total = amt;
                        else
                            stmt_item_total = 0;
                    }

                    if (blank_line_printed == "Y")
                    {
                        blank_line_printed = "";
                    }

                    prev_stmt_item_cd = curr_stmt_item_cd;
                    prev_detail_item_cd = curr_detail_item_cd;
                    prev_current_prior = curr_current_prior;
                    prev_stmt = curr_stmt;

                    if (iRow < entityList.Count - 1)
                    {
                        if (entityList[iRow + 1].StmtItem == "Unreferenced" || entityList[iRow + 1].StmtItem == "Unapplied")
                            unreferenced_items_begin_ind = 1;
                    }
                }
                if (iRow < entityList.Count && ((entityList[iRow].StmtItem) == "Unreferenced" || (entityList[iRow].StmtItem) == "Unapplied"))
                {
                    if ((entityList[iRow].StmtItem) == "Unreferenced")
                        entityList[iRow].StmtItem = "*** Un-referenced ***";
                    else
                        entityList[iRow].StmtItem = "*** Not applied to statement ***";
                    entityList[iRow].DetailItem = entityList[iRow].DetailItem;
                    entityList[iRow].CurrentIndicator = entityList[iRow].CurrentIndicator;
                }
                if (reportTotalPrint && (iRow == entityList.Count || unreferenced_items_begin_ind == 1))
                {
                    blank_line_printed = "";
                    print_current_prior(exclude_from_add);

                    if (print_current_prior_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_current_prior, amt = current_prior_total });
                    }

                    print_detail_item(exclude_from_add);

                    if (print_detail_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_detail_item_cd, amt = detail_item_total });
                    }

                    print_stmt_item(exclude_from_add);

                    if (print_stmt_total == "Y")
                    {
                        objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + prev_stmt_item_cd, amt = stmt_item_total });
                    }
                    objComputedTotal.Add(new TempData { RowIndex = iRow, Title = "Total " + "Report", amt = report_total });
                    reportTotalPrint = false;
                }
            }
            int i = 1;
            foreach (TempData o in objComputedTotal)
            {
                if (o.RowIndex + i <= entityList.Count)
                    entityList.Insert(o.RowIndex + i, new SetupAdjustmentReportEntity { GlCode = o.Title, No_column_name1 = o.amt });
                else
                    entityList.Add(new SetupAdjustmentReportEntity { GlCode = o.Title, No_column_name1 = o.amt });
                i++;
            }
            return entityList;
        }

        private void print_current_prior(string exclude_from_add_ind)
        {
            if (current_prior_count > 1)
                print_current_prior_total = "Y";
            else
                if (exclude_from_add_ind != "*")
                current_prior_total = amt;
            else
                current_prior_total = 0;
            current_prior_count = 1;
        }

        private void print_detail_item(string exclude_from_add_ind)
        {
            if (detail_item_cd_count > 1)
                print_detail_total = "Y";
            else
            if (exclude_from_add_ind != "*")
                detail_item_total = amt;
            else
                detail_item_total = 0;
            detail_item_cd_count = 1;
        }

        private void print_stmt_item(string exclude_from_add_ind)
        {
            if (stmt_item_cd_count > 1)
                print_stmt_total = "Y";
            else
            if (exclude_from_add_ind != "*")
                stmt_item_total = amt;
            else
                stmt_item_total = 0;
            stmt_item_cd_count = 1;
        }
    }

    class TempData
    {
        public int RowIndex { get; set; }
        public string Title { get; set; }
        public decimal? amt { get; set; }
    }

    public class BLAdjustmentReportCoverLetter : IBLAdjustmentReportCoverLetter
    {
        private readonly IAdjustmentReportCoverLetterCreateRepository _AdjustmentReportCoverLetterCreateRepo;
        private readonly IAdjustmentReportCoverLetterListRepository _AdjustmentReportCoverLetterListRepo;
        private readonly IAdjustmentReportCoverLetterDetailRepository _AdjustmentReportCoverLetterDetailRepo;
        private readonly IAdjustmentReportCoverLetterAUDRepository _AdjustmentReportCoverLetterAUDRepo;
        private readonly IAdjustmentReportCoverLetterMergeListRepository _AdjustmentReportCoverLetterMergeListRepo;
        private readonly IAdjustmentReportCoverLetterMergeUpdateRepository _AdjustmentReportCoverLetterMergeUpdateRepo;
        private readonly IAdjustmentReportCoverLetterCopyRepository _AdjustmentReportCoverLetterCopyRepo;
        private readonly IAdjustmentReportCoverLetterGenerateRepository _AdjustmentReportCoverLetterGenerateRepo;

        public BLAdjustmentReportCoverLetter
            (IAdjustmentReportCoverLetterCreateRepository AdjustmentReportCoverLetterCreateRepo,
            IAdjustmentReportCoverLetterListRepository AdjustmentReportCoverLetterListRepo,
            IAdjustmentReportCoverLetterDetailRepository AdjustmentReportCoverLetterDetailRepo,
            IAdjustmentReportCoverLetterAUDRepository AdjustmentReportCoverLetterAUDRepo,
            IAdjustmentReportCoverLetterMergeListRepository AdjustmentReportCoverLetterMergeListRepo,
            IAdjustmentReportCoverLetterMergeUpdateRepository AdjustmentReportCoverLetterMergeUpdateRepo,
            IAdjustmentReportCoverLetterCopyRepository AdjustmentReportCoverLetterCopyRepo,
             IAdjustmentReportCoverLetterGenerateRepository AdjustmentReportCoverLetterGenerateRepo)
        {
            _AdjustmentReportCoverLetterCreateRepo = AdjustmentReportCoverLetterCreateRepo;
            _AdjustmentReportCoverLetterListRepo = AdjustmentReportCoverLetterListRepo;
            _AdjustmentReportCoverLetterDetailRepo = AdjustmentReportCoverLetterDetailRepo;
            _AdjustmentReportCoverLetterAUDRepo = AdjustmentReportCoverLetterAUDRepo;
            _AdjustmentReportCoverLetterMergeListRepo = AdjustmentReportCoverLetterMergeListRepo;
            _AdjustmentReportCoverLetterMergeUpdateRepo = AdjustmentReportCoverLetterMergeUpdateRepo;
            _AdjustmentReportCoverLetterCopyRepo = AdjustmentReportCoverLetterCopyRepo;
            _AdjustmentReportCoverLetterGenerateRepo = AdjustmentReportCoverLetterGenerateRepo;
        }

        public List<AdjustmentReportCoverLetterGridModel> GetRecordList(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            switch (searchContext.CalledFrom)
            {
                case "Copy":
                    MainViewModel<AdjustmentReportCoverLetterGridModel> ModelData = _AdjustmentReportCoverLetterListRepo.GetSPData(new { @Pgroup_id = searchContext.GroupId, @Pday_id = searchContext.DayId, @ppayee_id = searchContext.PayeeId }, false, message);
                    foreach (AdjustmentReportCoverLetterGridModel Entity in ModelData.EntityList)
                        Entity.PayeeName = Entity.ContractName + Entity.PayeeName;
                    return ModelData.EntityList;
                case "MergeValues":
                    return _AdjustmentReportCoverLetterMergeListRepo.GetSPData(new { @pletter_id = searchContext.LetterId }, false, message).EntityList;
                default:
                    return _AdjustmentReportCoverLetterListRepo.GetSPData(new { @Pgroup_id = searchContext.GroupId, @Pday_id = searchContext.DayId, @ppayee_id = searchContext.PayeeId }, false, message).EntityList;
            }
        }

        public AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AdjustmentReportCoverLetterEntity> ModelData;
            if (searchContext.CalledFrom == "Generate")
                ModelData = _AdjustmentReportCoverLetterGenerateRepo.GetSPData(new { @group_id = searchContext.GroupId, @day_id = searchContext.DayId }, new { @ErrorMsg = searchContext.Message }, message);
            else
                ModelData = _AdjustmentReportCoverLetterDetailRepo.GetSPData(new { @pletter_id = searchContext.LetterId }, false, message, false);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public AdjustmentReportCoverLetterEntity Update(AdjustmentReportCoverLetterEntity updateEntity, ExceptionMessage message)
        {
            switch (updateEntity.CalledFrom)
            {
                case "CoverLetterCreate":
                    return _AdjustmentReportCoverLetterCreateRepo.SaveUpdateDeleteSPData(new { @pgroup_id = updateEntity.GroupId, @pday_id = updateEntity.DayId }, false, message).Entity;
                case "MergeValues":
                    return _AdjustmentReportCoverLetterMergeUpdateRepo.SaveUpdateDeleteSPData(new { @pletter_id = updateEntity.LetterId, @pvaluestr = updateEntity.ValueString }, false, message).Entity;
                case "Copy":
                    return _AdjustmentReportCoverLetterCopyRepo.SaveUpdateDeleteSPData(new { @pletter_id = updateEntity.LetterId, @pday_id = updateEntity.DayId, @to_payee_str = updateEntity.ToPayee, @to_contract_str = updateEntity.ToContract }, false, message).Entity;
                default:
                    return _AdjustmentReportCoverLetterAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
            }
        }

        private object SetParams(AdjustmentReportCoverLetterEntity entity, char action)
        {
            return new
            {
                @pcontract_id = entity.ContractId,
                @ppayee_id = entity.PayeeId,
                @pday_id = entity.DayId,
                @pletter_id = entity.LetterId,
                @pcreate_new_ind = entity.CreateNewIndicator,
                @pletter_type = entity.LetterType,
                @plogo_cd = entity.LogoCode,
                @psalutation_cd = entity.SalutationCode,
                @pclosing_Cd = entity.ClosingCode,
                @psystem_userid = entity.SystemUserId,
                @pttype = entity.TransmittalType,
                @ptno = entity.DeliveryNumber,
                @pldate = entity.LetterDate,
                @pddate = entity.DeliveryDate,
                @pdcomment = entity.DeliveryComment,
                @paction = action
            };
        }
    }

    public class BLAdjustmentReportCoverLetterListClause : IBLAdjustmentReportCoverLetterListClause
    {
        private readonly IAdjustmentReportCoverLetterClausesRepository _AdjustmentReportCoverLetterClausesRepo;
        private readonly IAdjustmentReportCoverLetterClausesDetailRepository _AdjustmentReportCoverLetterClausesDetailRepo;
        private readonly IAdjustmentReportCoverLetterClausesAUDRepository _AdjustmentReportCoverLetterClausesAUDRepo;
        private readonly IAdjustmentReportCoverLetterClausesReseqRepository _AdjustmentReportCoverLetterClausesReseqRepo;
        private readonly IAdjustmentReportCoverLetterClauseNameRepository _AdjustmentReportClauseNameRepo;

        public BLAdjustmentReportCoverLetterListClause
            (IAdjustmentReportCoverLetterClausesRepository AdjustmentReportCoverLetterClausesRepo,
            IAdjustmentReportCoverLetterClausesDetailRepository AdjustmentReportCoverLetterClausesDetailRepo,
            IAdjustmentReportCoverLetterClausesAUDRepository AdjustmentReportCoverLetterClausesAUDRepo,
            IAdjustmentReportCoverLetterClausesReseqRepository AdjustmentReportCoverLetterClausesReseqRepo,
             IAdjustmentReportCoverLetterClauseNameRepository AdjustmentReportClauseNameRepo)
        {
            _AdjustmentReportCoverLetterClausesRepo = AdjustmentReportCoverLetterClausesRepo;
            _AdjustmentReportCoverLetterClausesDetailRepo = AdjustmentReportCoverLetterClausesDetailRepo;
            _AdjustmentReportCoverLetterClausesAUDRepo = AdjustmentReportCoverLetterClausesAUDRepo;
            _AdjustmentReportCoverLetterClausesReseqRepo = AdjustmentReportCoverLetterClausesReseqRepo;
            _AdjustmentReportClauseNameRepo = AdjustmentReportClauseNameRepo;
        }

        public List<AdjustmentReportListClauseGridModel> GetRecordList(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.CalledFrom == "ListClausesDetail")
                return _AdjustmentReportClauseNameRepo.GetSPData(new { @action = "AddL", @template_id = searchContext.TemplateId, @clause_id = searchContext.ClauseId }, true, message).EntityList;
            else
            {
                MainViewModel<AdjustmentReportListClauseGridModel> ModelData = _AdjustmentReportCoverLetterClausesRepo.GetSPData(new { @pletter_id = searchContext.LetterId }, false, message);
                foreach (AdjustmentReportListClauseGridModel Entity in ModelData.EntityList)
                    if (Entity.ClauseText != null)
                        Entity.ClauseText = Entity.ClauseText.Replace("[br]", " ");
                return ModelData.EntityList;
            }
        }

        public AdjustmentReportCoverLetterEntity GetRecordDetail(AdjustmentReportCoverLetterEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<AdjustmentReportCoverLetterEntity> ModelData = _AdjustmentReportCoverLetterClausesDetailRepo.GetSPData(new { @pletter_id = searchContext.LetterId, @pseq_nbr = searchContext.SeqNbr }, false, message, true);
            if (ModelData.EntityList[0].ClauseText != null)
                ModelData.EntityList[0].ClauseText = ModelData.EntityList[0].ClauseText.HandleHTMLTags().Replace("[br]", "<br>");
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(AdjustmentReportCoverLetterEntity newEntity, ExceptionMessage message)
        {
            _AdjustmentReportCoverLetterClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), false, message);
        }

        public AdjustmentReportCoverLetterEntity Update(AdjustmentReportCoverLetterEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.CalledFrom == "Resequence")
            {
                MainViewModel<AdjustmentReportCoverLetterEntity> ModelData = _AdjustmentReportCoverLetterClausesReseqRepo.SaveUpdateDeleteSPData(new { @pletter_id = updateEntity.LetterId, @pstr_seq = updateEntity.StringSequence }, true, message);
                if (message.Status)
                    message.LastUserMessage = "Resequencing Successful";
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
                return _AdjustmentReportCoverLetterClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public AdjustmentReportCoverLetterEntity Delete(AdjustmentReportCoverLetterEntity deleteEntity, ExceptionMessage message)
        {
            return _AdjustmentReportCoverLetterClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetParams(AdjustmentReportCoverLetterEntity entity, char action)
        {
            if (entity.ClauseText != null)
                entity.ClauseText = entity.ClauseText.Replace("\n", "[br]");
            return new
            {
                @pletter_id = entity.LetterId,
                @pclause_Text = entity.ClauseText,
                @pseq_nbr = entity.SeqNbr,
                @bold_ind = entity.BoldIndicator ? 1 : 0,
                @paction = action
            };
        }
    }
}