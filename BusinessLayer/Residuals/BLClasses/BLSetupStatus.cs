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
    public class BLSetupStatus : IBLSetupStatus
    {
        private readonly ISetupStatusListRepository _SetupStatusListRepo;
        private readonly ISetupStatusDetailRepository _SetupStatusDetailRepo;
        private readonly ISetupStatusAUDRepository _SetupStatusAUDRepo;
        private readonly ISetupStatusGuildDetailRepository _SetupStatusGuildDetailRepo;
        private readonly ISetupStatusGuildR2MDetailRepository _SetupStatusGuildR2MDetailRepo;
        private readonly ISetupStatusNavigateProductRepository _SetupStatusNavigateProductRepo;
        private readonly ISetupStatusGuildDetailUpdateRepository _SetupStatusGuildDetailUpdateRepo;
        public BLSetupStatus(ISetupStatusListRepository SetupStatusListRepo, ISetupStatusDetailRepository SetupStatusDetailRepo, ISetupStatusGuildDetailRepository SetupStatusGuildDetailRepo, ISetupStatusGuildR2MDetailRepository SetupStatusGuildR2MDetailRepo, ISetupStatusAUDRepository SetupStatusAUDRepo, ISetupStatusNavigateProductRepository SetupStatusNavigateProductRepo, ISetupStatusGuildDetailUpdateRepository SetupStatusGuildDetailUpdateRepo)
        {
            _SetupStatusListRepo = SetupStatusListRepo;
            _SetupStatusDetailRepo = SetupStatusDetailRepo;
            _SetupStatusGuildDetailRepo = SetupStatusGuildDetailRepo;
            _SetupStatusGuildR2MDetailRepo = SetupStatusGuildR2MDetailRepo;
            _SetupStatusAUDRepo = SetupStatusAUDRepo;
            _SetupStatusNavigateProductRepo = SetupStatusNavigateProductRepo;
            _SetupStatusGuildDetailUpdateRepo = SetupStatusGuildDetailUpdateRepo;
        }

        public List<SetupStatusGridModel> GetRecordList(SetupStatusEntity searchContext, ExceptionMessage message)
        {
            return _SetupStatusListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Plowest_level_ind = searchContext.LowestLevelIndicator }, true, message, true).EntityList;
        }

        public SetupStatusEntity GetRecordDetail(SetupStatusEntity searchContext, ExceptionMessage message)
        {
            SetupStatusEntity ModelData = new SetupStatusEntity();
            switch (searchContext.Mode)
            {
                case "Header":
                    MainViewModel<SetupStatusEntity> SetupStatusDetailEntity = _SetupStatusDetailRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, false, message, true);
                    ModelData = SetupStatusDetailEntity.EntityList != null ? SetupStatusDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "GuildDetail":
                    MainViewModel<SetupStatusGuildDetailEntity> SetupStatusGuildDetailEntity = _SetupStatusGuildDetailRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pguild_stk_role_id = searchContext.GuildStkRoleId }, true, message, true);
                    MainViewModel<SetupStatusGuildR2MEntity> SetupStatusR2MDetailEntity = _SetupStatusGuildR2MDetailRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pguild_stk_role_id = searchContext.GuildStkRoleId }, true, message, true);
                    ModelData.SetupStatusGuildDetailEntity = SetupStatusGuildDetailEntity.EntityList != null ? SetupStatusGuildDetailEntity.EntityList.FirstOrDefault() : null;
                    if (ModelData.SetupStatusGuildDetailEntity != null)
                        ModelData.SetupStatusGuildDetailEntity.SetupStatusGuildR2MEntityList = SetupStatusR2MDetailEntity.EntityList;
                    break;
                case "Navigate":
                    MainViewModel<SetupStatusEntity> SetupStatusNavigateEntity = _SetupStatusNavigateProductRepo.GetSPData(new { @PCurr_product_id = searchContext.ProductId, @Pdirection = searchContext.Direction }, true, message, true);
                    ModelData = SetupStatusNavigateEntity.EntityList != null ? SetupStatusNavigateEntity.EntityList.FirstOrDefault() : null;
                    break;
                default: break;
            }
            return ModelData;
        }

        public SetupStatusEntity Update(SetupStatusEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<SetupStatusEntity> updateObj = new MainViewModel<SetupStatusEntity>(message);
            switch (updateEntity.Mode)
            {
                case "UpdateStatus":
                    updateObj = _SetupStatusAUDRepo.SaveUpdateDeleteSPData(new
                    {
                        @Pproduct_id = updateEntity.ProductId,
                        @Pobligation = updateEntity.ObligationCode,
                        @Ppriority = updateEntity.PriorityCode,
                        @Pcoprd = updateEntity.CoProductionCode,
                        @PstkRoleId = updateEntity.CoProdStkRoleId,
                        @Pres_comments = updateEntity.Comments.ToDatabaseValue(),
                        @Pres_conversion_ind = updateEntity.ConversionIndicator == true ? 1 : 0,
                        @Pres_pre_mkt_ind = updateEntity.PreMktIndicator == true ? 1 : 0,
                        @Pres_promo_launch_ind = updateEntity.PromoLaunchIndicator == true ? 1 : 0,
                        @Pres_low_activity_ind = updateEntity.LowActivityIndicator == true ? 1 : 0,
                        @Pres_sag_ind = updateEntity.SAGIndicator == true ? 1 : 0,
                        @pcomplete_ind = updateEntity.CompleteIndicator,
                        @Pseries_ind = (updateEntity.Type == "SERIES" || updateEntity.Type == "SEASON" || updateEntity.Type == "EPISODE")? 1:2,
                        @Pproduct_type = updateEntity.Type.ToDatabaseValue()
                    }, true, message);
                    break;
                case "UpdateGuildDetail":
                    updateObj = _SetupStatusGuildDetailUpdateRepo.SaveUpdateDeleteSPData(new
                    {
                        @Pproduct_id = updateEntity.ProductId,
                        @Pguild_role_id = updateEntity.SetupStatusGuildDetailEntity.GuildStkRoleId,
                        @Pres_claim_ind = updateEntity.SetupStatusGuildDetailEntity.Claim == true ? 1 : 0,
                        @Pres_pre_paid_ind = updateEntity.SetupStatusGuildDetailEntity.PrePaid == true ? 1 : 0,
                        @Pres_wga_ind = updateEntity.SetupStatusGuildDetailEntity.WGARoyalty == true ? 1 : 0,
                        @Pallguild_ind = updateEntity.SetupStatusGuildDetailEntity.AllGuildIndicator == true ? 1 : 0,
                        @PallEpisodes_ind = updateEntity.SetupStatusGuildDetailEntity.AllEpisodeIndicator == true ? 1 : 0
                    }, true, message);
                    break;
                default: break;
            }
            return updateObj.Entity;
        }
    }
}

