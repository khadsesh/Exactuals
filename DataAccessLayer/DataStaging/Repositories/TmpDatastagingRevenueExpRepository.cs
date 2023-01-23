using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class RevenueExpenseDataSourceSearchRepository : GenericSPRepository<DataSourceSearchEntity, npc_sp_stg_getsrc_dolst_Result>, IRevenueExpenseDataSourceSearchRepository
    {
        public RevenueExpenseDataSourceSearchRepository() : base(DataStagingProcNames.RevenueExpenseDataSourceSearchRepository)
        {
        }
        protected override List<DataSourceSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_dolst_Result> spResult)
        {
            return (from a in spResult
                    select new DataSourceSearchEntity
                    {
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        CommonCode = a.common_cd,
                        DataOriginDesc = a.data_origin_desc
                    }).ToList();
        }
    }
    public class RevenueExpenseHeadingDetailRepository : GenericSPRepository<RevenueExpenseHeadingDetailEntity, npc_sp_stg_getsrc_headingdetail_Result>, IRevenueExpenseHeadingDetailRepository
    {
        public RevenueExpenseHeadingDetailRepository() : base(DataStagingProcNames.RevenueExpenseHeadingDetailRepository)
        {
        }
        protected override List<RevenueExpenseHeadingDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_headingdetail_Result> spResult)
        {
            return (from a in spResult
                    select new RevenueExpenseHeadingDetailEntity
                    {
                        AddEdit = a.add_edit,
                        CalenderSourceCode = a.cal_source_cd,
                        FrequencyCode = a.frequency_cd,
                        FrequencyDesc = a.frequency_desc,
                        NoSourceIndicator = a.no_source_ind,
                        QuantityTypeCode = a.qty_type_cd,
                        QuantityTypeDescription = a.qty_type_desc,
                        SourceCode = a.source_cd,
                        SourceScheduleDateTime = a.source_schedule_date_time,
                        SourceTypeCodeOverrideDesc = a.source_type_cd_override_desc,
                        SourceTypeDescription = a.source_type_desc,
                        Status = a.status
                    }).ToList();
        }
    }

    public class RevenueExpenseDetailRepository : GenericSPRepository<RevenueExpenseDetailEntity, npc_sp_stg_gettds_schdttot_Result>, IRevenueExpenseDetailRepository
    {
        public RevenueExpenseDetailRepository() : base(DataStagingProcNames.RevenueExpenseDetailRepository)
        {
        }

        protected override List<RevenueExpenseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_gettds_schdttot_Result> spResult)
        {
            return (from a in spResult
                    select new RevenueExpenseDetailEntity
                    {
                        ActualDebitDollar = a.adb_dlr,
                        ActualCreditDollar = a.acr_dlr,
                        ActualDebitDollarCount = a.adb_dlr_cnt,
                        ErrorDebitDollar = a.edb_dlr,
                        ErrorCreditDollar = a.ecr_dlr,
                        ErrorDebitDollarCount = a.edb_dlr_cnt,
                        ErrorCreditDollarCount = a.ecr_dlr_cnt,
                        ActualDebitUnit = a.edb_unt,
                        ActualCreditUnit = a.ecr_unt,
                        ActualDebitUnitCount = a.adb_unt_cnt,
                        ActualCreditDollarCount = a.acr_unt_cnt,
                        ErrorDebitUnit = a.edb_unt,
                        ErrorCreditUnit = a.ecr_unt,
                        ErrorDebitUnitCount = a.edb_unt_cnt,
                        ErrorCreditUnitCount = a.ecr_unt_cnt,
                        SourceScheduleId = a.source_schedule_id,
                        SourceScheduleSateTime = a.source_schedule_date_time
                    }).ToList();
        }
    }

    public class RevenueExpenseTitleSearchRepository : GenericSPRepository<RevenueExpenseProductSearchEntity, npc_sp_stg_getprod_prodsearch_Result>, IRevenueExpenseTitleSearchRepository
    {
        public RevenueExpenseTitleSearchRepository() : base(DataStagingProcNames.RevenueExpenseTitleSearchRepository)
        {
        }
        protected override List<RevenueExpenseProductSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getprod_prodsearch_Result> spResult)
        {
            return (from a in spResult
                    select new RevenueExpenseProductSearchEntity
                    {
                        PIT1800Id = a.pit1800_id,
                        GenNumber = a.sgenno,
                        SystemTitle = a.systitle,
                        SystemNumberId = a.sysnumid,
                        PictureNumber = a.picnbr,
                        SystemProduct = a.sysprod,
                        UPDNumber = a.updnbr,
                        EffectiveDate1 = a.eff_dt1,
                        ExpireDate1 = a.exp_dt1,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        EraProductTypeDesc = a.era_product_type_desc,
                        PDLevel = a.PDLevel,
                        StartYear = a.StartYear,
                        SeasonYear = a.season_yr,
                        Label = a.label,
                        LabelDescription = a.label_desc,
                        SelectionId = a.selection_id,
                        MFMCode = a.mfm_cd,
                        EffectiveDate2 = a.eff_dt2,
                        ExpireDate2 = a.exp_dt2,
                        ColorIndicator = a.color_ind
                    }).ToList();
        }
    }

    public class RevenueExpenseTitleSearchSeriesDetailRepository : GenericSPRepository<RevenueExpenseProductSearchEntity, npc_sp_com_getprod_lvlvals_Result>, IRevenueExpenseTitleSearchSeriesDetailRepository
    {
        public RevenueExpenseTitleSearchSeriesDetailRepository() : base(DataStagingProcNames.RevenueExpenseTitleSearchSeriesDetailRepository, true)
        {
        }
        protected override List<RevenueExpenseProductSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprod_lvlvals_Result> spResult)
        {
            return (from a in spResult
                    select new RevenueExpenseProductSearchEntity
                    {
                        SeriesProductId = a.product_id_1,
                        SeriesTitle = a.product_title_1,
                        SeasonProductId = a.product_id_2,
                        SeasonTitle = a.product_title_2,
                        EpisodeProductId = a.product_id_3,
                        EpisodeTitle = a.product_title_3,
                        PDLevel = a.lvl
                    }).ToList();
        }
    }

    public class RevenueExpenseProductDetailRepository : GenericSPRepository<RevenueExpenseProductDetailEntity, npc_sp_stg_gettds_revexpsrch_lst_Result>, IRevenueExpenseProductDetailRepository
    {
        public RevenueExpenseProductDetailRepository() : base(DataStagingProcNames.RevenueExpenseSearchDetailRepository)
        {
        }

        protected override List<RevenueExpenseProductDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_gettds_revexpsrch_lst_Result> spResult)
        {
            return (from a in spResult
                    select new RevenueExpenseProductDetailEntity
                    {
                        TempRevenueId = a.temp_revenue_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        SelectionId = a.selection_id,
                        SelectionTitle = a.selection_title,
                        GLSourceCode = a.gl_source_cd,
                        GLCode = a.gl_cd,
                        GLDescription = a.gl_desc,
                        GLTolIndicator = a.tol_ind,
                        TerritoryCode = a.terr_cd,
                        TerritoryName = a.terr_nm,
                        MFMCode = a.mfm_cd,
                        R2MCode = a.r2m_cd,
                        ProductAllocationIndicator = a.prod_alloc_ind,
                        TerritoryAllococationIndicator = a.terr_alloc_ind,
                        SelectionAllocationIndicator = a.sel_alloc_ind,
                        PropertyAllocationIndicator = a.prop_alloc_ind,
                        QTYTypeCode = a.qty_type_cd,
                        QuantityTypeDescription = a.qty_type_desc,
                        DollarAmount = a.dollar_amt,
                        UnitAmount = a.unit_amt,
                        LicenseSourceCode = a.license_source_cd,
                        LicenseCode = a.license_cd,
                        ContractSourceCode = a.contract_source_cd,
                        ContractCode = a.contract_cd,
                        SourceScheduleId = a.source_schedule_id,
                        CategoryAllocIndicator = a.categ_alloc_ind,
                        PIT1800Id = a.pit1800_id
                    }).ToList();
        }
    }

    #region Data Staging
    public class DataStagingRevenueExpenseRevExpSearchRepository : GenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexplst_Result>, IDataStagingRevenueExpenseRevExpSearchRepository
    {
        public DataStagingRevenueExpenseRevExpSearchRepository() : base(DataStagingProcNames.DSRevenueExpenseSearchRepository)
        {
        }
        protected override List<DataStagingRevenuseExpenseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_revexplst_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRevenuseExpenseDetailEntity
                    {
                        RevenueId = a.revenue_id,
                        ProductTitle = a.product_Title,
                        SelectionId = a.selection_id,
                        SelectionTitle = a.selection_title,
                        GLSourceCode = a.gl_source_cd,
                        GLDescription = a.gl_desc,
                        TerritoryCode = a.terr_type_cd,
                        TerritoryName = a.Terr_nm,
                        MFMCode = a.mfm_Cd,
                        R2MCode = a.r2m_cd,
                        Alloc = a.alloc,
                        Adjustment = a.adj,
                        QTYTypeCode = a.Qty_Type,
                        DollarAmount = a.dollar_amt,
                        UnitNet = a.unit_net,
                        LicenseSourceCode = a.Lic_Src,
                        LicenseCode = a.Lic_Code,
                        ContractSourceCode = a.Contract_src,
                        ContractCode = a.Contract_code,
                        DayId = a.day_id.ToString()
                    }).ToList();
        }
    }
    public class DataStagingRevenueExpenseProdCostSearchRepository : GenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexpPClst_Result>, IDataStagingRevenueExpenseProdCostSearchRepository
    {
        public DataStagingRevenueExpenseProdCostSearchRepository() : base(DataStagingProcNames.DSRevenueExpenseProdCostSearchRepository)
        {
        }
        protected override List<DataStagingRevenuseExpenseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_revexpPClst_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRevenuseExpenseDetailEntity
                    {
                        TempRevenueId = a.prodcost_id,
                        ProductTitle = a.product_Title,
                        SelectionId = a.selection_id,
                        SelectionTitle = a.selection_title,
                        GLSourceCode = a.gl_source_cd,
                        GLDescription = a.gl_desc,
                        TerritoryCode = a.terr_type_cd,
                        TerritoryName = a.Terr_nm,
                        MFMCode = a.mfm_Cd,
                        R2MCode = a.r2m_cd,
                        Alloc = a.alloc,
                        Adjustment = a.adj,
                        QTYTypeCode = a.Qty_Type,
                        DollarAmount = a.dollar_amt,
                        UnitNet = a.unit_net,
                        LicenseSourceCode = a.Lic_Src,
                        LicenseCode = a.Lic_Code,
                        ContractSourceCode = a.Contract_src,
                        ContractCode = a.Contract_code,
                        DayId = a.day_id.ToString()
                    }).ToList();
        }
    }
    public class DataStagingRevenueExpenseHomeVideoSearchRepository : GenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_RevExphvLst_Result>, IDataStagingRevenueExpenseHomeVideoSearchRepository
    {
        public DataStagingRevenueExpenseHomeVideoSearchRepository() : base(DataStagingProcNames.DSRevenueExpenseHomeVedioSearchRepository)
        {
        }
        protected override List<DataStagingRevenuseExpenseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_RevExphvLst_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRevenuseExpenseDetailEntity
                    {
                        TempRevenueId = a.homevideo_id,
                        ProductTitle = a.product_Title,
                        SelectionId = a.selection_id,
                        SelectionTitle = a.selection_title,
                        GLSourceCode = a.gl_source_cd,
                        GLDescription = a.gl_desc,
                        TerritoryCode = a.terr_type_cd,
                        TerritoryName = a.Terr_nm,
                        MFMCode = a.mfm_Cd,
                        R2MCode = a.r2m_cd,
                        Alloc = a.alloc,
                        Adjustment = a.adj,
                        QTYTypeCode = a.Qty_Type,
                        DollarAmount = a.dollar_amt,
                        UnitNet = a.unit_net,
                        LicenseSourceCode = a.Lic_Src,
                        LicenseCode = a.Lic_Code,
                        ContractSourceCode = a.Contract_src,
                        ContractCode = a.Contract_code,
                        DayId = a.day_id.ToString()
                    }).ToList();
        }
    }

    public class DataStagingRevenueExpenseDetailRepository : GenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexpdetail_Result>, IDataStagingRevenueExpenseDetailRepository
    {
        public DataStagingRevenueExpenseDetailRepository() : base(DataStagingProcNames.DSRevenueExpenseDetailRepository,true)
        {
        }
        protected override List<DataStagingRevenuseExpenseDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_revexpdetail_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRevenuseExpenseDetailEntity
                    {
                        RevenueId = a.revenue_id,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        LabelCode = a.label_cd,
                        LabelDescription = a.label_desc,
                        PIT1800Id = a.pit1800_id.GetValueOrDefault(),
                        sGenNumber = a.sgenno,
                        SystemNumberId = a.sysnumid,
                        SystemProduct = a.sysprod,
                        updNumber = a.updnbr,
                        GLSourceCode = a.gl_source_cd,
                        GLCode = a.gl_cd,
                        GLDescription = a.gl_desc,
                        TerritoryCode = a.terr_cd,
                        TerritotyTypeCode = a.terr_type_Cd,
                        TerritoryName = a.terr_nm,
                        ContractSourceCode = a.contract_source_Cd,
                        ContractCode = a.contract_cd,
                        ContractDescription = a.contract_desc,
                        LicenseSourceCode = a.license_source_Cd,
                        LicenseCode = a.license_cd,
                        licenseName = a.license_name,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginCode = a.data_origin_cd,
                        DataOriginDescriptione = a.data_origin_desc,
                        DistributionChannel = a.distribution_channel,
                        MFMCode = a.mfm_Cd,
                        R2MCode = a.r2m_cd,
                        CalSourceCode = a.cal_source_cd,
                        FrequencyCode = a.frequency_cd,
                        DayId = a.day_id,
                        OriginalCalSourceCode = a.orig_cal_source_cd,
                        OriginalDayId = a.orig_day_id,
                        CommonCode1 = a.common_cd_1,
                        CommonCode2 = a.common_Cd_2,
                        DollarAmount = a.dollar_amt,
                        AdjDollarAmount = a.adj_dollar_amt,
                        UnitDollarAmount = a.unit_dollar_amt,
                        UnitAdjDollarAmount = a.unit_adj_dollar_amt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                    }).ToList();
        }
    }

    public class DataStagingRevenueExpenseTotalDetailsRepository : GenericSPRepository<DataStagingRevenueExpenseTotalDetailsEntity, npc_sp_stg_getds_revexptot_Result>, IDataStagingRevenueExpenseTotalDetailsRepository
    {
        public DataStagingRevenueExpenseTotalDetailsRepository() : base(DataStagingProcNames.DSRevenueExpenseTotalDetailsRepository)
        {
        }
        protected override List<DataStagingRevenueExpenseTotalDetailsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getds_revexptot_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingRevenueExpenseTotalDetailsEntity
                    {
                        DollarCr = a.DollarCr,
                        DollarDr = a.DollarDr,
                        UnitDr = a.UnitDr,
                        UnitCr = a.UnitCr,
                        DollarCntCr = a.DollarCntCr,
                        DollarCntDr = a.DollarCntDr,
                        AdjCr = a.AdjCr,
                        AdjDr = a.AdjDr,
                        AdjUnitDr = a.AdjUnitDr,
                        AdjUnitCr = a.AdjUnitCr,
                        AdjCntCr = a.AdjCntCr,
                        AdjCntDr = a.AdjCntDr
                    }).ToList();
        }
    }
    #endregion
}