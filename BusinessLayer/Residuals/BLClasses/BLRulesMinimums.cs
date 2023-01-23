using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Rules Minimums Contract Type List
    public class BLRulesMinimumsContractTypeList : IBLRulesMinimumsContractTypeList
    {
        private readonly IRulesMinimumsContractTypeListRepository _RulesMinimumsContractTypeListRepo;
        private readonly IRulesMinimumsContractTypeListDetailRepository _RulesMinimumsContractTypeListDetailRepo;
        private readonly IRulesMinimumsContractTypeListAUDRepository _RulesMinimumsContractTypeListAUDRepo;

        public BLRulesMinimumsContractTypeList
            (IRulesMinimumsContractTypeListRepository RulesMinimumsContractTypeListRepo, IRulesMinimumsContractTypeListDetailRepository RulesMinimumsContractTypeListDetailRepo, IRulesMinimumsContractTypeListAUDRepository RulesMinimumsContractTypeListAUDRepo)
        {
            _RulesMinimumsContractTypeListRepo = RulesMinimumsContractTypeListRepo;
            _RulesMinimumsContractTypeListDetailRepo = RulesMinimumsContractTypeListDetailRepo;
            _RulesMinimumsContractTypeListAUDRepo = RulesMinimumsContractTypeListAUDRepo;
        }

        public List<RulesMinimumsContractTypeListEntity> GetRecordList(RulesMinimumsContractTypeListEntity searchContext, ExceptionMessage message)
        {
            return _RulesMinimumsContractTypeListRepo.GetSPData(new { @pguild_stk_role_id = searchContext.GuildStakeholderRoleId }, false, message).EntityList;
        }

        public RulesMinimumsContractTypeListEntity GetRecordDetail(RulesMinimumsContractTypeListEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RulesMinimumsContractTypeListEntity> ModelData = _RulesMinimumsContractTypeListDetailRepo.GetSPData(new { @ptalent_role_id = searchContext.TalentRoleId }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(RulesMinimumsContractTypeListEntity addEntity, ExceptionMessage message)
        {
            _RulesMinimumsContractTypeListAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), false, message);
        }

        public RulesMinimumsContractTypeListEntity Update(RulesMinimumsContractTypeListEntity updateEntity, ExceptionMessage message)
        {
            return _RulesMinimumsContractTypeListAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public RulesMinimumsContractTypeListEntity Delete(RulesMinimumsContractTypeListEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesMinimumsContractTypeListAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetParams(RulesMinimumsContractTypeListEntity entity, char action)
        {
            return new
            {
                @ptalent_role_id = entity.TalentRoleId,
                @pguild_stk_role_id = entity.GuildStakeholderRoleId,
                @pjob_category_cd = entity.NewContractTypeCode.ToDatabaseValue(),
                @pjob_categ_desc = entity.NewContractTypeDescription.ToDatabaseValue(),
                @pth_job_categ_cd = entity.JobCategoryCode,
                @pth_contract_type_cd = entity.ContractTypeCode,
                @paction = action
            };
        }
    }
    #endregion

    #region Rules Minimums Initial Compensation
    public class BLRulesMinimumInitialCompensation : IBLRulesMinimumInitialCompensation
    {
        IRulesMinimumInitialCompensationListRepository _RulesMinimumInitialCompensationListRepo;
        IRulesMinimumInitialCompensationDetailRepository _RulesMinimumInitialCompensationDetailRepo;
        IRulesMinimumInitialCompensationAUDRepository _RulesMinimumInitialCompensationAUDRepo;
        IRulesMinimumInitialCompensationHistoryListRepository _RulesMinimumInitialCompensationHistoryListRepo;

        public BLRulesMinimumInitialCompensation(IRulesMinimumInitialCompensationListRepository RulesMinimumInitialCompensationListRepo, IRulesMinimumInitialCompensationDetailRepository RulesMinimumInitialCompensationDetailRepo, IRulesMinimumInitialCompensationAUDRepository RulesMinimumInitialCompensationAUDRepo, IRulesMinimumInitialCompensationHistoryListRepository RulesMinimumInitialCompensationHistoryListRepo)
        {
            _RulesMinimumInitialCompensationListRepo = RulesMinimumInitialCompensationListRepo;
            _RulesMinimumInitialCompensationDetailRepo = RulesMinimumInitialCompensationDetailRepo;
            _RulesMinimumInitialCompensationAUDRepo = RulesMinimumInitialCompensationAUDRepo;
            _RulesMinimumInitialCompensationHistoryListRepo = RulesMinimumInitialCompensationHistoryListRepo;
        }

        public List<RulesMinimumInitialCompensationEntity> GetRecordList(RulesMinimumInitialCompensationEntity searchContext, ExceptionMessage message)
        {
            List<RulesMinimumInitialCompensationEntity> objData = new List<RulesMinimumInitialCompensationEntity>();
            switch (searchContext.GridIndicator)
            {
                case "Grid":
                    var gridHeader = _RulesMinimumInitialCompensationListRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'C' }, false, message);
                    var gridData = _RulesMinimumInitialCompensationListRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'R' }, false, message);
                    objData.Add(new RulesMinimumInitialCompensationEntity());
                    objData[0].FormatDynamicData = new List<object>();
                    if (gridHeader != null && gridHeader.Entity.Tables.Count != 0 && gridHeader.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridHeader.Entity.Tables[0]);
                    if (gridData != null && gridData.Entity.Tables.Count != 0 && gridData.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridData.Entity.Tables[0]);
                    break;
                case "History":
                    var gridHeaderHistory = _RulesMinimumInitialCompensationHistoryListRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'C' }, false, message);
                    var gridDataHistory = _RulesMinimumInitialCompensationHistoryListRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'R' }, false, message);
                    objData.Add(new RulesMinimumInitialCompensationEntity());
                    objData[0].FormatDynamicData = new List<object>();
                    if (gridHeaderHistory != null && gridHeaderHistory.Entity.Tables.Count != 0 && gridHeaderHistory.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridHeaderHistory.Entity.Tables[0]);
                    if (gridDataHistory != null && gridDataHistory.Entity.Tables.Count != 0 && gridDataHistory.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridDataHistory.Entity.Tables[0]);
                    break;
                default:
                    break;
            }
            return objData;
        }

        public RulesMinimumInitialCompensationEntity GetRecordDetail(RulesMinimumInitialCompensationEntity searchContext, ExceptionMessage message)
        {
            RulesMinimumInitialCompensationEntity ModelData = new RulesMinimumInitialCompensationEntity();
            ModelData.RulesMinimumInitialCompensationDetailEntity = new List<RulesMinimumInitialCompensationDetailEntity>();
            List<RulesMinimumInitialCompensationDetailEntity> RulesMinimumInitialCompensationDetailEntity = _RulesMinimumInitialCompensationDetailRepo.GetSPData(new { @contract_version_id = searchContext.ContractVersionId, @page_num = searchContext.CurrentPage }, message).EntityList;
            int maxRowPerPage = 10;
            if (RulesMinimumInitialCompensationDetailEntity.Count > 0)
            {
                int pagesize = 0, maxRowCount = maxRowPerPage, rowcount = 0;
                ModelData.PageCount = RulesMinimumInitialCompensationDetailEntity.Count / maxRowCount;
                pagesize = maxRowCount;
                if ((RulesMinimumInitialCompensationDetailEntity.Count % maxRowCount) > 0)
                    ModelData.PageCount = ModelData.PageCount + 1;
                if (RulesMinimumInitialCompensationDetailEntity.Count == ModelData.PageCount * 10 && (searchContext.Mode == "Add" || searchContext.Mode == "FirstAdd"))
                    ModelData.PageCount = ModelData.PageCount + 1;
                if (searchContext.Mode == "FirstAdd")
                    searchContext.CurrentPage = ModelData.PageCount;
                ModelData.CurrentPage = searchContext.CurrentPage;
                ModelData.TotalRowCount = RulesMinimumInitialCompensationDetailEntity.Count;
                if (searchContext.CurrentPage < ModelData.PageCount)
                    rowcount = pagesize;
                else if (searchContext.CurrentPage == ModelData.PageCount)
                    rowcount = RulesMinimumInitialCompensationDetailEntity.Count != maxRowCount ? RulesMinimumInitialCompensationDetailEntity.Count % maxRowCount : maxRowCount;
                for (int i = 0; i < rowcount; i++)
                {
                    int j = (searchContext.CurrentPage - 1) * maxRowCount;
                    ModelData.RulesMinimumInitialCompensationDetailEntity.Add(RulesMinimumInitialCompensationDetailEntity[i + j]);
                }
                if (rowcount < maxRowPerPage)
                    for (int i = 0; i < maxRowPerPage - rowcount; i++)
                        ModelData.RulesMinimumInitialCompensationDetailEntity.Add(new RulesMinimumInitialCompensationDetailEntity());
            }
            else
            {
                ModelData.CurrentPage = searchContext.CurrentPage;
                ModelData.PageCount = 1;
                if (searchContext.Mode == "FirstAdd")
                {
                    for (int i = 0; i < maxRowPerPage; i++)
                        ModelData.RulesMinimumInitialCompensationDetailEntity.Add(new RulesMinimumInitialCompensationDetailEntity());
                }
            }
            return ModelData;
        }

        public void Add(RulesMinimumInitialCompensationEntity addEntity, ExceptionMessage message)
        {
            _RulesMinimumInitialCompensationAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = addEntity.ContractVersionId, @pmin_rows_str = addEntity.InitialCompensationStr.ToDatabaseValue() }, message);
        }

        public RulesMinimumInitialCompensationEntity Update(RulesMinimumInitialCompensationEntity updateEntity, ExceptionMessage message)
        {
            RulesMinimumInitialCompensationEntity ModelData = new RulesMinimumInitialCompensationEntity();
            MainViewModel<RulesMinimumInitialCompensationDetailEntity> RulesMinimumInitialCompensationDetailEntity = _RulesMinimumInitialCompensationAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = updateEntity.ContractVersionId, @pmin_rows_str = updateEntity.InitialCompensationStr.ToDatabaseValue() }, message);
            ModelData.RulesMinimumInitialCompensationDetailEntity = RulesMinimumInitialCompensationDetailEntity.EntityList;
            return ModelData;
        }

        public RulesMinimumInitialCompensationEntity Delete(RulesMinimumInitialCompensationEntity deleteEntity, ExceptionMessage message)
        {
            RulesMinimumInitialCompensationEntity ModelData = new RulesMinimumInitialCompensationEntity();
            MainViewModel<RulesMinimumInitialCompensationDetailEntity> RulesMinimumInitialCompensationDetailEntity = _RulesMinimumInitialCompensationAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = deleteEntity.ContractVersionId, @pmin_rows_str = deleteEntity.InitialCompensationStr.ToDatabaseValue() }, message);
            ModelData.RulesMinimumInitialCompensationDetailEntity = RulesMinimumInitialCompensationDetailEntity.EntityList;
            return ModelData;
        }
    }
    #endregion

    #region Rules Initial Compensation By Job Category
    public class BLRulesInitialCompByJobCategory : IBLRulesInitialCompByJobCategory
    {
        private readonly IRulesInitialCompByJobCategoryRepository _RulesInitialCompByJobCategoryRepo;
        private readonly IRulesInitialCompByJobCategoryAUDListRepository _RulesInitialCompByJobCategoryAUDListRepo;
        private readonly IRulesInitialCompByJobCategoryAUDRepository _RulesInitialCompByJobCategoryAUDRepo;
        private readonly IRulesInitialCompByJobCategoryHistoryRepository _RulesInitialCompByJobCategoryHistoryRepo;

        public BLRulesInitialCompByJobCategory(IRulesInitialCompByJobCategoryRepository RulesInitialCompByJobCategoryRepo, IRulesInitialCompByJobCategoryAUDRepository RulesInitialCompByJobCategoryAUDRepo, IRulesInitialCompByJobCategoryHistoryRepository RulesInitialCompByJobCategoryHistoryRepo, IRulesInitialCompByJobCategoryAUDListRepository RulesInitialCompByJobCategoryAUDListRepo)
        {
            _RulesInitialCompByJobCategoryRepo = RulesInitialCompByJobCategoryRepo;
            _RulesInitialCompByJobCategoryAUDRepo = RulesInitialCompByJobCategoryAUDRepo;
            _RulesInitialCompByJobCategoryHistoryRepo = RulesInitialCompByJobCategoryHistoryRepo;
            _RulesInitialCompByJobCategoryAUDListRepo = RulesInitialCompByJobCategoryAUDListRepo;
        }

        public List<RulesInitialCompByJobCategoryEntity> GetRecordList(RulesInitialCompByJobCategoryEntity searchContext, ExceptionMessage message)
        {
            List<RulesInitialCompByJobCategoryEntity> objData = new List<RulesInitialCompByJobCategoryEntity>();
            switch (searchContext.Mode)
            {
                case "View":
                    var gridHeader = _RulesInitialCompByJobCategoryRepo.GetSPDataSet(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 0, @pmode = 'C' }, false, message);
                    var gridData = _RulesInitialCompByJobCategoryRepo.GetSPDataSet(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 0, @pmode = 'R' }, false, message);
                    objData.Add(new RulesInitialCompByJobCategoryEntity());
                    objData[0].FormatDynamicData = new List<object>();
                    if (gridHeader != null && gridHeader.Entity.Tables.Count != 0 && gridHeader.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridHeader.Entity.Tables[0]);
                    if (gridData != null && gridData.Entity.Tables.Count != 0 && gridData.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridData.Entity.Tables[0]);
                    break;
                case "History":
                    var gridHeaderHistory = _RulesInitialCompByJobCategoryHistoryRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'C' }, false, message);
                    var gridDataHistory = _RulesInitialCompByJobCategoryHistoryRepo.GetSPDataSet(new { @Pcontract_version_id = searchContext.ContractVersionId, @mode = 'R' }, false, message);
                    objData.Add(new RulesInitialCompByJobCategoryEntity());
                    objData[0].FormatDynamicData = new List<object>();
                    if (gridHeaderHistory != null && gridHeaderHistory.Entity.Tables.Count != 0 && gridHeaderHistory.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridHeaderHistory.Entity.Tables[0]);
                    if (gridDataHistory != null && gridDataHistory.Entity.Tables.Count != 0 && gridDataHistory.Entity.Tables[0].Rows.Count > 0)
                        objData[0].FormatDynamicData.Add(gridDataHistory.Entity.Tables[0]);
                    break;
                case "AUD":
                    objData.Add(new RulesInitialCompByJobCategoryEntity());
                    objData[0].RulesInitialCompByJobCategoryAUDList = _RulesInitialCompByJobCategoryAUDListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 1 }, false, message).EntityList;
                    if (objData[0].RulesInitialCompByJobCategoryAUDList.Count == 0)
                        objData[0].RulesInitialCompByJobCategoryAUDList.Add(new RulesInitialCompByJobCategoryAUDEntity());
                    break;
                case "Save":
                    objData.Add(new RulesInitialCompByJobCategoryEntity());
                    objData[0].RulesInitialCompByJobCategoryAUDList = _RulesInitialCompByJobCategoryAUDListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 1 }, false, message).EntityList;
                    break;
                default:
                    break;
            }
            return objData;
        }

        public RulesInitialCompByJobCategoryEntity Update(RulesInitialCompByJobCategoryEntity entity, ExceptionMessage message)
        {
            RulesInitialCompByJobCategoryEntity ModelData = new RulesInitialCompByJobCategoryEntity();
            message.OutParam = SaveRecords(entity, message);
            return ModelData;
        }

        private List<RulesInitialCompByJobCategoryAUDEntity> SaveRecords(RulesInitialCompByJobCategoryEntity entity, ExceptionMessage message)
        {
            List<RulesInitialCompByJobCategoryAUDEntity> errorList = new List<RulesInitialCompByJobCategoryAUDEntity>();
            ExceptionMessage exceptionMessage;
            StringBuilder errorMsg;

            foreach (RulesInitialCompByJobCategoryAUDEntity obj in entity.RulesInitialCompByJobCategoryAUDList)
            {
                errorMsg = new StringBuilder();
                exceptionMessage = new ExceptionMessage();
                if (obj.TalentRoleId == null)
                    errorMsg.Append("Please select Contract Type. ");
                if (obj.MFMCode == null)
                    errorMsg.Append("Please select Made for Market. ");
                if (obj.MediaCode == null)
                    errorMsg.Append("Please select Media Code. ");
                if (obj.ProductLengthCode == null)
                    errorMsg.Append("Please select Product Length. ");
                if (obj.MinimumAmount == null)
                    errorMsg.Append("Minimum Amount can not be blank. ");
                if (obj.MinimumAmount < 0)
                    errorMsg.Append("Minimum Amount accepts only positive numbers. ");
                exceptionMessage.UserIdentity = message.UserIdentity;
                try
                {
                    if (!(errorMsg.Length > 0))
                        _RulesInitialCompByJobCategoryAUDRepo.SaveUpdateDeleteSPData(SetParams(obj, entity.ContractVersionId), false, exceptionMessage);
                }
                catch
                {
                    for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                        errorMsg.Append(exceptionMessage.UserMessages[i]);
                }
                finally
                {
                    if (errorMsg.ToString().Length > 0)
                    {
                        obj.Error = errorMsg.ToString();
                        errorList.Add(obj);
                    }
                }
            }
            entity.Mode = "Save";
            List<RulesInitialCompByJobCategoryEntity> initialCompByJobCategory = GetRecordList(entity, message);
            if (initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList.Count > 0)
            {
                errorList.ForEach(item =>
                {
                    if (item.GuildRoleDirectorsCompId != null)
                        initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList = initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList.Select(r => { if (r.GuildRoleDirectorsCompId == item.GuildRoleDirectorsCompId) { r = item; } return r; }).ToList();
                    else if (!item.DeleteIndicator)
                        initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList.Add(item);
                });
            }
            else
                initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList = errorList.Where(item => item.DeleteIndicator == false).ToList();
            return initialCompByJobCategory[0].RulesInitialCompByJobCategoryAUDList;
        }

        private object SetParams(RulesInitialCompByJobCategoryAUDEntity entity, int? ContractVersionId)
        {
            return new
            {
                @guild_role_directors_comp_id = entity.GuildRoleDirectorsCompId,
                @contract_version_id = ContractVersionId,
                @talent_role_id = entity.TalentRoleId,
                @mfm_cd = entity.MFMCode,
                @media_cd = entity.MediaCode,
                @product_length_cd = entity.ProductLengthCode,
                @minimum_amt = entity.MinimumAmount,
                @delete = entity.DeleteIndicator
            };
        }
    }
    #endregion

    #region Rules Minimums By Made For Market
    public class BLRulesMinimumsByMadeForMarket : IBLRulesMinimumsByMadeForMarket
    {
        private readonly IRulesMinimumsByMadeForMarketRepository _RulesMinimumsByMadeForMarketRepo;
        private readonly IRulesMinimumsByMadeForMarketAUDRepository _RulesMinimumsByMadeForMarketAUDRepo;
        private readonly IRulesMinimumsByMadeForMarketHistoryRepository _RulesMinimumsByMadeForMarketHistoryRepo;

        public BLRulesMinimumsByMadeForMarket
            (IRulesMinimumsByMadeForMarketRepository RulesMinimumsByMadeForMarketRepo, IRulesMinimumsByMadeForMarketAUDRepository RulesMinimumsByMadeForMarketAUDRepo, IRulesMinimumsByMadeForMarketHistoryRepository RulesMinimumsByMadeForMarketHistoryRepo)
        {
            _RulesMinimumsByMadeForMarketRepo = RulesMinimumsByMadeForMarketRepo;
            _RulesMinimumsByMadeForMarketAUDRepo = RulesMinimumsByMadeForMarketAUDRepo;
            _RulesMinimumsByMadeForMarketHistoryRepo = RulesMinimumsByMadeForMarketHistoryRepo;
        }

        public List<RulesMinimumsByMadeForMarketGridModel> GetRecordList(RulesMinimumsByMadeForMarketEntity searchContext, ExceptionMessage message)
        {
            List<RulesMinimumsByMadeForMarketGridModel> gridResult = null;
            if (searchContext.Mode == "History")
                gridResult = _RulesMinimumsByMadeForMarketHistoryRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message).EntityList;
            else
            {
                gridResult = _RulesMinimumsByMadeForMarketRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = searchContext.Mode == "View" ? 0 : 1 }, false, message).EntityList;
                if (gridResult.Count == 0 && searchContext.Mode == "AUD")
                    gridResult.Add(new RulesMinimumsByMadeForMarketGridModel());
            }
            return gridResult;
        }

        public RulesMinimumsByMadeForMarketEntity Update(RulesMinimumsByMadeForMarketEntity entity, ExceptionMessage message)
        {
            RulesMinimumsByMadeForMarketEntity ModelData = new RulesMinimumsByMadeForMarketEntity();
            message.OutParam = SaveRecords(entity, message);
            return ModelData;
        }

        private List<RulesMinimumsByMadeForMarketGridModel> SaveRecords(RulesMinimumsByMadeForMarketEntity entity, ExceptionMessage message)
        {
            List<RulesMinimumsByMadeForMarketGridModel> errorList = new List<RulesMinimumsByMadeForMarketGridModel>();
            ExceptionMessage exceptionMessage;
            StringBuilder errorMsg;

            foreach (RulesMinimumsByMadeForMarketGridModel obj in entity.RulesMinimumsByMadeForMarketList)
            {
                errorMsg = new StringBuilder();
                exceptionMessage = new ExceptionMessage();
                if (obj.TalentRoleId == null)
                    errorMsg.Append("Please select Contract Type. ");
                if (obj.MFMCode == null)
                    errorMsg.Append("Please select Made for Market. ");
                if (obj.R2MGroupCode == null)
                    errorMsg.Append("Please select Release to Market. ");
                if (obj.MediaCode == null)
                    errorMsg.Append("Please select Media Code. ");
                if (obj.ProductLengthCode == null)
                    errorMsg.Append("Please select Product Length. ");
                if (obj.BudgetAmountFrom != null && obj.BudgetAmountFrom < 0)
                    errorMsg.Append("Budget Amount From accepts only positive numbers. ");
                if (obj.BudgetAmountTo != null && obj.BudgetAmountTo < 0)
                    errorMsg.Append("Budget Amount To accepts only positive numbers. ");
                if (obj.BudgetAmountFrom != null && obj.BudgetAmountTo != null)
                {
                    if (obj.BudgetAmountFrom > obj.BudgetAmountTo)
                        errorMsg.Append("Budget Amount From can not be greater than Budget Amount To. ");
                }
                if (obj.MinimumAmount == null)
                    errorMsg.Append("Minimum Amount can not be blank. ");
                if (obj.MinimumAmount < 0)
                    errorMsg.Append("Minimum Amount accepts only positive numbers. ");
                exceptionMessage.UserIdentity = message.UserIdentity;
                try
                {
                    if (!(errorMsg.Length > 0))
                        _RulesMinimumsByMadeForMarketAUDRepo.SaveUpdateDeleteSPData(SetParams(obj, entity.ContractVersionId), false, exceptionMessage);
                }
                catch
                {
                    for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                        errorMsg.Append(exceptionMessage.UserMessages[i]);
                }
                finally
                {
                    if (errorMsg.ToString().Length > 0)
                    {
                        obj.Error = errorMsg.ToString();
                        errorList.Add(obj);
                    }
                }
            }
            List<RulesMinimumsByMadeForMarketGridModel> minimumsList = GetRecordList(entity, message);
            if (minimumsList.Count > 0)
            {
                errorList.ForEach(item =>
                {
                    if (item.GuildRoleMinimumId != null)
                        minimumsList = minimumsList.Select(r => { if (r.GuildRoleMinimumId == item.GuildRoleMinimumId) { r = item; } return r; }).ToList();
                    else if (!item.DeleteIndicator)
                        minimumsList.Add(item);
                });
            }
            else
                minimumsList = errorList.Where(item => item.DeleteIndicator == false).ToList();
            return minimumsList;
        }

        private object SetParams(RulesMinimumsByMadeForMarketGridModel entity, int? ContractVersionId)
        {
            return new
            {
                @guild_role_min_id = entity.GuildRoleMinimumId,
                @contract_version_id = ContractVersionId,
                @talent_role_id = entity.TalentRoleId,
                @mfm_cd = entity.MFMCode.ToDatabaseValue(),
                @r2m_group_cd = entity.R2MGroupCode.ToDatabaseValue(),
                @media_cd = entity.MediaCode,
                @product_length_cd = entity.ProductLengthCode,
                @dramatic_ind = entity.DramaticIndicator ? 1 : 0,
                @budget_amt_from = entity.BudgetAmountFrom,
                @budget_amt_to = entity.BudgetAmountTo,
                @minimum_amt = entity.MinimumAmount,
                @delete = entity.DeleteIndicator ? 1 : 0
            };
        }
    }
    #endregion

    #region Rules Minimums
    public class BLRulesMinimums : IBLRulesMinimums
    {
        private readonly IRulesMinimumsRepository _RulesMinimumsRepo;
        private readonly IRulesMinimumsAUDRepository _RulesMinimumsAUDRepo;
        private readonly IRulesMinimumsHistoryRepository _RulesMinimumsHistoryRepo;

        public BLRulesMinimums(IRulesMinimumsRepository RulesMinimumsRepo, IRulesMinimumsAUDRepository RulesMinimumsAUDRepo,
            IRulesMinimumsHistoryRepository RulesMinimumsHistoryRepo)
        {
            _RulesMinimumsRepo = RulesMinimumsRepo;
            _RulesMinimumsAUDRepo = RulesMinimumsAUDRepo;
            _RulesMinimumsHistoryRepo = RulesMinimumsHistoryRepo;
        }

        public List<RulesMinimumsGridModel> GetRecordList(RulesMinimumsEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Mode == "History")
                return _RulesMinimumsHistoryRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
            else
                return _RulesMinimumsRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 0 }, message).EntityList;
        }

        public RulesMinimumsEntity GetRecordDetail(RulesMinimumsEntity searchContext, ExceptionMessage message)
        {
            RulesMinimumsEntity ModelData = new RulesMinimumsEntity();
            ModelData.RulesMinimumsDetailEntity = new List<RulesMinimumsGridModel>();
            List<RulesMinimumsGridModel> RulesMinimumsGridModel = _RulesMinimumsRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 1 }, message).EntityList;
            ModelData.RulesMinimumsDetailEntity = RulesMinimumsGridModel;
            return ModelData;
        }

        public RulesMinimumsEntity Update(RulesMinimumsEntity entity, ExceptionMessage message)
        {
            return _RulesMinimumsAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = entity.ContractVersionId, @pmin_rows_str = entity.MinimumsRowsString.ToDatabaseValue() }, message).Entity;
        }
    }
    #endregion

    #region Rules Minimums Prime Time Base
    public class BLRulesMinimumsPrimeTimeBase : IBLRulesMinimumsPrimeTimeBase
    {
        IRulesMinimumsPrimeTimeBaseRepository _RulesMinimumsPrimeTimeBaseRepo;
        IRuleMinimumsPrimeTimeBaseAUDRepository _RuleMinimumsPrimeTimeBaseAUDRepo;
        IRulesMinimumsPrimeTimeBaseHistoryRepository _RulesMinimumsPrimeTimeBaseHistoryRepo;

        public BLRulesMinimumsPrimeTimeBase(IRulesMinimumsPrimeTimeBaseRepository RulesMinimumsPrimeTimeBaseRepo, IRuleMinimumsPrimeTimeBaseAUDRepository RuleMinimumsPrimeTimeBaseAUDRepo,
           IRulesMinimumsPrimeTimeBaseHistoryRepository RulesMinimumsPrimeTimeBaseHistoryRepo)
        {
            _RulesMinimumsPrimeTimeBaseRepo = RulesMinimumsPrimeTimeBaseRepo;
            _RuleMinimumsPrimeTimeBaseAUDRepo = RuleMinimumsPrimeTimeBaseAUDRepo;
            _RulesMinimumsPrimeTimeBaseHistoryRepo = RulesMinimumsPrimeTimeBaseHistoryRepo;
        }

        public List<RulesMinimumsPrimeTimeBaseGridModel> GetRecordList(RulesMinimumsPrimeTimeBaseEntity searchContext, ExceptionMessage message)
        {
            List<RulesMinimumsPrimeTimeBaseGridModel> objData = new List<RulesMinimumsPrimeTimeBaseGridModel>();
            switch (searchContext.GridIndicator)
            {
                case "Grid":
                    objData = _RulesMinimumsPrimeTimeBaseRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = searchContext.DetailMode }, false, message, true).EntityList;
                    break;
                case "History":
                    objData = _RulesMinimumsPrimeTimeBaseHistoryRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message, true).EntityList;
                    break;
                default:
                    break;
            }
            return objData;
        }

        public RulesMinimumsPrimeTimeBaseEntity GetRecordDetail(RulesMinimumsPrimeTimeBaseEntity searchContext, ExceptionMessage message)
        {
            RulesMinimumsPrimeTimeBaseEntity ModelData = new RulesMinimumsPrimeTimeBaseEntity();
            List<RulesMinimumsPrimeTimeBaseGridModel> RulesMinimumsPrimeTimeBaseDetailEntity = _RulesMinimumsPrimeTimeBaseRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = searchContext.DetailMode }, false, message, true).EntityList;
            ModelData.RulesMinimumsPrimeTimeBaseDetailEntity = RulesMinimumsPrimeTimeBaseDetailEntity;
            return ModelData;
        }

        public void Add(RulesMinimumsPrimeTimeBaseEntity addEntity, ExceptionMessage message)
        {
            _RuleMinimumsPrimeTimeBaseAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = addEntity.ContractVersionId, @pptb_rows_str = addEntity.PrimeTimeBaseStr.ToDatabaseValue() }, message);
        }

        public RulesMinimumsPrimeTimeBaseEntity Update(RulesMinimumsPrimeTimeBaseEntity updateEntity, ExceptionMessage message)
        {
            return _RuleMinimumsPrimeTimeBaseAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = updateEntity.ContractVersionId, @pptb_rows_str = updateEntity.PrimeTimeBaseStr.ToDatabaseValue() }, false, message).Entity;
        }

        public RulesMinimumsPrimeTimeBaseEntity Delete(RulesMinimumsPrimeTimeBaseEntity deleteEntity, ExceptionMessage message)
        {
            return _RuleMinimumsPrimeTimeBaseAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = deleteEntity.ContractVersionId, @pptb_rows_str = deleteEntity.PrimeTimeBaseStr.ToDatabaseValue() }, false, message).Entity;
        }
    }
    #endregion

    #region Rules Minimums Time and Salary Units
    public class BLRulesMinimumsTimeSalaryUnits : IBLRulesMinimumsTimeSalaryUnits
    {
        IRulesMinimumsTimeSalaryUnitsRepository _RulesMinimumsTimeSalaryUnitListRepo;
        IRuleMinimumsTimeSalaryUnitsAUDRepository _RuleMinimumsTimeSalaryUnitAUDRepo;
        IRulesMinimumsTimeSalaryUnitsHistoryListRepository _RulesMinimumsTimeSalaryUnitHistoryListRepo;

        public BLRulesMinimumsTimeSalaryUnits(IRulesMinimumsTimeSalaryUnitsRepository RulesMinimumsTimeSalaryUnitRepo, IRuleMinimumsTimeSalaryUnitsAUDRepository RuleMinimumsTimeSalaryUnitAUDRepo,
           IRulesMinimumsTimeSalaryUnitsHistoryListRepository RulesMinimumsTimeSalaryUnitHistoryRepo)
        {
            _RulesMinimumsTimeSalaryUnitListRepo = RulesMinimumsTimeSalaryUnitRepo;
            _RuleMinimumsTimeSalaryUnitAUDRepo = RuleMinimumsTimeSalaryUnitAUDRepo;
            _RulesMinimumsTimeSalaryUnitHistoryListRepo = RulesMinimumsTimeSalaryUnitHistoryRepo;
        }

        public List<RulesMinimumsTimeSalaryUnitsGridModel> GetRecordList(RulesMinimumsTimeSalaryUnitsEntity searchContext, ExceptionMessage message)
        {
            List<RulesMinimumsTimeSalaryUnitsGridModel> objData = new List<RulesMinimumsTimeSalaryUnitsGridModel>();
            switch (searchContext.GridIndicator)
            {
                case "Grid":
                    objData = _RulesMinimumsTimeSalaryUnitListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message, false).EntityList;
                    break;
                case "History":
                    objData = _RulesMinimumsTimeSalaryUnitHistoryListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pguild_stk_role_id = searchContext.GuildStakeholderRoleId }, false, message, false).EntityList;
                    break;
                default:
                    break;
            }
            return objData;
        }

        public RulesMinimumsTimeSalaryUnitsEntity GetRecordDetail(RulesMinimumsTimeSalaryUnitsEntity searchContext, ExceptionMessage message)
        {
            RulesMinimumsTimeSalaryUnitsEntity ModelData = new RulesMinimumsTimeSalaryUnitsEntity();
            ModelData.RulesMinimumsTimeSalaryUnitsDetailEntity = new List<RulesMinimumsTimeSalaryUnitsGridModel>();
            List<RulesMinimumsTimeSalaryUnitsGridModel> RulesMinimumsTimeSalaryUnitsDetailEntity = _RulesMinimumsTimeSalaryUnitListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message, false).EntityList;
            ModelData.RulesMinimumsTimeSalaryUnitsDetailEntity = RulesMinimumsTimeSalaryUnitsDetailEntity;
            return ModelData;
        }

        public void Add(RulesMinimumsTimeSalaryUnitsEntity addEntity, ExceptionMessage message)
        {
            _RuleMinimumsTimeSalaryUnitAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = addEntity.ContractVersionId, @ptsu_rows_str = addEntity.TimeAndSalaryStr.ToDatabaseValue() }, message);
        }

        public RulesMinimumsTimeSalaryUnitsEntity Update(RulesMinimumsTimeSalaryUnitsEntity updateEntity, ExceptionMessage message)
        {
            return _RuleMinimumsTimeSalaryUnitAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = updateEntity.ContractVersionId, @ptsu_rows_str = updateEntity.TimeAndSalaryStr.ToDatabaseValue() }, false, message).Entity;
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit  
    public class BLRulesMinimumsAllocationJobCat : IBLRulesMinimumsAllocationJobCat
    {
        private readonly IRulesMinimumsAllocationJobCatListRepository _RulesMinimumsAllocationJobCatListRepo;
        private readonly IRulesMinimumsAllocationJobCatAUDRepository _RulesMinimumsAllocationJobCatAUDRepo;

        public BLRulesMinimumsAllocationJobCat(IRulesMinimumsAllocationJobCatListRepository RulesMinimumsAllocationJobCatListRepo, IRulesMinimumsAllocationJobCatAUDRepository RulesMinimumsAllocationJobCatAUDRepo)
        {
            _RulesMinimumsAllocationJobCatListRepo = RulesMinimumsAllocationJobCatListRepo;
            _RulesMinimumsAllocationJobCatAUDRepo = RulesMinimumsAllocationJobCatAUDRepo;
        }

        public List<RulesMinimumsAllocationJobCatEntity> GetRecordList(RulesMinimumsAllocationJobCatEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Mode == "View")
            {
                List<RulesMinimumsAllocationJobCatEntity> ModelData = new List<RulesMinimumsAllocationJobCatEntity>();
                ModelData = _RulesMinimumsAllocationJobCatListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
                return ModelData;
            }
            else
                return _RulesMinimumsAllocationJobCatListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
        }

        public void Add(RulesMinimumsAllocationJobCatEntity entity, ExceptionMessage message)
        {
            _RulesMinimumsAllocationJobCatAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = entity.ContractVersionId, @pajc_rows_str = entity.RowString.ToDatabaseValue() }, message);
        }

        public RulesMinimumsAllocationJobCatEntity Update(RulesMinimumsAllocationJobCatEntity entity, ExceptionMessage message)
        {
            return _RulesMinimumsAllocationJobCatAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = entity.ContractVersionId, @pajc_rows_str = entity.RowString.ToDatabaseValue() }, message).Entity;
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public class BLRulesMinimumsAllocationJobCatHistory : IBLRulesMinimumsAllocationJobCatHistory
    {
        private readonly IRulesMinimumsAllocationJobCatHistoryListRepository _RulesMinimumsAllocationJobCatHistoryListRepo;

        public BLRulesMinimumsAllocationJobCatHistory(IRulesMinimumsAllocationJobCatHistoryListRepository RulesMinimumsAllocationJobCatHistoryListRepo)
        {
            _RulesMinimumsAllocationJobCatHistoryListRepo = RulesMinimumsAllocationJobCatHistoryListRepo;
        }

        public List<RulesMinimumsAllocationJobCatHistoryEntity> GetRecordList(RulesMinimumsAllocationJobCatHistoryEntity searchContext, ExceptionMessage message)
        {
            return _RulesMinimumsAllocationJobCatHistoryListRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pguild_stk_role_id = searchContext.GuildStakeholderRoleId }, message).EntityList;
        }
    }
    #endregion
}