using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLTempDataStagingRevenueExpense : IBLTempDataStagingRevenueExpense
    {
        private readonly IRevenueExpenseDataSourceSearchRepository _RevenueExpenseDataSourceSearchRepo;
        private readonly IRevenueExpenseHeadingDetailRepository _RevenueExpenseHeadingDetailRepo;
        private readonly IRevenueExpenseDetailRepository _RevenueExpenseDetailRepo;
        private readonly IRevenueExpenseTitleSearchRepository _RevenueExpenseTitleSearchRepo;
        private readonly IRevenueExpenseTitleSearchSeriesDetailRepository _RevenueExpenseTitleSearchSeriesDetailRepo;
        private readonly IRevenueExpenseProductDetailRepository _RevenueExpenseProductDetailRepo;
        private readonly IDataStagingRevenueExpenseRevExpSearchRepository _DataStagingRevenueExpenseRevExpSearchRepo;
        private readonly IDataStagingRevenueExpenseProdCostSearchRepository _DataStagingRevenueExpenseProdCostSearchRepo;
        private readonly IDataStagingRevenueExpenseHomeVideoSearchRepository _DataStagingRevenueExpenseHomeVideoSearchRepo;
        private readonly IDataStagingRevenueExpenseDetailRepository _DataStagingRevenueExpenseDetailRepo;
        private readonly IDataStagingRevenueExpenseTotalDetailsRepository _DataStagingRevenueExpenseTotalDetailsRepo;

        public BLTempDataStagingRevenueExpense(
            IRevenueExpenseDataSourceSearchRepository RevenueExpenseDataSourceSearchRepo,
            IRevenueExpenseHeadingDetailRepository RevenueExpenseHeadingDetailRepo,
            IRevenueExpenseDetailRepository RevenueExpenseDetailRepo,
            IRevenueExpenseTitleSearchRepository RevenueExpenseTitleSearchRepository,
            IRevenueExpenseTitleSearchSeriesDetailRepository RevenueExpenseTitleSearchSeriesDetailRepo,
            IRevenueExpenseProductDetailRepository RevenueExpenseProductDetailRepo,
            IDataStagingRevenueExpenseRevExpSearchRepository DataStagingRevenueExpenseRevExpSearchRepo,
            IDataStagingRevenueExpenseProdCostSearchRepository DataStagingRevenueExpenseProdCostSearchRepo,
            IDataStagingRevenueExpenseHomeVideoSearchRepository DataStagingRevenueExpenseHomeVideoSearchRepo,
            IDataStagingRevenueExpenseDetailRepository DataStagingRevenueExpenseDetailRepository ,
            IDataStagingRevenueExpenseTotalDetailsRepository DataStagingRevenueExpenseTotalDetailsRepo
            )
        {
            _RevenueExpenseDataSourceSearchRepo = RevenueExpenseDataSourceSearchRepo;
            _RevenueExpenseHeadingDetailRepo = RevenueExpenseHeadingDetailRepo;
            _RevenueExpenseDetailRepo = RevenueExpenseDetailRepo;
            _RevenueExpenseTitleSearchRepo = RevenueExpenseTitleSearchRepository;
            _RevenueExpenseTitleSearchSeriesDetailRepo = RevenueExpenseTitleSearchSeriesDetailRepo;
            _RevenueExpenseProductDetailRepo = RevenueExpenseProductDetailRepo;
            _DataStagingRevenueExpenseRevExpSearchRepo = DataStagingRevenueExpenseRevExpSearchRepo;
            _DataStagingRevenueExpenseProdCostSearchRepo = DataStagingRevenueExpenseProdCostSearchRepo;
            _DataStagingRevenueExpenseHomeVideoSearchRepo = DataStagingRevenueExpenseHomeVideoSearchRepo;
            _DataStagingRevenueExpenseDetailRepo = DataStagingRevenueExpenseDetailRepository;
            _DataStagingRevenueExpenseTotalDetailsRepo  = DataStagingRevenueExpenseTotalDetailsRepo;
    }

        public List<DataSourceSearchEntity> GetRevenueExpenseDataSourceSearchList(DataSourceSearchEntity SearchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pdata_origin_source_cd = SearchContext.DataOriginSourceCode
            };
            MainViewModel<DataSourceSearchEntity> ModelData = _RevenueExpenseDataSourceSearchRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public List<RevenueExpenseProductSearchEntity> SearchRevenueExpenseProductType(RevenueExpenseProductSearchEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @search_type = searchContext.SearchType,
                @arg1_category = searchContext.Arg1Category,
                @arg1_criteria = searchContext.Arg1Criteria,
                @arg1_value = searchContext.Arg1Value,
                @arg2_category = searchContext.Arg2Category,
                @arg2_criteria = searchContext.Arg2Criteria,
                @arg2_value = searchContext.Arg2Value,
                @property_pit1800id_parent = DBNull.Value,
                @show_ind = searchContext.ShowIndicator,
                @start_date = DBNull.Value,
                @PDir = searchContext.Direction ,
                @POld_pitid = searchContext.OldPitId,
                @POld_prdid = searchContext.OldProductId,
                @Pold_prd_title = searchContext.OldProductTitle,
                @Pold_sys_title = searchContext.OldSysTitle,
                @PDebug = 0
            };

            MainViewModel<RevenueExpenseProductSearchEntity> ModelData = _RevenueExpenseTitleSearchRepo.GetSPData(objParams, message);
            return ModelData.EntityList;
        }

        public RevenueExpenseProductSearchEntity GetProductSeriesDeatils(RevenueExpenseProductSearchEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @product_id = searchContext.ProductId,
                @level = searchContext.PDLevel
            };
            MainViewModel<RevenueExpenseProductSearchEntity> ModelData = _RevenueExpenseTitleSearchSeriesDetailRepo.GetSPData(objParams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public RevenueExpenseDetailEntity GetRevenueExpenseDetails(RevenueExpenseDetailEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Ptable_ind = searchContext.TableIndicator,
                @Pschedule_id = searchContext.ScheduleId,
                @Psource_schedule_id = searchContext.SourceScheduleId,
                @Psource_schedule_list = searchContext.SourceScheduleList
            };
            MainViewModel<RevenueExpenseDetailEntity> ModelData = _RevenueExpenseDetailRepo.GetSPData(objParams, true, message);
            RevenueExpenseDetailEntity revenueExpenseDetailEntity = ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : new RevenueExpenseDetailEntity(); ;
            revenueExpenseDetailEntity.RevenueExpenseHeadingDetailEntity = GetRevenueExpenseHeadingDetails(searchContext, message);
            return revenueExpenseDetailEntity;
        }

        private RevenueExpenseHeadingDetailEntity GetRevenueExpenseHeadingDetails(RevenueExpenseDetailEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Pschedule_id = searchContext.ScheduleId,
                @Psource_schedule_id = searchContext.SourceScheduleId,
            };

            MainViewModel<RevenueExpenseHeadingDetailEntity> ModelData = _RevenueExpenseHeadingDetailRepo.GetSPData(objParams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<RevenueExpenseProductDetailEntity> GetRevenueExpenseSearchDetails(RevenueExpenseProductDetailEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Ptype_ind = searchContext.SearchParameter.TypeIndicator,
                @Pschedule_id = searchContext.SearchParameter.ScheduleId,
                @Psource_schedule_id = searchContext.SearchParameter.SourceScheduleId,
                @Psource_schedule_list = searchContext.SearchParameter.SourceScheduleList,
                @Pproduct_id = searchContext.SearchParameter.ProductId,
                @Plabel_cd = searchContext.SearchParameter.LabelCode,
                @Ppit1800_id_child = searchContext.SearchParameter.PIT1800IdChild,
                @Pgl_source_cd = searchContext.SearchParameter.GLSourceCode,
                @Pgl_cd = searchContext.SearchParameter.GLCode,
                @Pterr_cd = searchContext.SearchParameter.TerritoryCode,
                @Pcontract_id = searchContext.SearchParameter.ContractId,
                @Plicense_id = searchContext.SearchParameter.LicenseId,
                @Pdata_origin_source_cd = searchContext.SearchParameter.DataOriginSourceCd,
                @Pdata_origin_cd = searchContext.SearchParameter.DataOriginCode,
                @Pdist_channel_id = searchContext.SearchParameter.DistributorChannelId,
                @Pmfm_cd = searchContext.SearchParameter.MFMCode,
                @Pr2m_cd = searchContext.SearchParameter.R2MCode,
                @Pmeas_type_cd = searchContext.SearchParameter.MeasureTypeCode,
                @Psort_type = searchContext.SearchParameter.SortType,
                @PDir = searchContext.Direction,
                @Pold_temp_id = searchContext.OldTempId,
                @Pold_sort_val = searchContext.SearchParameter.OldSortValue,
                @PDebug = 0
            };
            MainViewModel<RevenueExpenseProductDetailEntity> ModelData = _RevenueExpenseProductDetailRepo.GetSPData(objParams, true, message);
            return ModelData.EntityList;
        }

        public List<DataStagingRevenuseExpenseDetailEntity> GetDataStagingSRevenueExpenseSearchList(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message)
        {
            switch (SearchContext.TypeIndicator)
            {
                case "R":
                    object objParams = new
                    {
                        @Ptype_ind = SearchContext.TypeIndicator,
                        @PProduct_id = SearchContext.ProductId,
                        @PCal_src_Cd = SearchContext.CalaculateSourceCode,
                        @PDay_id = SearchContext.DayId,
                        @Plabel_cd = SearchContext.LabelCode,
                        @Ppit1800_child_id = SearchContext.PIT1800IdChild,
                        @Pgl_source_cd = SearchContext.GLSourceCode,
                        @Pgl_cd = SearchContext.GLCode,
                        @PTerr_cd = SearchContext.TerritoryCode,
                        @Pcontract_id = SearchContext.ContractId,
                        @Plicense_id = SearchContext.LicenseId,
                        @Pdata_origin_source_cd = SearchContext.DataOriginSourceCd,
                        @Pdata_origin_cd = SearchContext.DataOriginCode,
                        @Pdist_channel_id = SearchContext.DistributorChannelId,
                        @PMfm_cd = SearchContext.MFMCode,
                        @PR2m_cd = SearchContext.R2MCode,
                        @PMeasure_Type_cd = SearchContext.MeasureTypeCode,
                        @Psort_type = SearchContext.SortType,
                        @PDir = SearchContext.Direction,
                        @POld_Revenue_id = SearchContext.OldRevenueId,
                        @Pold_sort_val = SearchContext.OldSortValue,
                        @PDebug = SearchContext.Debug
                    };
                    return _DataStagingRevenueExpenseRevExpSearchRepo.GetSPData(objParams, true, message).EntityList;
                case "P":
                    object objParamsProdCost = new
                    {
                        @Ptype_ind = SearchContext.TypeIndicator,
                        @PProduct_id = SearchContext.ProductId,
                        @PCal_src_Cd = SearchContext.CalaculateSourceCode,
                        @PDay_id = SearchContext.DayId,
                        @Plabel_cd = SearchContext.LabelCode,
                        @Ppit1800_child_id = SearchContext.PIT1800IdChild,
                        @Pgl_source_cd = SearchContext.GLSourceCode,
                        @Pgl_cd = SearchContext.GLCode,
                        @PTerr_cd = SearchContext.TerritoryCode,
                        @Pcontract_id = SearchContext.ContractId,
                        @Plicense_id = SearchContext.LicenseId,
                        @Pdata_origin_source_cd = SearchContext.DataOriginSourceCd,
                        @Pdata_origin_cd = SearchContext.DataOriginCode,
                        @Pdist_channel_id = SearchContext.DistributorChannelId,
                        @PMfm_cd = SearchContext.MFMCode,
                        @PR2m_cd = SearchContext.R2MCode,
                        @PMeasure_Type_cd = SearchContext.MeasureTypeCode,
                        @Psort_type = SearchContext.SortType,
                        @PDir = SearchContext.Direction,
                        @POld_id = SearchContext.OldRevenueId,
                        @Pold_sort_val = SearchContext.OldSortValue,
                        @PDebug = SearchContext.Debug
                    };
                    return _DataStagingRevenueExpenseProdCostSearchRepo.GetSPData(objParamsProdCost, true, message).EntityList;
                case "H":
                    object objParamsHomeVideo = new
                    {
                        @Ptype_ind = SearchContext.TypeIndicator,
                        @PProduct_id = SearchContext.ProductId,
                        @PCal_src_Cd = SearchContext.CalaculateSourceCode,
                        @PDay_id = SearchContext.DayId,
                        @Plabel_cd = SearchContext.LabelCode,
                        @Ppit1800_child_id = SearchContext.PIT1800IdChild,
                        @Pgl_source_cd = SearchContext.GLSourceCode,
                        @Pgl_cd = SearchContext.GLCode,
                        @PTerr_cd = SearchContext.TerritoryCode,
                        @Pcontract_id = SearchContext.ContractId,
                        @Plicense_id = SearchContext.LicenseId,
                        @Pdata_origin_source_cd = SearchContext.DataOriginSourceCd,
                        @Pdata_origin_cd = SearchContext.DataOriginCode,
                        @Pdist_channel_id = SearchContext.DistributorChannelId,
                        @PMfm_cd = SearchContext.MFMCode,
                        @PR2m_cd = SearchContext.R2MCode,
                        @PMeasure_Type_cd = SearchContext.MeasureTypeCode,
                        @Psort_type = SearchContext.SortType,
                        @PDir = SearchContext.Direction,
                        @POld_homevideo_id = SearchContext.OldRevenueId,
                        @Pold_sort_val = SearchContext.OldSortValue,
                        @PDebug = SearchContext.Debug
                    };
                    return _DataStagingRevenueExpenseHomeVideoSearchRepo.GetSPData(objParamsHomeVideo, true, message).EntityList;
                default: return null;
            }
        }

        public DataStagingRevenuseExpenseDetailEntity GetDataStagingSRevenueExpenseDetail(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @PType_ind = SearchContext.TypeIndicator,
                @PID = SearchContext.RevenueId
            };
            MainViewModel<DataStagingRevenuseExpenseDetailEntity> ModelData = _DataStagingRevenueExpenseDetailRepo.GetSPData(objParams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public DataStagingRevenueExpenseTotalDetailsEntity GetDataStagingRevenueExpenseTotalDetails(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Ptype_ind = SearchContext.TypeIndicator,
                @PProduct_id = SearchContext.ProductId,
                @Ppit1800_id_child = SearchContext.PIT1800IdChild,
                @PCal_Src_Cd = SearchContext.CalaculateSourceCode,
                @PDay_id = SearchContext.DayId,
                @Pgl_source_cd = SearchContext.GLSourceCode,
                @Pgl_cd = SearchContext.GLCode,
                @PTerr_cd = SearchContext.TerritoryCode,
                @PMfm_cd = SearchContext.MFMCode,
                @PR2m_cd = SearchContext.R2MCode,
                @PMeasure_Type_cd = SearchContext.MeasureTypeCode
            };
            MainViewModel<DataStagingRevenueExpenseTotalDetailsEntity> ModelData = _DataStagingRevenueExpenseTotalDetailsRepo.GetSPData(objParams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
    }
}