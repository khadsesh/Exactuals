using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Rules Pension Percent
    public class BLRulesPensionPercent : IBLRulesPensionPercent
    {
        private readonly IRulesPensionPercentRepository _RulesPensionPercentRepo;
        private readonly IRulesPensionPercentAUDRepository _RulesPensionPercentAUDRepo;
        private readonly IRulesPensionPercentHistoryRepository _RulesPensionPercentHistoryRepo;

        public BLRulesPensionPercent(IRulesPensionPercentRepository RulesPensionPercentRepo,
            IRulesPensionPercentAUDRepository RulesPensionPercentAUDRepo, IRulesPensionPercentHistoryRepository RulesPensionPercentHistoryRepo)
        {
            _RulesPensionPercentRepo = RulesPensionPercentRepo;
            _RulesPensionPercentAUDRepo = RulesPensionPercentAUDRepo;
            _RulesPensionPercentHistoryRepo = RulesPensionPercentHistoryRepo;
        }

        public List<RulesPensionPercentList> GetRecordList(RulesPensionPercentEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Mode == "History")
                return _RulesPensionPercentHistoryRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message, true).EntityList;
            else
                return _RulesPensionPercentRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, false, message, true).EntityList;
        }

        public RulesPensionPercentEntity GetRecordDetail(RulesPensionPercentEntity searchContext, ExceptionMessage message)
        {
            RulesPensionPercentEntity ModelData = new RulesPensionPercentEntity();
            ModelData.RulesPensionPercentDetailEntity = new List<RulesPensionPercentList>();
            List<RulesPensionPercentList> RulesPensionPercentDetailList = _RulesPensionPercentRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
            ModelData.RulesPensionPercentDetailEntity = RulesPensionPercentDetailList;
            return ModelData;
        }

        public RulesPensionPercentEntity Update(RulesPensionPercentEntity entity, ExceptionMessage message)
        {
            return _RulesPensionPercentAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = entity.ContractVersionId, @pmin_rows_str = entity.PensionRowsString.ToDatabaseValue() }, message).Entity;
        }
    }
    #endregion

    #region Rules Pension Ceiling
    public class BLRulesPensionCeiling : IBLRulesPensionCeiling
    {
        private readonly IRulesPensionCeilingRepository _RulesPensionCeilingRepo;
        private readonly IRulesPensionCeilingAUDRepository _RulesPensionCeilingAUDRepo;
        private readonly IRulesPensionCeilingHistoryRepository _RulesPensionCeilingHistoryRepo;

        public BLRulesPensionCeiling(IRulesPensionCeilingRepository RulesPensionCeilingRepo,
            IRulesPensionCeilingAUDRepository RulesPensionCeilingAUDRepo, IRulesPensionCeilingHistoryRepository RulesPensionCeilingHistoryRepo)
        {
            _RulesPensionCeilingRepo = RulesPensionCeilingRepo;
            _RulesPensionCeilingAUDRepo = RulesPensionCeilingAUDRepo;
            _RulesPensionCeilingHistoryRepo = RulesPensionCeilingHistoryRepo;
        }

        public List<RulesPensionCeilingList> GetRecordList(RulesPensionCeilingEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Mode == "History")
                return _RulesPensionCeilingHistoryRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
            else
                return _RulesPensionCeilingRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 0 }, message).EntityList;
        }

        public RulesPensionCeilingEntity GetRecordDetail(RulesPensionCeilingEntity searchContext, ExceptionMessage message)
        {
            RulesPensionCeilingEntity ModelData = new RulesPensionCeilingEntity();
            ModelData.RulesPensionCeilingDetailEntity = new List<RulesPensionCeilingList>();
            List<RulesPensionCeilingList> RulesPensionCeilingDetailList = _RulesPensionCeilingRepo.GetSPData(new { @pcontract_version_id = searchContext.ContractVersionId, @pdetail_mode = 1 }, false, message, true).EntityList;
            ModelData.RulesPensionCeilingDetailEntity = RulesPensionCeilingDetailList;
            return ModelData;
        }

        public RulesPensionCeilingEntity Update(RulesPensionCeilingEntity entity, ExceptionMessage message)
        {
            return _RulesPensionCeilingAUDRepo.SaveUpdateDeleteSPData(new { @pcontract_version_id = entity.ContractVersionId, @pWGA_ind = entity.WGAIndicator, @prows_str = entity.PensionRowsString.ToDatabaseValue() }, message).Entity;
        }
    }
    #endregion

    #region Rules Pension Code
    public class BLRulesPensionCodes : IBLRulesPensionCodes
    {
        private readonly IRulesPensionCodesRepository _RulesPensionCodesRepo;
        private readonly IRulesPensionCodesDetailRepository _RulesPensionCodesDetailRepo;
        private readonly IRulesPensionCodesAUDRepository _RulesPensionCodesAUDRepo;

        public BLRulesPensionCodes(IRulesPensionCodesRepository RulesPensionCodesRepo, IRulesPensionCodesDetailRepository RulesPensionCodesDetailRepo,
            IRulesPensionCodesAUDRepository RulesPensionCodesAUDRepo)
        {
            _RulesPensionCodesRepo = RulesPensionCodesRepo;
            _RulesPensionCodesDetailRepo = RulesPensionCodesDetailRepo;
            _RulesPensionCodesAUDRepo = RulesPensionCodesAUDRepo;
        }

        public List<RulesPensionCodesEntity> GetRecordList(RulesPensionCodesEntity searchContext, ExceptionMessage message)
        {
            return _RulesPensionCodesRepo.GetSPData(new { @pguild_stk_role_id = searchContext.GuildStakeholderRoleId }, false, message, true).EntityList;
        }

        public RulesPensionCodesEntity GetRecordDetail(RulesPensionCodesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RulesPensionCodesEntity> ModelData = _RulesPensionCodesDetailRepo.GetSPData(new { @pguild_stk_role_id = searchContext.GuildStakeholderRoleId, @pension_code = searchContext.PensionCode }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(RulesPensionCodesEntity addEntity, ExceptionMessage message)
        {
            _RulesPensionCodesAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), false, message);
        }

        public RulesPensionCodesEntity Update(RulesPensionCodesEntity updateEntity, ExceptionMessage message)
        {
            return _RulesPensionCodesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public RulesPensionCodesEntity Delete(RulesPensionCodesEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesPensionCodesAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetParams(RulesPensionCodesEntity entity, char action)
        {
            return new
            {
                @pguild_stk_role_id = entity.GuildStakeholderRoleId,
                @pension_code = entity.PensionCode.ToDatabaseValue(),
                @occupation_code = entity.OccupationCode.ToDatabaseValue(),
                @pension_percent = entity.PensionPercent,
                @paction = action
            };
        }
    }
    #endregion
}
