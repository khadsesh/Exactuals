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
    #region Rules Contract Due Dates
    public class BLRulesContractDueDates : IBLRulesContractDueDates
    {
        private readonly IRulesContractDueDatesListRepository _RulesContractDueDatesListRepo;
        private readonly IRulesContractDueDatesDetailRepository _RulesContractDueDatesDetailRepo;
        private readonly IRulesContractDueDatesAUDRepository _RulesContractDueDatesAUDRepo;

        public BLRulesContractDueDates(IRulesContractDueDatesListRepository RulesContractDueDatesListRepo, IRulesContractDueDatesDetailRepository RulesContractDueDatesDetailRepo,
            IRulesContractDueDatesAUDRepository RulesContractDueDatesAUDRepo)
        {
            _RulesContractDueDatesListRepo = RulesContractDueDatesListRepo;
            _RulesContractDueDatesDetailRepo = RulesContractDueDatesDetailRepo;
            _RulesContractDueDatesAUDRepo = RulesContractDueDatesAUDRepo;
        }

        public List<RulesContractDueDatesEntity> GetRecordList(RulesContractDueDatesEntity searchContext, ExceptionMessage message)
        {
            return _RulesContractDueDatesListRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
        }

        public RulesContractDueDatesEntity GetRecordDetail(RulesContractDueDatesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RulesContractDueDatesEntity> RulesContractDueDatesDetailEntity = _RulesContractDueDatesDetailRepo.GetSPData(new { @Pcontract_version_due_date_id = searchContext.ContractVersionDueDateId }, message);
            return RulesContractDueDatesDetailEntity.EntityList != null ? RulesContractDueDatesDetailEntity.EntityList.FirstOrDefault() : null;
        }

        public void Add(RulesContractDueDatesEntity addEntity, ExceptionMessage message)
        {
            _RulesContractDueDatesAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public RulesContractDueDatesEntity Update(RulesContractDueDatesEntity updateEntity, ExceptionMessage message)
        {
            return _RulesContractDueDatesAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public RulesContractDueDatesEntity Delete(RulesContractDueDatesEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesContractDueDatesAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(RulesContractDueDatesEntity entity, char action)
        {
            return new
            {
                @Pcontract_version_due_date_id = entity.ContractVersionDueDateId,
                @Pcontract_version_id = entity.ContractVersionId,
                @Pr2m_group_cd = entity.R2mGroupCode.ToDatabaseValue(),
                @Prevenue_based_ind = entity.RevenueBasedIndicator == true ? 1 : 0,
                @Pusage_based_ind = entity.UsageBasedIndicator == true ? 1 : 0,
                @Pdays_due = entity.DaysDue,
                @Pdate_type_cd = entity.DateTypeCode,
                @Pcalc_freq_cd = entity.CalcFrequencyCode,
                @Paction = action
            };
        }
    }
    #endregion

    #region Rules Contract Pension Groups
    public class BLRulesContractPensionGroups : IBLRulesContractPensionGroups
    {
        private readonly IRulesContractPensionGroupsListRepository _RulesContractPensionGroupsListRepo;
        private readonly IRulesContractPensionGroupsDetailRepository _RulesContractPensionGroupsDetailRepo;
        private readonly IRulesContractPensionGroupsAUDRepository _RulesContractPensionGroupsAUDRepo;

        public BLRulesContractPensionGroups(IRulesContractPensionGroupsListRepository RulesContractPensionGroupsListRepo, IRulesContractPensionGroupsDetailRepository RulesContractPensionGroupsDetailRepo,
            IRulesContractPensionGroupsAUDRepository RulesContractPensionGroupsAUDRepo)
        {
            _RulesContractPensionGroupsListRepo = RulesContractPensionGroupsListRepo;
            _RulesContractPensionGroupsDetailRepo = RulesContractPensionGroupsDetailRepo;
            _RulesContractPensionGroupsAUDRepo = RulesContractPensionGroupsAUDRepo;
        }

        public List<RulesContractPensionGroupsGridModel> GetRecordList(RulesContractPensionGroupsEntity searchContext, ExceptionMessage message)
        {
            return _RulesContractPensionGroupsListRepo.GetSPData(new { @pguild_stk_role_id = searchContext.GuildStkRoleId }, message).EntityList;
        }

        public RulesContractPensionGroupsEntity GetRecordDetail(RulesContractPensionGroupsEntity searchContext, ExceptionMessage message)
        {
            RulesContractPensionGroupsEntity ModelData = new RulesContractPensionGroupsEntity();
            List<RulesContractPensionGroupsGridModel> RulesContractPensionGroupsDetailEntity = _RulesContractPensionGroupsDetailRepo.GetSPData(new { @pguild_stk_role_id = searchContext.GuildStkRoleId }, message).EntityList;
            ModelData.RulesContractPensionGroupsDetailEntity = RulesContractPensionGroupsDetailEntity;
            return ModelData;
        }

        public void Add(RulesContractPensionGroupsEntity addEntity, ExceptionMessage message)
        {
            _RulesContractPensionGroupsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public RulesContractPensionGroupsEntity Update(RulesContractPensionGroupsEntity updateEntity, ExceptionMessage message)
        {
            return _RulesContractPensionGroupsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public RulesContractPensionGroupsEntity Delete(RulesContractPensionGroupsEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesContractPensionGroupsAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(RulesContractPensionGroupsEntity entity, char action)
        {
            return new
            {
                @pguild_stk_role_id = entity.GuildStkRoleId,
                @ppengrp_rows_str = entity.PensionGroupRowString.ToDatabaseValue(),
            };
        }
    }
    #endregion

    #region Rules Contract Allocation
    public class BLRulesContractAllocation : IBLRulesContractAllocation
    {
        private readonly IRulesContractAllocationListRepository _RulesContractAllocationListRepo;
        private readonly IRulesContractAllocationDetailRepository _RulesContractAllocationDetailRepo;
        private readonly IRulesContractAllocationAUDRepository _RulesContractAllocationAUDRepo;

        public BLRulesContractAllocation(IRulesContractAllocationListRepository RulesContractAllocationListRepo, IRulesContractAllocationDetailRepository RulesContractAllocationDetailRepo,
            IRulesContractAllocationAUDRepository RulesContractAllocationAUDRepo)
        {
            _RulesContractAllocationListRepo = RulesContractAllocationListRepo;
            _RulesContractAllocationDetailRepo = RulesContractAllocationDetailRepo;
            _RulesContractAllocationAUDRepo = RulesContractAllocationAUDRepo;
        }

        public List<RulesContractAllocationEntity> GetRecordList(RulesContractAllocationEntity searchContext, ExceptionMessage message)
        {
            return _RulesContractAllocationListRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId }, message).EntityList;
        }

        public RulesContractAllocationEntity GetRecordDetail(RulesContractAllocationEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<RulesContractAllocationEntity> RulesContractAllocationDetailEntity = _RulesContractAllocationDetailRepo.GetSPData(new { @Pcontract_alloc_option_id = searchContext.ContractAllocationOptionId }, message);
            return RulesContractAllocationDetailEntity.EntityList != null ? RulesContractAllocationDetailEntity.EntityList.FirstOrDefault() : null;
        }

        public void Add(RulesContractAllocationEntity addEntity, ExceptionMessage message)
        {
            _RulesContractAllocationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public RulesContractAllocationEntity Update(RulesContractAllocationEntity updateEntity, ExceptionMessage message)
        {
            return _RulesContractAllocationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public RulesContractAllocationEntity Delete(RulesContractAllocationEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesContractAllocationAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(RulesContractAllocationEntity entity, char action)
        {
            return new
            {
                @Pcontract_alloc_option_id = entity.ContractAllocationOptionId,
                @Pcontract_version_id = entity.ContractVersionId,
                @Pmfm_cd = entity.MadeForMarketCode.ToDatabaseValue(),
                @Pproduct_type_cd = entity.ProductTypeCode,
                @Pproduct_length_cd = entity.ProductLengthCode,
                @Pbegin_release_dt = entity.BeginReleaseDate.ToDatabaseValue(),
                @Pend_release_dt = entity.EndReleaseDate.ToDatabaseValue(),
                @Pallocation_option_cd = entity.AllocationOptionCode,
                @Paction = action
            };
        }
    }
    #endregion

    #region Rules Contract Hierarchy
    public class BLRulesContractHierarchy : IBLRulesContractHierarchy
    {
        private readonly IRulesContractGuildDetailRepository _RulesContractGuildDetailRepo;
        private readonly IRulesContractGuildAUDRepository _RulesContractGuildAUDRepo;
        private readonly IRulesContractContractDetailRepository _RulesContractContractDetailRepo;
        private readonly IRulesContractContractAUDRepository _RulesContractContractAUDRepo;
        private readonly IRulesContractVersionDetailRepository _RulesContractVersionDetailRepo;
        private readonly IRulesContractVersionAUDRepository _RulesContractVersionAUDRepo;

        public BLRulesContractHierarchy(IRulesContractGuildDetailRepository RulesContractGuildDetailRepo, IRulesContractGuildAUDRepository RulesContractGuildAUDRepo,
            IRulesContractContractDetailRepository RulesContractContractDetailRepo, IRulesContractContractAUDRepository RulesContractContractAUDRepo,
            IRulesContractVersionDetailRepository RulesContractVersionDetailRepo, IRulesContractVersionAUDRepository RulesContractVersionAUDRepo)
        {
            _RulesContractGuildDetailRepo = RulesContractGuildDetailRepo;
            _RulesContractGuildAUDRepo = RulesContractGuildAUDRepo;
            _RulesContractContractDetailRepo = RulesContractContractDetailRepo;
            _RulesContractContractAUDRepo = RulesContractContractAUDRepo;
            _RulesContractVersionDetailRepo = RulesContractVersionDetailRepo;
            _RulesContractVersionAUDRepo = RulesContractVersionAUDRepo;
        }

        public RulesContractHierarchyEntity GetRecordDetail(RulesContractHierarchyEntity searchContext, ExceptionMessage message)
        {
            RulesContractHierarchyEntity ModelData = new RulesContractHierarchyEntity();
            switch (searchContext.NodeType)
            {
                case "GLD":
                    MainViewModel<RulesContractGuildEntity> RulesContractGuildDetailEntity = _RulesContractGuildDetailRepo.GetSPData(new { @Pguild_stk_role_id = searchContext.GuildStkRoleId }, message);
                    ModelData.RulesContractGuildEntity = RulesContractGuildDetailEntity.EntityList != null ? RulesContractGuildDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CON":
                    MainViewModel<RulesContractContractEntity> RulesContractContractCONEntity = _RulesContractContractDetailRepo.GetSPData(new
                    {
                        @Pcontract_id = searchContext.NodeId1,
                        @Pguild_stk_role_id = searchContext.GuildStkRoleId,
                        @Pmode = searchContext.Mode
                    }, message);
                    ModelData.RulesContractContractEntity = RulesContractContractCONEntity.EntityList != null ? RulesContractContractCONEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<RulesContractContractEntity> RulesContractContractEntity = _RulesContractContractDetailRepo.GetSPData(new
                    {
                        @Pcontract_id = searchContext.NodeId1,
                        @Pguild_stk_role_id = searchContext.GuildStkRoleId,
                        @Pmode = searchContext.Mode
                    }, message);
                    ModelData.RulesContractContractEntity = RulesContractContractEntity.EntityList != null ? RulesContractContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONTGLD":
                    MainViewModel<RulesContractVersionEntity> RulesContractVersionCONTGLDEntity = _RulesContractVersionDetailRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId, }, message);
                    ModelData.RulesContractVersionEntity = RulesContractVersionCONTGLDEntity.EntityList != null ? RulesContractVersionCONTGLDEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONTNM":
                    MainViewModel<RulesContractVersionEntity> RulesContractVersionCONTNMEntity = _RulesContractVersionDetailRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId, }, message);
                    ModelData.RulesContractVersionEntity = RulesContractVersionCONTNMEntity.EntityList != null ? RulesContractVersionCONTNMEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONTVER":
                    MainViewModel<RulesContractVersionEntity> RulesContractVersionEntity = _RulesContractVersionDetailRepo.GetSPData(new { @Pcontract_version_id = searchContext.ContractVersionId, }, message);
                    ModelData.RulesContractVersionEntity = RulesContractVersionEntity.EntityList != null ? RulesContractVersionEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(RulesContractHierarchyEntity addEntity, ExceptionMessage message)
        {
            switch (addEntity.NodeType)
            {
                case "GLD":
                    _RulesContractGuildAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
                    break;
                case "CON":
                    _RulesContractContractAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @newcont_id = addEntity.RulesContractContractEntity.NewContractId }, message);
                    break;
                case "CONT":
                    _RulesContractContractAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @newcont_id = addEntity.RulesContractContractEntity.NewContractId }, message);
                    break;
                case "CONTGLD":
                    _RulesContractVersionAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @newcont_version_id = addEntity.RulesContractVersionEntity.NewContractVersionId }, message);
                    break;
                case "CONTNM":
                    _RulesContractVersionAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @newcont_version_id = addEntity.RulesContractVersionEntity.NewContractVersionId }, message);
                    break;
                case "CONTVER":
                    _RulesContractVersionAUDRepo.GetSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), new { @newcont_version_id = addEntity.RulesContractVersionEntity.NewContractVersionId }, message);
                    break;
                default:
                    break;
            }
        }

        public RulesContractHierarchyEntity Update(RulesContractHierarchyEntity updateEntity, ExceptionMessage message)
        {
            RulesContractHierarchyEntity ModelData = new RulesContractHierarchyEntity();
            switch (updateEntity.NodeType)
            {
                case "GLD":
                    MainViewModel<RulesContractGuildEntity> RulesContractGuildEntity = _RulesContractGuildAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message);
                    ModelData.RulesContractGuildEntity = RulesContractGuildEntity.EntityList != null ? RulesContractGuildEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<RulesContractContractEntity> RulesContractContractEntity = _RulesContractContractAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @newcont_id = updateEntity.RulesContractContractEntity.NewContractId }, message);
                    ModelData.RulesContractContractEntity = RulesContractContractEntity.EntityList != null ? RulesContractContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONTVER":
                    MainViewModel<RulesContractVersionEntity> RulesContractVersionEntity = _RulesContractVersionAUDRepo.GetSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), new { @newcont_version_id = updateEntity.RulesContractVersionEntity.NewContractVersionId }, message);
                    ModelData.RulesContractVersionEntity = RulesContractVersionEntity.EntityList != null ? RulesContractVersionEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public RulesContractHierarchyEntity Delete(RulesContractHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            RulesContractHierarchyEntity ModelData = new RulesContractHierarchyEntity();
            switch (deleteEntity.NodeType)
            {
                case "GLD":
                    MainViewModel<RulesContractGuildEntity> RulesContractGuildEntity = _RulesContractGuildAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message);
                    ModelData.RulesContractGuildEntity = RulesContractGuildEntity.EntityList != null ? RulesContractGuildEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONT":
                    MainViewModel<RulesContractContractEntity> RulesContractContractEntity = _RulesContractContractAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @newcont_id = deleteEntity.RulesContractContractEntity.NewContractId }, message);
                    ModelData.RulesContractContractEntity = RulesContractContractEntity.EntityList != null ? RulesContractContractEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "CONTVER":
                    MainViewModel<RulesContractVersionEntity> RulesContractVersionEntity = _RulesContractVersionAUDRepo.GetSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), new { @newcont_version_id = deleteEntity.RulesContractVersionEntity.NewContractVersionId }, message);
                    ModelData.RulesContractVersionEntity = RulesContractVersionEntity.EntityList != null ? RulesContractVersionEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(RulesContractHierarchyEntity entity, char action)
        {
            object objparams = new object();
            switch (entity.NodeType)
            {
                case "GLD":
                    objparams = new
                    {
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Preporting_name = entity.RulesContractGuildEntity.ReportingName.ToDatabaseValue(),
                        @Pguild_eff_dt = entity.RulesContractGuildEntity.GuildEffectiveDate.ToDatabaseValue(),
                        @Ppymt_min_threshold_amt = entity.RulesContractGuildEntity.PymtMinThresholdAmount,
                        @Ptest_pymt_cd = entity.RulesContractGuildEntity.TestPymtCode,
                        @Pcomment = entity.RulesContractGuildEntity.Comment.ToDatabaseValue(),
                        @paction = action
                    };
                    break;
                case "CON":
                    objparams = new
                    {
                        @Pcontract_id = entity.NodeId1,
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Pcontract_eff_dt = entity.RulesContractContractEntity.EffectiveDate.ToDatabaseValue(),
                        @Pcontract_exp_dt = entity.RulesContractContractEntity.ExpirationDate.ToDatabaseValue(),
                        @Pcomment = entity.RulesContractContractEntity.Comment.ToDatabaseValue(),
                        @PAction = action
                    };
                    break;
                case "CONT":
                    objparams = new
                    {
                        @Pcontract_id = entity.NodeId1,
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Pcontract_eff_dt = entity.RulesContractContractEntity.EffectiveDate.ToDatabaseValue(),
                        @Pcontract_exp_dt = entity.RulesContractContractEntity.ExpirationDate.ToDatabaseValue(),
                        @Pcomment = entity.RulesContractContractEntity.Comment.ToDatabaseValue(),
                        @PAction = action
                    };
                    break;
                case "CONTGLD":
                    objparams = new
                    {
                        @Pcontract_version_id = entity.ContractVersionId,
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Pversion_name = entity.RulesContractVersionEntity.VersionName.ToDatabaseValue(),
                        @Pversion_name_id = entity.RulesContractVersionEntity.VersionNameId,
                        @Pversion_eff_dt = entity.RulesContractVersionEntity.EffectiveDate.ToDatabaseValue(),
                        @Pversion_exp_dt = entity.RulesContractVersionEntity.ExpirationDate.ToDatabaseValue(),
                        @Pair_release_eff_dt = entity.RulesContractVersionEntity.AirReleaseEffDate.ToDatabaseValue(),
                        @Pcopy_contract_version_id = entity.RulesContractVersionEntity.CopyContractVersionId,
                        @Pexclude_minimum = entity.RulesContractVersionEntity.ExcludeMinimum == true ? 1 : 0,
                        @Pcomment = entity.RulesContractVersionEntity.Comment.ToDatabaseValue(),
                        @Pcontract_id = entity.NodeId1,
                        @Pbasic_guild_ind = entity.RulesContractVersionEntity.BasicGuildIndicator == true ? 1 : 0,
                        @Pair_release_exp_dt = entity.RulesContractVersionEntity.AirReleaseExpDate.ToDatabaseValue(),
                        @Pparent_contract_version_id = entity.RulesContractVersionEntity.ParentContractVersionId,
                        @Pmin_ceiling_ratio = entity.RulesContractVersionEntity.MinCeilingRatio.ToDatabaseValue(),
                        @Pallocation_option_cd = entity.RulesContractVersionEntity.AllocationOptionCode,
                        @Ppension_ceiling_ratio_ind = entity.RulesContractVersionEntity.PensionCeilingRatioIndicator.ToDatabaseValue(),
                        @Ppension_ceiling_base_cd = entity.RulesContractVersionEntity.PensionCeilingBaseCode,
                        @PAction = action
                    };
                    break;
                case "CONTNM":
                    objparams = new
                    {
                        @Pcontract_version_id = entity.ContractVersionId,
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Pversion_name = entity.RulesContractVersionEntity.VersionName.ToDatabaseValue(),
                        @Pversion_name_id = entity.RulesContractVersionEntity.VersionNameId,
                        @Pversion_eff_dt = entity.RulesContractVersionEntity.EffectiveDate.ToDatabaseValue(),
                        @Pversion_exp_dt = entity.RulesContractVersionEntity.ExpirationDate.ToDatabaseValue(),
                        @Pair_release_eff_dt = entity.RulesContractVersionEntity.AirReleaseEffDate.ToDatabaseValue(),
                        @Pcopy_contract_version_id = entity.RulesContractVersionEntity.CopyContractVersionId,
                        @Pexclude_minimum = entity.RulesContractVersionEntity.ExcludeMinimum == true ? 1 : 0,
                        @Pcomment = entity.RulesContractVersionEntity.Comment.ToDatabaseValue(),
                        @Pcontract_id = entity.NodeId1,
                        @Pbasic_guild_ind = entity.RulesContractVersionEntity.BasicGuildIndicator == true ? 1 : 0,
                        @Pair_release_exp_dt = entity.RulesContractVersionEntity.AirReleaseExpDate.ToDatabaseValue(),
                        @Pparent_contract_version_id = entity.RulesContractVersionEntity.ParentContractVersionId,
                        @Pmin_ceiling_ratio = entity.RulesContractVersionEntity.MinCeilingRatio.ToDatabaseValue(),
                        @Pallocation_option_cd = entity.RulesContractVersionEntity.AllocationOptionCode,
                        @Ppension_ceiling_ratio_ind = entity.RulesContractVersionEntity.PensionCeilingRatioIndicator.ToDatabaseValue(),
                        @Ppension_ceiling_base_cd = entity.RulesContractVersionEntity.PensionCeilingBaseCode,
                        @PAction = action
                    };
                    break;
                case "CONTVER":
                    objparams = new
                    {
                        @Pcontract_version_id = entity.ContractVersionId,
                        @Pguild_stk_role_id = entity.GuildStkRoleId,
                        @Pversion_name = entity.RulesContractVersionEntity.VersionName.ToDatabaseValue(),
                        @Pversion_name_id = entity.RulesContractVersionEntity.VersionNameId,
                        @Pversion_eff_dt = entity.RulesContractVersionEntity.EffectiveDate.ToDatabaseValue(),
                        @Pversion_exp_dt = entity.RulesContractVersionEntity.ExpirationDate.ToDatabaseValue(),
                        @Pair_release_eff_dt = entity.RulesContractVersionEntity.AirReleaseEffDate.ToDatabaseValue(),
                        @Pcopy_contract_version_id = entity.RulesContractVersionEntity.CopyContractVersionId,
                        @Pexclude_minimum = entity.RulesContractVersionEntity.ExcludeMinimum == true ? 1 : 0,
                        @Pcomment = entity.RulesContractVersionEntity.Comment.ToDatabaseValue(),
                        @Pcontract_id = entity.NodeId1,
                        @Pbasic_guild_ind = entity.RulesContractVersionEntity.BasicGuildIndicator == true ? 1 : 0,
                        @Pair_release_exp_dt = entity.RulesContractVersionEntity.AirReleaseExpDate.ToDatabaseValue(),
                        @Pparent_contract_version_id = entity.RulesContractVersionEntity.ParentContractVersionId,
                        @Pmin_ceiling_ratio = entity.RulesContractVersionEntity.MinCeilingRatio.ToDatabaseValue(),
                        @Pallocation_option_cd = entity.RulesContractVersionEntity.AllocationOptionCode,
                        @Ppension_ceiling_ratio_ind = entity.RulesContractVersionEntity.PensionCeilingRatioIndicator.ToDatabaseValue(),
                        @Ppension_ceiling_base_cd = entity.RulesContractVersionEntity.PensionCeilingBaseCode,
                        @PAction = action
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }
    }
    #endregion
}