using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLProductDetail : IBLProductDetail
    {
        private readonly IProductDetailRepository _ProductDetailRepo;
        private readonly IProductSearchDetailRepository _ProductSearchDetailRepo;
        private readonly IProductSearchAdditionalDetailRepository _ProductSearchAdditionalDetailRepo;
        private readonly IProductDetailUpdateRepository _ProductDetailUpdateRepo;
        private readonly IProductGuildCompleteStatusRepository _ProductGuildCompleteStatusRepo;

        public BLProductDetail(IProductDetailRepository ProductDetailRepo, IProductSearchDetailRepository ProductSearchDetailRepo, IProductSearchAdditionalDetailRepository ProductSearchAdditionalDetailRepo, IProductDetailUpdateRepository ProductDetailUpdateRepo, IProductGuildCompleteStatusRepository ProductGuildCompleteStatusRepo)
        {
            _ProductDetailRepo = ProductDetailRepo;
            _ProductSearchDetailRepo = ProductSearchDetailRepo;
            _ProductSearchAdditionalDetailRepo = ProductSearchAdditionalDetailRepo;
            _ProductDetailUpdateRepo = ProductDetailUpdateRepo;
            _ProductGuildCompleteStatusRepo = ProductGuildCompleteStatusRepo;
        }

        public List<ProductGridModel> SearchProductDetail(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSearchType = searchContext.ResultViewType,
                @Prpt_group_cd = searchContext.ReportGroupCode,
                @SrchType = searchContext.SearchType,
                @PMPM_number_type = searchContext.MPMNumberType,
                @PMPM_number = searchContext.MPMNumber,
                @Pseries_desc = searchContext.SeriesDescription,
                @Pseason_desc = searchContext.SeasonDescription,
                @PEpisodeTitle = searchContext.EpisodeTitle,
                @Pproduct_type_cd = searchContext.ProductTypeCode == "null" ? null : searchContext.ProductTypeCode,
                @Pstk_id = searchContext.StakeholderId,
                @Ppicnbr = searchContext.PPCNumber,
                @Pshow_ind = searchContext.ShowIndex,
                @PDebug = searchContext.Debug
            };
            MainViewModel<ProductGridModel> ModelData = _ProductDetailRepo.GetSPData(objparams, false, message);
            return ModelData.EntityList;
        }

        public List<ProductDetailEntity> GetProductDetail(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProductDetailEntity> additionalModelData = _ProductSearchAdditionalDetailRepo.GetSPData(new { @product_id = searchContext.ProductId }, message);
            object objparams = new
            {
                @PSrchtype = additionalModelData.EntityList[0].Type == "SERIES" ? 1 : additionalModelData.EntityList[0].Type == "SEASON" ? 1 : additionalModelData.EntityList[0].Type == "EPISODE" ? 1 : 2,
                @Pproduct_id = searchContext.ProductId,
                @Pepisode_id = searchContext.ProductId
            };
            MainViewModel<ProductDetailEntity> ModelData = _ProductSearchDetailRepo.GetSPData(objparams, false, message);

            ModelData.EntityList[0].DomesticTheatricalReleaseDate = additionalModelData.EntityList[0].DomesticTheatricalReleaseDate;
            ModelData.EntityList[0].DomesticHighVideoReleaseDate = additionalModelData.EntityList[0].DomesticHighVideoReleaseDate;
            ModelData.EntityList[0].ForeignTheatricalReleaseDate = additionalModelData.EntityList[0].ForeignTheatricalReleaseDate;
            ModelData.EntityList[0].ForeignHighVideoReleaseDate = additionalModelData.EntityList[0].ForeignHighVideoReleaseDate;
            ModelData.EntityList[0].PrincipalPhotography = additionalModelData.EntityList[0].PrincipalPhotography;
            ModelData.EntityList[0].ShowSeriesDetails = false;
            #region  Series related
            if (additionalModelData.EntityList[0].Type.Trim() == "EPISODE" || additionalModelData.EntityList[0].Type.Trim() == "SERIES" || additionalModelData.EntityList[0].Type.Trim() == "SEASON")
            {
                ModelData.EntityList[0].Type = additionalModelData.EntityList[0].Type;
                ModelData.EntityList[0].SeriesTitle = additionalModelData.EntityList[0].SeriesTitle;
                ModelData.EntityList[0].SeasonTitle = additionalModelData.EntityList[0].SeasonTitle;
                ModelData.EntityList[0].EpisodeTitle = additionalModelData.EntityList[0].EpisodeTitle;
                ModelData.EntityList[0].SeasonNumber = additionalModelData.EntityList[0].SeasonNumber;
                ModelData.EntityList[0].SeasonYear = additionalModelData.EntityList[0].SeasonYear;
                ModelData.EntityList[0].Level = additionalModelData.EntityList[0].Level;
                ModelData.EntityList[0].ProductType = additionalModelData.EntityList[0].ProductType;
                ModelData.EntityList[0].EpisodeNumber = additionalModelData.EntityList[0].EpisodeNumber;
                ModelData.EntityList[0].TelecastDate = additionalModelData.EntityList[0].TelecastDate;
                ModelData.EntityList[0].PartEpisodeCount = additionalModelData.EntityList[0].PartEpisodeCount;
                ModelData.EntityList[0].EpisodeCount = additionalModelData.EntityList[0].EpisodeCount;
                ModelData.EntityList[0].MediaType = additionalModelData.EntityList[0].MediaType;
                ModelData.EntityList[0].ReportGroup = additionalModelData.EntityList[0].ReportGroup;
                ModelData.EntityList[0].FullTitle = additionalModelData.EntityList[0].FullTitle;
                ModelData.EntityList[0].Length = additionalModelData.EntityList[0].Length;
                ModelData.EntityList[0].Genre = additionalModelData.EntityList[0].Genre;
                ModelData.EntityList[0].PerformanceType = additionalModelData.EntityList[0].PerformanceType;
                ModelData.EntityList[0].MPMNumber = additionalModelData.EntityList[0].MPMNumber;
                ModelData.EntityList[0].ShowSeriesDetails = true;
            }

            #endregion
            objparams = new
            {
                @product_id = searchContext.ProductId
            };
            MainViewModel<ProductGuildCompleteStatus> GuildStatusModelData = _ProductGuildCompleteStatusRepo.GetSPData(objparams, message);
            ModelData.EntityList[0].GuildStatus = GuildStatusModelData.EntityList[0].Status;
            additionalModelData = null;
            GuildStatusModelData = null;

            return ModelData.EntityList;
        }

        public ProductDetailEntity UpdateProductDetail(ProductDetailEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ProductDetailEntity> ModelData = _ProductDetailUpdateRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(ProductDetailEntity newEntity, char v)
        {
            object objparams = new
            {
                @Psearch_type = newEntity.ResultViewType,
                @Productid = newEntity.ProductId,
                @Pepisode_id = newEntity.ProductId,
                @PProdTypecd = newEntity.ProductTypeCode,
                @PSrTypecd = newEntity.SeriesTypeCode,
                @Pgenrecd = newEntity.GenreCode,
                @Plencd = newEntity.ProductLengthType.ToDatabaseValue(),
                @Ppertypecd = newEntity.PerformanceTypeCode,
                @Pcoind = newEntity.CoProductionIndex,
                @PJointind = newEntity.JointVentureIndex,
                @Presind = newEntity.ResidualsForecastIndex,
                @PJdist = newEntity.JointDistributionIndex,
                @Presp_cd = newEntity.ResidualPaymentCode,
                @Pphoto_start_date = newEntity.PhotoBeginDate,
                @Pphoto_end_date = newEntity.PhotoEndDate,
                @Pmfm = newEntity.MadeForMarketCode,
                @Pr2m = newEntity.InitialReleaseToMarketCode,
                @Ppart_episode_cnt = newEntity.ParticipationEpisodeCount,
                @PCrcycd = newEntity.Currency

            };
            return objparams;
        }

        public List<ProductDetailEntity> GetProductDetailRes(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProductDetailEntity> ModelData = _ProductSearchAdditionalDetailRepo.GetSPData(new { @product_id = searchContext.ProductId }, message);
            if (ModelData.EntityList[0].Type.Trim() == "TITLE")
                ModelData.EntityList[0].ShowSeriesDetails = false;
            else
                ModelData.EntityList[0].ShowSeriesDetails = true;
            return ModelData.EntityList;
        }
    }
}