using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLStmtWizardAssignTemplates : IBLStmtWizardAssignTemplates
    {
        private readonly IStmtWizardAssignTemplateRepository _StmtWizardAssignTemplateRepo;
        private readonly IStmtWizardAssignTemplateCloneRepository _StmtWizardAssignTemplateCloneRepo;
        private readonly IStmtWizardAssignTemplateAUDRepository _StmtWizardAssignTemplateAUDRepo;
        private readonly IStmtWizardTVAssignTemplateRepository _StmtWizardTVAssignTemplateRepo;
        private readonly IStmtWizardTVAssignTemplateCloneRepository _StmtWizardTVAssignTemplateCloneRepo;
        private readonly IStmtWizardTVAssignTemplateAUDRepository _StmtWizardTVAssignTemplateAUDRepo;

        public BLStmtWizardAssignTemplates(
            IStmtWizardAssignTemplateRepository StmtWizardAssignTemplateRepo,
            IStmtWizardAssignTemplateCloneRepository StmtWizardAssignTemplateCloneRepo,
            IStmtWizardAssignTemplateAUDRepository StmtWizardAssignTemplateAUDRepo,
            IStmtWizardTVAssignTemplateRepository StmtWizardTVAssignTemplateRepo,
            IStmtWizardTVAssignTemplateCloneRepository StmtWizardTVAssignTemplateCloneRepo,
            IStmtWizardTVAssignTemplateAUDRepository StmtWizardTVAssignTemplateAUDRepo
            )
        {
            _StmtWizardAssignTemplateRepo = StmtWizardAssignTemplateRepo;
            _StmtWizardAssignTemplateCloneRepo = StmtWizardAssignTemplateCloneRepo;
            _StmtWizardAssignTemplateAUDRepo = StmtWizardAssignTemplateAUDRepo;
            _StmtWizardTVAssignTemplateRepo = StmtWizardTVAssignTemplateRepo;
            _StmtWizardTVAssignTemplateCloneRepo = StmtWizardTVAssignTemplateCloneRepo;
            _StmtWizardTVAssignTemplateAUDRepo = StmtWizardTVAssignTemplateAUDRepo;
        }

        public StmtWizardAssignTemplatesEntity Update(StmtWizardAssignTemplatesEntity updatedEntity, ExceptionMessage message)
        {
            StmtWizardAssignTemplatesEntity ModelData = new StmtWizardAssignTemplatesEntity();
            if (updatedEntity.WizardType == "TV")
            {
                MainViewModel<StmtWizardTVAssignTemplatesEntity> StmtWizardTVAssignTemplatesEntity = _StmtWizardTVAssignTemplateAUDRepo.GetSPData(SetParams(updatedEntity), true, message);
                ModelData.StmtWizardTVAssignTemplatesEntity = StmtWizardTVAssignTemplatesEntity.EntityList != null ? StmtWizardTVAssignTemplatesEntity.EntityList.FirstOrDefault() : null;
                return ModelData;
            }
            else
                return _StmtWizardAssignTemplateAUDRepo.GetSPData(SetParams(updatedEntity), true, message).Entity;
        }

        public StmtWizardAssignTemplatesEntity GetCloneWizardId(StmtWizardAssignTemplatesEntity entity, ExceptionMessage message)
        {
            if (entity.WizardType == "TV")
            {
                MainViewModel<StmtWizardAssignTemplatesEntity> StmtWizardTVAssignTemplatesEntity = _StmtWizardTVAssignTemplateCloneRepo.GetSPData(new { @Pcont_id = entity.ContractId }, true, message, true);
                return StmtWizardTVAssignTemplatesEntity.EntityList != null ? StmtWizardTVAssignTemplatesEntity.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<StmtWizardAssignTemplatesEntity> StmtWizardAssignTemplatesEntity = _StmtWizardAssignTemplateCloneRepo.GetSPData(new { @Pcont_id = entity.ContractId }, true, message, true);
                return StmtWizardAssignTemplatesEntity.EntityList != null ? StmtWizardAssignTemplatesEntity.EntityList.FirstOrDefault() : null;
            }
        }

        public StmtWizardAssignTemplatesEntity GetRecordDetail(StmtWizardAssignTemplatesEntity searchContext, ExceptionMessage message)
        {
            StmtWizardAssignTemplatesEntity ModelData = new StmtWizardAssignTemplatesEntity();
            if (searchContext.WizardType == "TV")
            {
                MainViewModel<StmtWizardTVAssignTemplatesEntity> StmtWizardTVAssignTemplatesEntity = _StmtWizardTVAssignTemplateRepo.GetSPData(new { @Pwiz_id = searchContext.WizardId }, true, message, true);
                ModelData.StmtWizardTVAssignTemplatesEntity = StmtWizardTVAssignTemplatesEntity.EntityList != null ? StmtWizardTVAssignTemplatesEntity.EntityList.FirstOrDefault() : null;
                return ModelData;
            }
            else
            {
                MainViewModel<StmtWizardAssignTemplatesEntity> StmtWizardAssignTemplatesEntity = _StmtWizardAssignTemplateRepo.GetSPData(new { @Pwiz_id = searchContext.WizardId }, true, message, true);
                return StmtWizardAssignTemplatesEntity.EntityList != null ? StmtWizardAssignTemplatesEntity.EntityList.FirstOrDefault() : null;
            }
        }

        private object SetParams(StmtWizardAssignTemplatesEntity updatedEntity)
        {
            if (updatedEntity.WizardType == "TV")
            {
                return new
                {
                    @Pwizard_id = updatedEntity.WizardId,
                    @Pcontract_id = updatedEntity.ContractId,
                    @Ptv_option_cd = updatedEntity.StmtWizardTVAssignTemplatesEntity.TVOptionCode,
                    @Ptv_series_template_id = updatedEntity.StmtWizardTVAssignTemplatesEntity.TVSeriesTemplateId,
                    @Pstmt_desc = updatedEntity.StatementDesc,
                    @Pnbr_of_summary_stmts = updatedEntity.StmtWizardTVAssignTemplatesEntity.NumberOfSummaryStmts,
                    @Ptv_summary_template_id = updatedEntity.StmtWizardTVAssignTemplatesEntity.TVSummaryTemplateId,
                    @Pnbr_of_season_stmts = updatedEntity.StmtWizardTVAssignTemplatesEntity.NumberOfSeasonStmts,
                    @Ptv_season_template_id = updatedEntity.StmtWizardTVAssignTemplatesEntity.TVSeasonTemplateId,
                    @Pfee_template_id = updatedEntity.StmtWizardTVAssignTemplatesEntity.FeeTemplateId,
                    @Pdel_all_ind = updatedEntity.DeleteAllIndicator,
                };
            }
            else
                return new
                {
                    @Pwizard_id = updatedEntity.WizardId,
                    @Pcontract_id = updatedEntity.ContractId,
                    @Pgross_template_id = updatedEntity.GrossTemplateId,
                    @PBgross_template_id = updatedEntity.BreakEvenGrossTemplateId,
                    @Pfee_template_id = updatedEntity.FeeTemplateId,
                    @Pnet_template_id = updatedEntity.NetTemplateId,
                    @PBnet_fixed_template_id = updatedEntity.BreakEvenNetFixedTemplateId,
                    @PBnet_rolling_template_id = updatedEntity.BreakEvenNetRollingTemplateId,
                    @Pdel_all_ind = updatedEntity.DeleteAllIndicator,
                    @Pstmt_desc = updatedEntity.StatementDesc,
                    @Pnbr_of_brk = updatedEntity.NumberOfBreak
                };
        }
    }

    public class BLStmtWizardGrossStmtTerms : IBLStmtWizardGrossStmtTerms
    {
        private readonly IStmtWizardGrossStmtTermsRepository _GrossStatementTermsRepo;
        private readonly IStmtWizardGrossStmtTermsDetailRepository _GrossStatementTermsDetailRepo;
        private readonly IStmtWizardGrossStmtTermsAUDRepository _GrossStatementTermsAUDRepo;
        private readonly IStmtWizardTVDefineStmtRepository _TVDefineStmtRepo;
        private readonly IStmtWizardTVDefineStmtDetailRepository _TVDefineStmtDetailRepo;
        private readonly IStmtWizardTVDefineStmtAUDRepository _TVDefineStmtAUDRepo;

        public BLStmtWizardGrossStmtTerms
            (
            IStmtWizardGrossStmtTermsRepository GrossStatementTermsRepo,
            IStmtWizardGrossStmtTermsDetailRepository GrossStatementTermsDetailRepo,
            IStmtWizardGrossStmtTermsAUDRepository GrossStatementTermsAUDRepo,
            IStmtWizardTVDefineStmtRepository TVDefineStmtRepo,
            IStmtWizardTVDefineStmtDetailRepository TVDefineStmtDetailRepo,
            IStmtWizardTVDefineStmtAUDRepository TVDefineStmtAUDRepo
            )
        {
            _GrossStatementTermsRepo = GrossStatementTermsRepo;
            _GrossStatementTermsDetailRepo = GrossStatementTermsDetailRepo;
            _GrossStatementTermsAUDRepo = GrossStatementTermsAUDRepo;
            _TVDefineStmtRepo = TVDefineStmtRepo;
            _TVDefineStmtDetailRepo = TVDefineStmtDetailRepo;
            _TVDefineStmtAUDRepo = TVDefineStmtAUDRepo;
        }

        public List<StmtWizardGrossStmtTermsEntity> GetRecordList(StmtWizardGrossStmtTermsEntity grossStatementTermsEntity, ExceptionMessage message)
        {
            if (grossStatementTermsEntity.WizardType == "TV")
                return _TVDefineStmtRepo.GetSPData(new { @Pwizard_tv_stmt_id = grossStatementTermsEntity.WizardTVStmtId }, true, message, true).EntityList;
            else
                return _GrossStatementTermsRepo.GetSPData(new { @Pwiz_id = grossStatementTermsEntity.WizardId }, true, message, true).EntityList;
        }

        public StmtWizardGrossStmtTermsEntity GetRecordDetail(StmtWizardGrossStmtTermsEntity grossStatementTermsEntity, ExceptionMessage message)
        {
            if (grossStatementTermsEntity.WizardType == "TV")
            {
                MainViewModel<StmtWizardGrossStmtTermsEntity> ModelData = _TVDefineStmtDetailRepo.GetSPData(new { @Pwizard_TV_terms_id = grossStatementTermsEntity.WizardTVTermsId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<StmtWizardGrossStmtTermsEntity> ModelData = _GrossStatementTermsDetailRepo.GetSPData(new { @Pgross_id = grossStatementTermsEntity.GrossNetId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public StmtWizardGrossStmtTermsEntity Update(StmtWizardGrossStmtTermsEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.WizardType == "TV")
            {
                return _TVDefineStmtAUDRepo.SaveUpdateDeleteSPData(new
                {
                    @Pwizard_TV_terms_id = updateEntity.WizardTVTermsId,
                    @Pitem_exclude_ind = updateEntity.ItemExcludeIndicator == false ? 0 : 1,
                    @Pminmax_flag_amt = updateEntity.MinmaxFlatAmmount,
                    @Pminmax_pct = updateEntity.MinmaxPct,
                    @Pminmax_item_cd = updateEntity.MinmaxItemCode,
                    @Prate = updateEntity.MinmaxRate
                }, true, message).Entity;
            }
            else
            {
                return _GrossStatementTermsAUDRepo.SaveUpdateDeleteSPData(new
                {
                    @Pgross_id = updateEntity.GrossNetId,
                    @Pitem_exclude_ind = updateEntity.ItemExcludeIndicator == false ? 0 : 1,
                    @Pminmax_flag_amt = updateEntity.MinmaxFlatAmmount,
                    @Pminmax_pct = updateEntity.MinmaxPct,
                    @Pminmax_item_cd = updateEntity.MinmaxItemCode,
                    @Pminmax_rate = updateEntity.MinmaxRate
                }, true, message).Entity;
            }
        }
    }

    public class BLStmtWizardNetStmtTerms : IBLStmtWizardNetStmtTerms
    {
        private readonly IStmtWizardNetStmtTermsRepository _NetStatementTermsRepo;
        private readonly IStmtWizardNetStmtTermsDetailRepository _NetStatementTermsDetailRepo;
        private readonly IStmtWizardNetStmtTermsAUDRepository _NetStatementTermsAUDRepo;
        public BLStmtWizardNetStmtTerms
            (
            IStmtWizardNetStmtTermsRepository NetStatementTermsRepo,
            IStmtWizardNetStmtTermsDetailRepository NetStatementTermsDetailRepo,
            IStmtWizardNetStmtTermsAUDRepository NetStatementTermsAUDRepo
            )
        {
            _NetStatementTermsRepo = NetStatementTermsRepo;
            _NetStatementTermsDetailRepo = NetStatementTermsDetailRepo;
            _NetStatementTermsAUDRepo = NetStatementTermsAUDRepo;
        }

        public StmtWizardNetStmtTermsEntity GetRecordDetail(StmtWizardNetStmtTermsEntity netStatementTermsEntity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardNetStmtTermsEntity> ModelData = _NetStatementTermsDetailRepo.GetSPData(new
            {
                @Pnet_id = netStatementTermsEntity.GrossNetId,
            }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<StmtWizardNetStmtTermsEntity> GetRecordList(StmtWizardNetStmtTermsEntity netStatementTermsEntity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardNetStmtTermsEntity> ModelData = _NetStatementTermsRepo.GetSPData(new
            {
                @Pwiz_id = netStatementTermsEntity.WizardId,
                @Pbrk_fixed_ind = netStatementTermsEntity.BrakeFixedIndicator
            }, true, message, true);
            return ModelData.EntityList;
        }

        public StmtWizardNetStmtTermsEntity Update(StmtWizardNetStmtTermsEntity updatedEntity, ExceptionMessage message)
        {
            return _NetStatementTermsAUDRepo.SaveUpdateDeleteSPData(SetParams(updatedEntity), true, message).Entity;
        }

        private object SetParams(StmtWizardNetStmtTermsEntity updatedEntity)
        {
            return new
            {
                @Pnet_id = updatedEntity.GrossNetId,
                @Pitem_exclude_ind = updatedEntity.ItemExcludeIndicator == false ? 0 : 1,
                @Pminmax_flag_amt = updatedEntity.MinmaxFlatAmmount,
                @Pminmax_pct = updatedEntity.MinmaxPct,
                @Pminmax_item_cd = updatedEntity.MinmaxItemCode,
                @Pminmax_rate = updatedEntity.MinmaxRate
            };
        }
    }

    public class BLStmtWizardRoyaltyRateOverride : IBLStmtWizardRoyaltyRateOverride
    {
        private readonly IStmtWizardRoyaltyRateOverrideRepository _RoyaltyRateOverrideRepo;
        private readonly IStmtWizardRoyaltyRateOverrideDetailRepository _RoyaltyRateOverrideDetailRepo;
        private readonly IStmtWizardRoyaltyRateOverrideAUDRepository _RoyaltyRateOverrideAUDRepo;
        private readonly IStmtWizardRoyaltyRateOverrideWizardRepository _RoyaltyRateOverrideWizardRepo;
        private readonly IStmtWizardRoyaltyRateOverrideWizardAUDRepository _RoyaltyRateOverrideWizardAUDRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideRepository _TVRoyaltyRateOverrideRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideDetailRepository _TVRoyaltyRateOverrideDetailRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideAUDRepository _TVRoyaltyRateOverrideAUDRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideWizardRepository _TVRoyaltyRateOverrideWizardRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideWizardAUDRepository _TVRoyaltyRateOverrideWizardAUDRepo;
        private readonly IStmtWizardTVRoyaltyRateOverrideStmtIdRepository _TVRoyaltyRateOverrideStmtIdRepo;

        public BLStmtWizardRoyaltyRateOverride(
        IStmtWizardRoyaltyRateOverrideRepository RoyaltyRateOverrideRepo,
        IStmtWizardRoyaltyRateOverrideDetailRepository RoyaltyRateOverrideDetailRepo,
        IStmtWizardRoyaltyRateOverrideAUDRepository RoyaltyRateOverrideAUDRepo,
        IStmtWizardRoyaltyRateOverrideWizardRepository RoyaltyRateOverrideWizardRepo,
        IStmtWizardRoyaltyRateOverrideWizardAUDRepository RoyaltyRateOverrideWizardAUDRepo,
        IStmtWizardTVRoyaltyRateOverrideRepository TVRoyaltyRateOverrideRepo,
         IStmtWizardTVRoyaltyRateOverrideDetailRepository TVRoyaltyRateOverrideDetailRepo,
         IStmtWizardTVRoyaltyRateOverrideAUDRepository TVRoyaltyRateOverrideAUDRepo,
         IStmtWizardTVRoyaltyRateOverrideWizardRepository TVRoyaltyRateOverrideWizardRepo,
         IStmtWizardTVRoyaltyRateOverrideWizardAUDRepository TVRoyaltyRateOverrideWizardAUDRepo,
         IStmtWizardTVRoyaltyRateOverrideStmtIdRepository TVRoyaltyRateOverrideStmtIdRepo
        )
        {
            _RoyaltyRateOverrideRepo = RoyaltyRateOverrideRepo;
            _RoyaltyRateOverrideDetailRepo = RoyaltyRateOverrideDetailRepo;
            _RoyaltyRateOverrideAUDRepo = RoyaltyRateOverrideAUDRepo;
            _RoyaltyRateOverrideWizardRepo = RoyaltyRateOverrideWizardRepo;
            _RoyaltyRateOverrideWizardAUDRepo = RoyaltyRateOverrideWizardAUDRepo;
            _TVRoyaltyRateOverrideRepo = TVRoyaltyRateOverrideRepo;
            _TVRoyaltyRateOverrideDetailRepo = TVRoyaltyRateOverrideDetailRepo;
            _TVRoyaltyRateOverrideAUDRepo = TVRoyaltyRateOverrideAUDRepo;
            _TVRoyaltyRateOverrideWizardRepo = TVRoyaltyRateOverrideWizardRepo;
            _TVRoyaltyRateOverrideWizardAUDRepo = TVRoyaltyRateOverrideWizardAUDRepo;
            _TVRoyaltyRateOverrideStmtIdRepo = TVRoyaltyRateOverrideStmtIdRepo;
        }

        public List<StmtWizardRoyaltyRateOverrideGridModel> GetRecordList(StmtWizardRoyaltyRateOverrideEntity royaltyRateOverrideEntity, ExceptionMessage message)
        {
            if (royaltyRateOverrideEntity.WizardType == "TV")
            {
                MainViewModel<StmtWizardRoyaltyRateOverrideGridModel> ModelData = _TVRoyaltyRateOverrideRepo.GetSPData(new { @Pwizard_id = royaltyRateOverrideEntity.WizardId, @Pwizard_tv_stmt_id = royaltyRateOverrideEntity.WizardTVStmtId }, true, message, true);
                return ModelData.EntityList;
            }
            else
            {
                MainViewModel<StmtWizardRoyaltyRateOverrideGridModel> ModelData = _RoyaltyRateOverrideRepo.GetSPData(new { @Pwizard_id = royaltyRateOverrideEntity.WizardId }, true, message, true);
                return ModelData.EntityList;
            }
        }

        public StmtWizardRoyaltyRateOverrideEntity GetRecordDetail(StmtWizardRoyaltyRateOverrideEntity royaltyRateOverrideEntity, ExceptionMessage message)
        {
            if (royaltyRateOverrideEntity.WizardType == "TV")
            {
                MainViewModel<StmtWizardRoyaltyRateOverrideEntity> ModelData = _TVRoyaltyRateOverrideDetailRepo.GetSPData(new { @Pwizard_id = royaltyRateOverrideEntity.WizardId, @Pitem_cd = royaltyRateOverrideEntity.ItemCode, @Pwizard_tv_stmt_id = royaltyRateOverrideEntity.WizardTVStmtId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<StmtWizardRoyaltyRateOverrideEntity> ModelData = _RoyaltyRateOverrideDetailRepo.GetSPData(new { @Pwizard_id = royaltyRateOverrideEntity.WizardId, @Pitem_cd = royaltyRateOverrideEntity.ItemCode }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public void Add(StmtWizardRoyaltyRateOverrideEntity addEntity, ExceptionMessage message)
        {
            if (addEntity.WizardType == "TV")
            {
                _TVRoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
            else
            {
                _RoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
        }

        public StmtWizardRoyaltyRateOverrideEntity Update(StmtWizardRoyaltyRateOverrideEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.WizardType == "TV")
            {
                return _TVRoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            }
            else
            {
                return _RoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            }
        }

        public void Delete(StmtWizardRoyaltyRateOverrideEntity deleteEntity, ExceptionMessage message)
        {
            if (deleteEntity.WizardType == "TV")
            {
                _TVRoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }
            else
            {
                _RoyaltyRateOverrideAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }

        }

        private object SetParams(StmtWizardRoyaltyRateOverrideEntity entity, char action)
        {
            if (entity.WizardType == "TV")
            {
                return new
                {
                    @Pwiz_id = entity.WizardId,
                    @Pwizard_tv_stmt_id = entity.WizardTVStmtId,
                    @PContract_item_cd = entity.ContractItemCode,
                    @Pgl_item_cd = entity.GlItemCode,
                    @Pcateg_cd = entity.HomeVideoCategoryCode,
                    @Paction = action
                };

            }
            else
            {
                return new
                {
                    @Pwiz_id = entity.WizardId,
                    @PContract_item_cd = entity.ContractItemCode,
                    @Pgl_item_cd = entity.GlItemCode,
                    @Pcateg_cd = entity.HomeVideoCategoryCode,
                    @Paction = action
                };
            }
        }

        public RoyaltyRateWizardEntity GetRoyaltyOverride(StmtWizardRoyaltyRateOverrideEntity entity, ExceptionMessage message)
        {
            if (entity.WizardType == "TV")
            {
                MainViewModel<RoyaltyRateWizardEntity> ModelData = _TVRoyaltyRateOverrideWizardRepo.GetSPData(new { @Pwizard_id = entity.WizardId, @Pwizard_tv_stmt_id = entity.WizardTVStmtId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<RoyaltyRateWizardEntity> ModelData = _RoyaltyRateOverrideWizardRepo.GetSPData(new { @Pwizard_id = entity.WizardId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public void UpdateRoyaltyOverride(RoyaltyRateWizardEntity entity, ExceptionMessage message)
        {
            if (entity.WizardType == "TV")
            {
                var objparams = new
                {
                    @Pwizard_id = entity.WizardId,
                    @Pwizard_tv_stmt_id = entity.WizardTVStmtId,
                    @Phv_format_cd = entity.HomeVideoFormatCode,
                    @Phv_royalty_sellthru_pct = entity.SellThru,
                    @Phv_royalty_rental_pct = entity.Rental,
                    @Pdeduct_reserves_ind = entity.DeductReservesInd == false ? 0 : 1,
                    @Pitem_str = entity.ItemStr,
                    @Phv_categ_str = entity.HomeVideoCategoryStr,
                    @Psellpct_changed = entity.SellPercentChanged,
                    @Prentpct_changed = entity.RentPercentChanged
                };
                _TVRoyaltyRateOverrideWizardAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            }
            else
            {
                var objparams = new
                {
                    @Pwizard_id = entity.WizardId,
                    @Phv_format_cd = entity.HomeVideoFormatCode,
                    @Phv_royalty_sellthru_pct = entity.SellThru,
                    @Phv_royalty_rental_pct = entity.Rental,
                    @Pdeduct_reserves_ind = entity.DeductReservesInd == false ? 0 : 1,
                    @Pitem_str = entity.ItemStr,
                    @Phv_categ_str = entity.HomeVideoCategoryStr,
                    @Psellpct_changed = entity.SellPercentChanged,
                    @Prentpct_changed = entity.RentPercentChanged
                };
                _RoyaltyRateOverrideWizardAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            }
        }

        public StmtWizardRoyaltyRateOverrideEntity GetTVRoyaltyOverrideTemplateId(StmtWizardRoyaltyRateOverrideEntity entity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardRoyaltyRateOverrideEntity> ModelData = _TVRoyaltyRateOverrideStmtIdRepo.GetSPData(new { @Pwizard_tv_stmt_id = entity.WizardTVStmtId }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }

    public class BLStmtWizardContractStmt : IBLStmtWizardContractStmt
    {
        private readonly IStmtWizardContractStmtRepository _BreakevenRepo;
        private readonly IStmtWizardContractStmtDetailRepository _BreakevenDetailRepo;
        private readonly IStmtWizardContractStmtAUDRepository _BreakevenAUDRepo;
        public BLStmtWizardContractStmt(IStmtWizardContractStmtRepository BreakevenRepo, IStmtWizardContractStmtDetailRepository BreakevenDetailRepo, IStmtWizardContractStmtAUDRepository BreakevenAUDRepo)
        {
            _BreakevenRepo = BreakevenRepo;
            _BreakevenDetailRepo = BreakevenDetailRepo;
            _BreakevenAUDRepo = BreakevenAUDRepo;
        }

        public List<StmtWizardContractStmtEntity> GetRecordList(StmtWizardContractStmtEntity contractStmtEntity, ExceptionMessage message)
        {
            return _BreakevenRepo.GetSPData(new { @Pwiz_id = contractStmtEntity.WizardId }, true, message, true).EntityList;
        }

        public StmtWizardContractStmtEntity GetRecordDetail(StmtWizardContractStmtEntity contractStmtEntity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardContractStmtEntity> ModelData = _BreakevenDetailRepo.GetSPData(new
            {
                @Pgrp_breakeven_id = contractStmtEntity.GroupBreakevenId,
                @Pcontract_id = contractStmtEntity.ContractId
            }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public StmtWizardContractStmtEntity Update(StmtWizardContractStmtEntity updateEntity, ExceptionMessage message)
        {
            return _BreakevenAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Pgrp_breakeven_id = updateEntity.GroupBreakevenId,
                @Pwiz_id = updateEntity.WizardId,
                @Pstmt_desc = updateEntity.StmtDescription,
                @Pdistfee_action_cd = updateEntity.Action == "" ? null : updateEntity.Action,
                @Pdistfee_pct = updateEntity.DistfeePct,
                @Phv_royalty_sellthru_pct = updateEntity.HVRoyaltySellthruPct,
                @Phv_royalty_rental_pct = updateEntity.HVRoyaltyRentalPct,
                @Pnext_desc = updateEntity.NextDescription,
                @PAction = BusinessUtilities.Edit,
                @Paccountable_gross_ind = updateEntity.GrossNetInd,
                @Pprorate_expenses_ind = updateEntity.Prorate == false ? 0 : 1,
                @Pbreak_type_cd = updateEntity.BreakTypeCode
            }, true, message).Entity;
        }
    }

    public class BLStmtWizardPartShare : IBLStmtWizardPartShare
    {
        private readonly IStmtWizardPartShareRepository _StmtWizardPartShareRepo;
        private readonly IStmtWizardPartShareDetailRepository _StmtWizardPartShareDetailRepo;
        private readonly IStmtWizardPartShareAUDRepository _StmtWizardPartShareAUDRepo;
        private readonly IStmtWizardPartSharePresentationTempRepository _StmtWizardPartSharePresentationTempRepo;
        private readonly IStmtWizardTVPartShareRepository _StmtWizardTVPartShareRepo;
        private readonly IStmtWizardTVPartShareDetailRepository _StmtWizardTVPartShareDetailRepo;
        private readonly IStmtWizardTVPartShareAUDRepository _StmtWizardTVPartShareAUDRepo;

        public BLStmtWizardPartShare(
            IStmtWizardPartShareRepository StmtWizardPartShareRepo,
            IStmtWizardPartShareDetailRepository StmtWizardPartShareDetailRepo,
            IStmtWizardPartShareAUDRepository StmtWizardPartShareAUDRepo,
            IStmtWizardPartSharePresentationTempRepository StmtWizardPartSharePresentationTempRepo,
            IStmtWizardTVPartShareRepository StmtWizardTVPartShareRepo,
            IStmtWizardTVPartShareDetailRepository StmtWizardTVPartShareDetailRepo,
            IStmtWizardTVPartShareAUDRepository StmtWizardTVPartShareAUDRepo)
        {
            _StmtWizardPartShareRepo = StmtWizardPartShareRepo;
            _StmtWizardPartShareDetailRepo = StmtWizardPartShareDetailRepo;
            _StmtWizardPartShareAUDRepo = StmtWizardPartShareAUDRepo;
            _StmtWizardPartSharePresentationTempRepo = StmtWizardPartSharePresentationTempRepo;
            _StmtWizardTVPartShareRepo = StmtWizardTVPartShareRepo;
            _StmtWizardTVPartShareDetailRepo = StmtWizardTVPartShareDetailRepo;
            _StmtWizardTVPartShareAUDRepo = StmtWizardTVPartShareAUDRepo;
        }

        public List<StmtWizardPartShareGridModel> GetRecordList(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message)
        {
            if (breakPartShareEntity.WizardType == "TV")
            {
                return _StmtWizardTVPartShareRepo.GetSPData(new { @pwiz_id = breakPartShareEntity.WizardId, @pwizard_tv_stmt_id = breakPartShareEntity.WizardTVStmtId, @pind = breakPartShareEntity.Indicator }, true, message, true).EntityList;
            }
            else
            {
                return _StmtWizardPartShareRepo.GetSPData(new { @Pwiz_id = breakPartShareEntity.WizardId, @pind = breakPartShareEntity.Indicator }, true, message, true).EntityList;
            }
        }

        public StmtWizardPartShareEntity GetRecordDetail(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message)
        {
            if (breakPartShareEntity.WizardType == "TV")
            {
                MainViewModel<StmtWizardPartShareEntity> ModelData = _StmtWizardTVPartShareDetailRepo.GetSPData(new { @ppart_share_id = breakPartShareEntity.ParticipantShareId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<StmtWizardPartShareEntity> ModelData = _StmtWizardPartShareDetailRepo.GetSPData(new { @Ppart_share_id = breakPartShareEntity.ParticipantShareId }, true, message, true);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public void Add(StmtWizardPartShareEntity addEntity, ExceptionMessage message)
        {
            if (addEntity.WizardType == "TV")
            {
                _StmtWizardTVPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
            else
            {
                _StmtWizardPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
        }

        public StmtWizardPartShareEntity Update(StmtWizardPartShareEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.WizardType == "TV")
            {
                return _StmtWizardTVPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            }
            else
            {
                return _StmtWizardPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            }
        }

        public void Delete(StmtWizardPartShareEntity deleteEntity, ExceptionMessage message)
        {
            if (deleteEntity.WizardType == "TV")
            {
                _StmtWizardTVPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }
            else
            {
                _StmtWizardPartShareAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }
        }

        private object SetParams(StmtWizardPartShareEntity updatedEntity, char action)
        {
            if (updatedEntity.WizardType == "TV")
            {
                return new
                {
                    @ppart_shr_id = updatedEntity.ParticipantShareId,
                    @pwizard_id = updatedEntity.WizardId,
                    @pwizard_TV_stmt_id = updatedEntity.WizardTVStmtId,
                    @pparticipant_shr_pct = updatedEntity.ParticipantSharePercent == null ? 99 : updatedEntity.ParticipantSharePercent,
                    @pfrom_grs_proceeds_amt = updatedEntity.FromGrossProceedsAmount,
                    @pfrom_breakeven_stmt_id = updatedEntity.FromBreakevenStatementId,
                    @pfrom_action_cd = updatedEntity.FromActionCode,
                    @pfrom_plus_amt = updatedEntity.FromPlusAmount,
                    @pto_grs_proceeds_amt = updatedEntity.ToGrossProceedsAmount,
                    @pto_breakeven_stmt_id = updatedEntity.ToBreakevenStatementId,
                    @pto_action_cd = updatedEntity.ToActionCode,
                    @pto_plus_amt = updatedEntity.ToPlusAmount,
                    @plabel_line1 = updatedEntity.LabelLine1,
                    @plabel_line2 = updatedEntity.LabelLine2,
                    @plabel_line3 = updatedEntity.LabelLine3,
                    @participant_shr_amt = updatedEntity.ParticipantShareAmount,
                    @paid_every_amt = updatedEntity.PaidEveryAmount,
                    @item_cd = updatedEntity.ItemCode,
                    @over_amt = updatedEntity.OverAmount,
                    @breakeven_stmt_id = updatedEntity.BreakevenStatementId,
                    @paction = action
                };
            }
            else
            {
                return new
                {
                    @Ppart_shr_id = updatedEntity.ParticipantShareId,
                    @Pwizard_id = updatedEntity.WizardId,
                    @Pparticipant_shr_pct = updatedEntity.ParticipantSharePercent == null ? 99 : updatedEntity.ParticipantSharePercent,
                    @Pfrom_grs_proceeds_amt = updatedEntity.FromGrossProceedsAmount,
                    @Pfrom_breakeven_stmt_id = updatedEntity.FromBreakevenStatementId,
                    @Pfrom_action_cd = updatedEntity.FromActionCode,
                    @Pfrom_plus_amt = updatedEntity.FromPlusAmount,
                    @Pto_grs_proceeds_amt = updatedEntity.ToGrossProceedsAmount,
                    @Pto_breakeven_stmt_id = updatedEntity.ToBreakevenStatementId,
                    @Pto_action_cd = updatedEntity.ToActionCode,
                    @Pto_plus_amt = updatedEntity.ToPlusAmount,
                    @Plabel_line1 = updatedEntity.LabelLine1,
                    @Plabel_line2 = updatedEntity.LabelLine2,
                    @Plabel_line3 = updatedEntity.LabelLine3,
                    @Participant_shr_amt = updatedEntity.ParticipantShareAmount,
                    @Paid_every_amt = updatedEntity.PaidEveryAmount,
                    @Item_cd = updatedEntity.ItemCode,
                    @Over_Amt = updatedEntity.OverAmount,
                    @breakeven_Stmt_id = updatedEntity.BreakevenStatementId,
                    @Paction = action
                };
            }
        }

        public StmtWizardPartShareEntity GetPresentationTemplate(StmtWizardPartShareEntity breakPartShareEntity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardPartShareEntity> ModelData = _StmtWizardPartSharePresentationTempRepo.GetSPData(new { @pwizard_id = breakPartShareEntity.WizardId, @pind = breakPartShareEntity.Indicator }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }

    public class BLStmtWizardBonus : IBLStmtWizardBonus
    {
        private readonly IStmtWizardBonusRepository _StmtWizardBonusRepo;
        private readonly IStmtWizardBonusDetailRepository _StmtWizardBonusDetailRepo;
        private readonly IStmtWizardBonusAUDRepository _StmtWizardBonusAUDRepo;


        public BLStmtWizardBonus(IStmtWizardBonusRepository StmtWizardBonusRepo, IStmtWizardBonusDetailRepository StmtWizardBonusDetailRepo, IStmtWizardBonusAUDRepository StmtWizardBonusAUDRepo)
        {
            _StmtWizardBonusRepo = StmtWizardBonusRepo;
            _StmtWizardBonusDetailRepo = StmtWizardBonusDetailRepo;
            _StmtWizardBonusAUDRepo = StmtWizardBonusAUDRepo;
        }

        public List<StmtWizardBonusEntity> GetRecordList(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            return _StmtWizardBonusRepo.GetSPData(new { @Pwiz_id = searchContext.WizardId }, true, message).EntityList;
        }

        public StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<StmtWizardBonusEntity> ModelData = _StmtWizardBonusDetailRepo.GetSPData(new { @Pbonus_id = searchContext.BonusId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(StmtWizardBonusEntity addEntity, ExceptionMessage message)
        {
            _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public void Delete(StmtWizardBonusEntity deleteEntity, ExceptionMessage message)
        {
            _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
        }

        public StmtWizardBonusEntity Update(StmtWizardBonusEntity updateEntity, ExceptionMessage message)
        {
            return _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(StmtWizardBonusEntity entity, char action)
        {
            return new
            {
                @Pbonus_id = entity.BonusId,
                @Pwiz_id = entity.WizardId,
                @Pbonus_amt = entity.BonusAmount,
                @Pbonus_item_cd = entity.BonusItemCode,
                @Pgross_proceeds_amt = entity.GrossProceedsAmount,
                @Pevent_cd = entity.EventCode,
                @Pbonus_label1 = entity.BonusLabel1,
                @Pbonus_label2 = entity.BonusLabel2,
                @Pbonus_label3 = entity.BonusLabel3,
                @participant_stk_role_id = entity.ParticipantStkRoleId,
                @Pbreakeven = entity.BreakevenStatementId,
                @Ppayment_type_ind = entity.PaymentTypeInd == false ? 0 : 1,
                @Padvance_type_cd = entity.AdvanceTypeCode,
                @Pcharge_net_part_ind = entity.ChargeNetPartInd,
                @Ppaid_ind = entity.PaidInd,
                @Pnbr_of_maildays = entity.NumberOfMailDays,
                @Pcheck_dt = entity.CheckDate,
                @Paction = action
            };

        }
    }

    public class BLStmtWizardBreakBonus : IBLStmtWizardBreakBonus
    {
        private readonly IStmtWizardBonusRepository _StmtWizardBonusRepo;
        private readonly IStmtWizardBonusDetailRepository _StmtWizardBonusDetailRepo;
        private readonly IStmtWizardBonusAUDRepository _StmtWizardBonusAUDRepo;
        private readonly IStmtWizardTVBonusRepository _StmtWizardTVBonusRepo;
        private readonly IStmtWizardTVBonusDetailRepository _StmtWizardTVBonusDetailRepo;
        private readonly IStmtWizardTVBonusAUDRepository _StmtWizardTVBonusAUDRepo;

        public BLStmtWizardBreakBonus(
            IStmtWizardBonusRepository StmtWizardBonusRepo,
            IStmtWizardBonusDetailRepository StmtWizardBonusDetailRepo,
            IStmtWizardBonusAUDRepository StmtWizardBonusAUDRepo,
            IStmtWizardTVBonusRepository StmtWizardTVBonusRepo,
            IStmtWizardTVBonusDetailRepository StmtWizardTVBonusDetailRepo,
            IStmtWizardTVBonusAUDRepository StmtWizardTVBonusAUDRepo)
        {
            _StmtWizardBonusRepo = StmtWizardBonusRepo;
            _StmtWizardBonusDetailRepo = StmtWizardBonusDetailRepo;
            _StmtWizardBonusAUDRepo = StmtWizardBonusAUDRepo;
            _StmtWizardTVBonusRepo = StmtWizardTVBonusRepo;
            _StmtWizardTVBonusDetailRepo = StmtWizardTVBonusDetailRepo;
            _StmtWizardTVBonusAUDRepo = StmtWizardTVBonusAUDRepo;
        }

        public List<StmtWizardBonusEntity> GetRecordList(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.WizardType == "TV")
            {
                return _StmtWizardTVBonusRepo.GetSPData(new { @pwiz_id = searchContext.WizardId, @pwiz_tv_stmt_id = searchContext.WizardTVStmtId }, true, message).EntityList;
            }
            else
            {
                return _StmtWizardBonusRepo.GetSPData(new { @Pwiz_id = searchContext.WizardId }, true, message).EntityList;
            }
        }

        public StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.WizardType == "TV")
            {
                MainViewModel<StmtWizardBonusEntity> ModelData = _StmtWizardTVBonusDetailRepo.GetSPData(new { @pbonus_id = searchContext.BonusId }, message);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<StmtWizardBonusEntity> ModelData = _StmtWizardBonusDetailRepo.GetSPData(new { @Pbonus_id = searchContext.BonusId }, message);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public void Add(StmtWizardBonusEntity addEntity, ExceptionMessage message)
        {
            if (addEntity.WizardType == "TV")
            {
                _StmtWizardTVBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
            else
            {
                _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
            }
        }

        public void Delete(StmtWizardBonusEntity deleteEntity, ExceptionMessage message)
        {
            if (deleteEntity.WizardType == "TV")
            {
                _StmtWizardTVBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }
            else
            {
                _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
            }
        }

        public StmtWizardBonusEntity Update(StmtWizardBonusEntity updatedEntity, ExceptionMessage message)
        {
            if (updatedEntity.WizardType == "TV")
            {
                return _StmtWizardTVBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(updatedEntity, BusinessUtilities.Edit), true, message).Entity;
            }
            else
            {
                return _StmtWizardBonusAUDRepo.SaveUpdateDeleteSPData(SetParams(updatedEntity, BusinessUtilities.Edit), true, message).Entity;
            }
        }

        private object SetParams(StmtWizardBonusEntity entity, char action)
        {
            if (entity.WizardType == "TV")
            {
                return new
                {
                    @pbonus_id = entity.BonusId,
                    @pwiz_id = entity.WizardId,
                    @pwiz_tv_stmt_id = entity.WizardTVStmtId,
                    @pbonus_amt = entity.BonusAmount,
                    @pbonus_item_cd = entity.BonusItemCode,
                    @pgross_proceeds_amt = entity.GrossProceedsAmount,
                    @pevent_cd = entity.EventCode,
                    @pbonus_label1 = entity.BonusLabel1,
                    @pbonus_label2 = entity.BonusLabel2,
                    @pbonus_label3 = entity.BonusLabel3,
                    @participant_stk_role_id = entity.ParticipantStkRoleId,
                    @pbreakeven = entity.BreakevenStatementId,
                    @ppayment_type_ind = entity.PaymentTypeInd == false ? 0 : 1,
                    @padvance_type_cd = entity.AdvanceTypeCode,
                    @pcharge_net_part_ind = entity.ChargeNetPartInd,
                    @ppaid_ind = entity.PaidInd,
                    @pnbr_of_maildays = entity.NumberOfMailDays,
                    @pcheck_dt = entity.CheckDate,
                    @pdate_option_ind = entity.DateIndicator,
                    @pbonus_date_item_cd = entity.BonusDateItemCode,
                    @pbonus_date_constant = entity.BonusDateConstant,
                    @pbonus_date_opr = entity.BonusDateOprerator,
                    @pplus_nbr_of_years = entity.PlusNbrOfYears,
                    @pplus_nbr_of_months = entity.PlusNbrOfMonths,
                    @pplus_nbr_of_days = entity.PlusNbrOfDays,
                    @pevery_nbr_of_years = entity.EveryNbrOfYears,
                    @pevery_nbr_of_months = entity.EveryNbrOfMonths,
                    @pevery_nbr_of_days = entity.EveryNbrOfDays,
                    @pmax_bonus_amt = entity.MaxBonusAmt,
                    @paction = action
                };
            }
            else
            {
                return new
                {
                    @Pbonus_id = entity.BonusId,
                    @Pwiz_id = entity.WizardId,
                    @Pbonus_amt = entity.BonusAmount,
                    @Pbonus_item_cd = entity.BonusItemCode,
                    @Pgross_proceeds_amt = entity.GrossProceedsAmount,
                    @Pevent_cd = entity.EventCode,
                    @Pbonus_label1 = entity.BonusLabel1,
                    @Pbonus_label2 = entity.BonusLabel2,
                    @Pbonus_label3 = entity.BonusLabel3,
                    @participant_stk_role_id = entity.ParticipantStkRoleId,
                    @Pbreakeven = entity.BreakevenStatementId,
                    @Ppayment_type_ind = entity.PaymentTypeInd,
                    @Padvance_type_cd = entity.AdvanceTypeCode,
                    @Pcharge_net_part_ind = entity.ChargeNetPartInd,
                    @Ppaid_ind = entity.PaidInd,
                    @Pnbr_of_maildays = entity.NumberOfMailDays,
                    @Pcheck_dt = entity.CheckDate,
                    @Paction = action
                };
            }
        }
    }

    public class BLStmtWizardFinalize : IBLStmtWizardFinalize
    {
        private readonly IStmtWizardFinalizeRepository _StmtWizardFinalizeRepo;
        private readonly IStmtWizardFinalizeGenerateRepository _StmtWizardFinalizeGenerateRepo;
        private readonly IStmtWizardFinalizeBreakevenGenerateRepository _StmtWizardFinalizeBreakevenGenerateRepo;
        private readonly IStmtWizardTVFinalizeRepository _StmtWizardTVFinalizeRepo;
        private readonly IStmtWizardTVFinalizeGenerateRepository _StmtWizardTVFinalizeGenerateRepo;

        public BLStmtWizardFinalize(
            IStmtWizardFinalizeRepository StmtWizardFinalizeRepo,
            IStmtWizardFinalizeGenerateRepository StmtWizardFinalizeGenerateRepo,
            IStmtWizardFinalizeBreakevenGenerateRepository StmtWizardFinalizeBreakevenGenerateRepo,
            IStmtWizardTVFinalizeRepository StmtWizardTVFinalizeRepo,
            IStmtWizardTVFinalizeGenerateRepository StmtWizardTVFinalizeGenerateRepo)
        {
            _StmtWizardFinalizeRepo = StmtWizardFinalizeRepo;
            _StmtWizardFinalizeGenerateRepo = StmtWizardFinalizeGenerateRepo;
            _StmtWizardFinalizeBreakevenGenerateRepo = StmtWizardFinalizeBreakevenGenerateRepo;
            _StmtWizardTVFinalizeRepo = StmtWizardTVFinalizeRepo;
            _StmtWizardTVFinalizeGenerateRepo = StmtWizardTVFinalizeGenerateRepo;
        }

        public List<StmtWizardFinalizeEntity> GetRecordList(StmtWizardFinalizeEntity stmtWizardFinalizeEntity, ExceptionMessage message)
        {
            if (stmtWizardFinalizeEntity.WizardType == "TV")
            {
                return _StmtWizardTVFinalizeRepo.GetSPData(new { @Pwizard_id = stmtWizardFinalizeEntity.WizardId }, true, message, true).EntityList;
            }
            else
            {
                return _StmtWizardFinalizeRepo.GetSPData(new { @Pwizard_id = stmtWizardFinalizeEntity.WizardId, @Pbreakeven_contract_ind = stmtWizardFinalizeEntity.BreakevenContractIndicator }, true, message, true).EntityList;
            }
        }

        public StmtWizardFinalizeEntity Finalize(StmtWizardFinalizeEntity updatedEntity, ExceptionMessage message)
        {
            if (updatedEntity.WizardType == "TV")
            {
                StmtWizardFinalizeEntity ModelData = _StmtWizardTVFinalizeGenerateRepo.SaveUpdateDeleteSPData(new
                {
                    @pwizard_id = updatedEntity.WizardId,
                    @pcontract_id = updatedEntity.ContractId,
                    @pstmt_str = updatedEntity.StmtDeleteList,
                }, false, message).Entity;
                if (message.Status)
                {
                    message.UserMessages.Add("Finalize Successful");
                    message.LastUserMessage = "Update Successful";
                }
                return ModelData;
            }
            else
            {
                if (updatedEntity.BreakevenContractIndicator == "N")
                {
                    StmtWizardFinalizeEntity ModelData = _StmtWizardFinalizeGenerateRepo.GetSPData(new
                    {
                        @pwizard_id = updatedEntity.WizardId,
                        @pcontract_id = updatedEntity.ContractId,
                        @pbreak_Even_ind = 0,
                        @pbreak_Even_Stmt_id = DBNull.Value,
                        @pbreak_Even_stmt_Desc = DBNull.Value,
                        @pnet_gross_ind = DBNull.Value,
                        @pstmt_category_cd = DBNull.Value,
                        @pFixed_Rolling_ind = DBNull.Value,
                        @ptrigger_stmt_id = DBNull.Value,
                        @prorate_Expense_ind = 0,
                        @Pstmt_str = updatedEntity.StmtDeleteList,
                        @Pstmt = DBNull.Value,
                    }, new { @pnew_Stmt_id = updatedEntity.NewStmtId }, message).Entity;
                    if (message.Status)
                    {
                        message.UserMessages.Add("Finalize Successful");
                        message.LastUserMessage = "Update Successful";
                    }
                    return ModelData;
                }
                else
                {
                    StmtWizardFinalizeEntity ModelData = _StmtWizardFinalizeBreakevenGenerateRepo.SaveUpdateDeleteSPData(new
                    {
                        @pwizard_id = updatedEntity.WizardId,
                        @pcontract_id = updatedEntity.ContractId,
                        @Pstmt_str = updatedEntity.StmtDeleteList,
                    }, false, message).Entity;
                    if (message.Status)
                    {
                        message.UserMessages.Add("Finalize Successful");
                        message.LastUserMessage = "Update Successful";
                    }
                    return ModelData;
                }
            }
        }

    }

    public class BLStmtWizardTVStmts : IBLStmtWizardTVStmts
    {
        private readonly IStmtWizardTVStmtsRepository _StmtWizardTVStmtsRepo;

        public BLStmtWizardTVStmts(IStmtWizardTVStmtsRepository StmtWizardTVStmtsRepo)
        {
            _StmtWizardTVStmtsRepo = StmtWizardTVStmtsRepo;
        }

        public List<StmtWizardTVStmtEntity> GetStmtWizardTVStmts(StmtWizardTVStmtEntity tvStmtEntity, ExceptionMessage message)
        {
            return _StmtWizardTVStmtsRepo.GetSPData(new { @Pwiz_id = tvStmtEntity.WizardId, }, true, message, true).EntityList;
        }
    }

    public class BLStmtWizardTVProductAssign : IBLStmtWizardTVProductAssign
    {
        private readonly IStmtWizardTVProductAssignListRepository _StmtWizardTVProductAssignListRepo;
        private readonly IStmtWizardTVProductAssignRemoveRepository _StmtWizardTVProductAssignRemoveRepo;

        public BLStmtWizardTVProductAssign(IStmtWizardTVProductAssignListRepository StmtWizardTVProductAssignListRepo, IStmtWizardTVProductAssignRemoveRepository StmtWizardTVProductAssignRemoveRepo)
        {
            _StmtWizardTVProductAssignListRepo = StmtWizardTVProductAssignListRepo;
            _StmtWizardTVProductAssignRemoveRepo = StmtWizardTVProductAssignRemoveRepo;
        }

        public List<StmtWizardTVProductAssignEntity> GetAssignUnassignList(StmtWizardTVProductAssignEntity searchContext, ExceptionMessage message)
        {
            return _StmtWizardTVProductAssignListRepo.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId,
                @Pwizard_tv_stmt_id = searchContext.WizardTVStmtId,
                @Pseason_product_id = searchContext.SeasonProductId,
                @Pflag = searchContext.Indicator
            }, true, message).EntityList;
        }

        public void UpdateAssignUnassignList(StmtWizardTVProductAssignEntity assignRemoveEntity, ExceptionMessage message)
        {
            List<int> itemsToAssign = new List<int>();
            List<int> itemsToRemove = new List<int>();
            itemsToAssign = (from product in assignRemoveEntity.AssignRemoveDetail where product.Status == "A" select product.ProductId).ToList();
            itemsToRemove = (from product in assignRemoveEntity.AssignRemoveDetail where product.Status == "U" select product.ProductId).ToList();
            int MaxLength = itemsToAssign.Count > itemsToRemove.Count ? itemsToAssign.Count : itemsToRemove.Count;
            object objparams;
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Pwizard_id = assignRemoveEntity.WizardId,
                    @Pwizard_tv_stmt_id = assignRemoveEntity.WizardTVStmtId,
                    @PAproduct_id = (itemsToAssign.Count - 1) >= i ? itemsToAssign[i].ToString() : null,
                    @PUproduct_id = (itemsToRemove.Count - 1) >= i ? itemsToRemove[i].ToString() : null,
                };
                _StmtWizardTVProductAssignRemoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
            }
        }
    }

    public class BLStmtWizardTV : IBLStmtWizardTV
    {
        private readonly IStmtWizardContractStmtTVRepository _StmtWizardTVRepo;
        private readonly IStmtWizardContractStmtTVDetailRepository _StmtWizardTVDetailRepo;
        private readonly IStmtWizardContractStmtTVAUDRepository _StmtWizardContractStmtTVAUDRepo;


        public BLStmtWizardTV(IStmtWizardContractStmtTVRepository StmtWizardTVRepo, IStmtWizardContractStmtTVDetailRepository StmtWizardTVDetailRepo, IStmtWizardContractStmtTVAUDRepository StmtWizardContractStmtTVAUDRepo)
        {
            _StmtWizardTVRepo = StmtWizardTVRepo;
            _StmtWizardTVDetailRepo = StmtWizardTVDetailRepo;
            _StmtWizardContractStmtTVAUDRepo = StmtWizardContractStmtTVAUDRepo;
        }


        public List<StmtWizardContractStmtEntityTV> GetRecordList(StmtWizardContractStmtEntityTV stmtWizardContractStmtEntityTV, ExceptionMessage message)
        {
            MainViewModel<StmtWizardContractStmtEntityTV> ModelData = _StmtWizardTVRepo.GetSPData(new
            { @Pwiz_id = stmtWizardContractStmtEntityTV.WizardId }, true, message, true);
            return ModelData.EntityList;
        }

        public StmtWizardContractStmtEntityTV GetRecordDetail(StmtWizardContractStmtEntityTV searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pwizard_tv_stmt_id = searchContext.WizardTvStmtId };
            MainViewModel<StmtWizardContractStmtEntityTV> ModelData = _StmtWizardTVDetailRepo.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public StmtWizardContractStmtEntityTV Update(StmtWizardContractStmtEntityTV updatedEntity, ExceptionMessage message)
        {
            return _StmtWizardContractStmtTVAUDRepo.SaveUpdateDeleteSPData(SetParams(updatedEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(StmtWizardContractStmtEntityTV entity, char action)
        {
            return new
            {
                @Pwizard_tv_stmt_id = entity.WizardTvStmtId,
                @Pstmt_desc = entity.StmtDesc,
                @Proll_up_stmt_id = entity.RollUpStmtId,
                @Psame_as_stmt_id = entity.SameAsStmtId,
                @Plike_stmt_id = entity.LikeStmtId,
                @Pstmt_id = entity.StmtId,
                @Pfee_template_id = entity.FeeTemplateId,
                @Paction = action
            };
        }
    }

    public class BLStmtWizardTVUpdatePercent : IBLStmtWizardTVUpdatePercent
    {
        private readonly IStmtWizardTVUpdatePercentRepository _StmtWizardTVUpdatePercentRepo;
        private readonly IStmtWizardTVUpdatePercentAUDRepository _StmtWizardTVUpdatePercentAUDRepository;


        public BLStmtWizardTVUpdatePercent(IStmtWizardTVUpdatePercentRepository StmtWizardTVUpdatePercentRepo, IStmtWizardTVUpdatePercentAUDRepository StmtWizardContractStmtTVUpdatePercentAUDRepo)
        {
            _StmtWizardTVUpdatePercentRepo = StmtWizardTVUpdatePercentRepo;
            _StmtWizardTVUpdatePercentAUDRepository = StmtWizardContractStmtTVUpdatePercentAUDRepo;
        }


        public List<StmtWizardTVUpdatePercentEntity> GetRecordList(StmtWizardTVUpdatePercentEntity stmtWizardTVUpdatePercentEntity, ExceptionMessage message)
        {
            MainViewModel<StmtWizardTVUpdatePercentEntity> ModelData = _StmtWizardTVUpdatePercentRepo.GetSPData(new
            { @Pwizard_tv_stmt_id = stmtWizardTVUpdatePercentEntity.WizardTvStmtId }, true, message, true);
            return ModelData.EntityList;
        }

        public StmtWizardTVUpdatePercentEntity Update(StmtWizardTVUpdatePercentEntity updatedEntity, ExceptionMessage message)
        {
            return _StmtWizardTVUpdatePercentAUDRepository.SaveUpdateDeleteSPData(SetParams(updatedEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(StmtWizardTVUpdatePercentEntity entityList, char action)
        {
            return new
            {
                @Pprod_pct_str = ConvertProdctPctToString(entityList.StmtWizardTVUpdatePercentEntityList),
            };
        }

        private string ConvertProdctPctToString(List<StmtWizardTVUpdatePercentBaseEntity> objlist)
        {
            string ProdPctStr = "";
            foreach (StmtWizardTVUpdatePercentBaseEntity obj in objlist)
            {
                ProdPctStr = ProdPctStr + obj.WizardStmtProductsId + "~" + obj.AllocPct + "^" + obj.StmtPct + "!" + obj.ActualPct + "#" + obj.AllocPctItemCd + "|";
            }
            return ProdPctStr.ToString();
        }
    }

    public class BLStmtWizardTVUpdateInterest : IBLStmtWizardTVUpdateInterest
    {
        private readonly IStmtWizardTVUpdateInterestDetailRepository _StmtWizardTVUpdateInterestDetailRepo;
        private readonly IStmtWizardTVUpdateInterestAUDRepository _StmtWizardTVUpdateInterestAUDRepo;


        public BLStmtWizardTVUpdateInterest(IStmtWizardTVUpdateInterestDetailRepository StmtWizardTVUpdateInterestDetailRepo, IStmtWizardTVUpdateInterestAUDRepository StmtWizardTVUpdateInterestAUDRepo)
        {
            _StmtWizardTVUpdateInterestDetailRepo = StmtWizardTVUpdateInterestDetailRepo;
            _StmtWizardTVUpdateInterestAUDRepo = StmtWizardTVUpdateInterestAUDRepo;
        }

        public StmtWizardTVUpdateInterestEntity GetRecordDetail(StmtWizardTVUpdateInterestEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<StmtWizardTVUpdateInterestEntity> ModelData = _StmtWizardTVUpdateInterestDetailRepo.GetSPData(new { @Pwizard_interest_item_id = searchContext.WizardInterestItemId, @Pstmtid = searchContext.StmtId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public StmtWizardTVUpdateInterestEntity Update(StmtWizardTVUpdateInterestEntity updateEntity, ExceptionMessage message)
        {
            return _StmtWizardTVUpdateInterestAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(StmtWizardTVUpdateInterestEntity entity, char action)
        {
            return new
            {
                @Pwizard_id = entity.WizardId,
                @Pwizard_tv_stmt_id = entity.WizardTVStmtId,
                @Pwizard_interest_item_id = entity.WizardInterestItemId,
                @Pstmtid = entity.StmtId,
                @pcompany_stk_role_id = entity.CompanyStkRoleId,
                @preport_format_cd = entity.ReportFormatCode,
                @pinterest_formula_cd = entity.InterestFormulaMidInd,
                @pdays_in_year = entity.DaysInYearInd,
                @pfinancial_index_cd = entity.FinancialIndexCode,
                @pindex_rate_freq_cd = entity.IndexRateFreqCode,
                @pindex_rate_source_cd = entity.IndexRateSourceCode,
                @pflat_rate = entity.FlatRate,
                @pmargin_operator1 = entity.MarginOperator1,
                @pmargin_rate1 = entity.MarginRate1,
                @pmargin_operator2 = entity.MarginOperator2,
                @pmargin_rate2 = entity.MarginRate2,
                @padjrate = entity.AdjRate,
                @pdircost = entity.DirectCost,
                @pdircostadj = entity.DirectCostAdj,
                @pdircostadmfee = entity.DirectCostAdmFee,
                @pgrspart = entity.GrossPart,
                @pinclude_grosspart_ind = entity.IncludeGrossPartInd,
                @pgrspartadmfee = entity.GrossPartAdmFee,
                @pproducershr = entity.ProducerShare,
                @pproducershradj = entity.ProducerShareAdj,
                @ptermdealcostsnoint = entity.TermDealCostsNoInt,
                @poverbudcostnoint = entity.OverBudgetCostNoInt,
                @pexclude_from_calc_ind = entity.ExcludeInd,
                @ptotal_only_ind = entity.TotalOnlyInd,
                @pdircostadm_rate = entity.DirectCostAdmRate,
                @pgrosspartadm_rate = entity.GrossPartAdmRate,
                @ptermdealcosts = entity.TermDealCosts,
                @ptermdealadmfee = entity.TermDealAdmFee,
                @ptermdealadm_rate = entity.TermDealAdmRate,
                @pinclude_dircost_ind = entity.IncludeDirectCostInd,
                @pinclude_dircostfee_ind = entity.IncludeDirectCostFeeInd,
                @pinclude_grosspartfee_ind = entity.IncludeGrossPartFeeInd,
                @pinclude_termdeal_ind = entity.IncludeTermDealInd,
                @pinclude_termdealfee_ind = entity.IncludeTermDealFeeInd,
                @pminimum_rate = entity.MinimumRate,
                @pmaximum_rate = entity.MaximumRate,
                @precouped_ind = entity.RecoupInd,
                @precouped_Dt = entity.RecoupedDate,
                @pmax_rate1 = entity.MaxRate1,
                @pmax_rate2 = entity.MaxRate2,
                @pmax_operator1 = entity.MaxOperator1,
                @pmax_operator2 = entity.MaxOperator2,
                @prevert_to_template = entity.RevertToTemplate,
                @PAction = action
            };
        }
    }
}