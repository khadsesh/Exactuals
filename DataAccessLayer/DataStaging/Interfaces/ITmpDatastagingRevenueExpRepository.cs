using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{

    public interface IRevenueExpenseDataSourceSearchRepository : IGenericSPRepository<DataSourceSearchEntity, npc_sp_stg_getsrc_dolst_Result> { }
    public interface IRevenueExpenseTitleSearchRepository : IGenericSPRepository<RevenueExpenseProductSearchEntity, npc_sp_stg_getprod_prodsearch_Result> { }
    public interface IRevenueExpenseTitleSearchSeriesDetailRepository : IGenericSPRepository<RevenueExpenseProductSearchEntity, npc_sp_com_getprod_lvlvals_Result> { }
    public interface IRevenueExpenseHeadingDetailRepository : IGenericSPRepository<RevenueExpenseHeadingDetailEntity, npc_sp_stg_getsrc_headingdetail_Result> { }
    public interface IRevenueExpenseDetailRepository : IGenericSPRepository<RevenueExpenseDetailEntity, npc_sp_stg_gettds_schdttot_Result> { }    
    public interface IRevenueExpenseProductDetailRepository : IGenericSPRepository<RevenueExpenseProductDetailEntity, npc_sp_stg_gettds_revexpsrch_lst_Result> { }
    public interface IDataStagingRevenueExpenseRevExpSearchRepository : IGenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexplst_Result> { }
    public interface IDataStagingRevenueExpenseProdCostSearchRepository : IGenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexpPClst_Result> { }
    public interface IDataStagingRevenueExpenseHomeVideoSearchRepository : IGenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_RevExphvLst_Result> { }
    public interface IDataStagingRevenueExpenseDetailRepository : IGenericSPRepository<DataStagingRevenuseExpenseDetailEntity, npc_sp_stg_getds_revexpdetail_Result> { }
    public interface IDataStagingRevenueExpenseTotalDetailsRepository : IGenericSPRepository<DataStagingRevenueExpenseTotalDetailsEntity, npc_sp_stg_getds_revexptot_Result> { }
}