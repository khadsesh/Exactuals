using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public class BLProductSearch : IBLProductSearch
    {
        private readonly IProductSearchTreeRepository _ProductSearchTreeRepo;

        public BLProductSearch(IProductSearchTreeRepository ProductSearchTreeRepo)
        {
            _ProductSearchTreeRepo = ProductSearchTreeRepo;
        }

        public List<ProductSearchTreeModel> ProductSearchTreeView(ProductSearchTreeModel searchContext, ExceptionMessage message)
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
            MainViewModel<ProductSearchTreeModel> ModelData = _ProductSearchTreeRepo.GetSPData(objparams, false, message);
            return ModelData.EntityList;
        }
    }
}