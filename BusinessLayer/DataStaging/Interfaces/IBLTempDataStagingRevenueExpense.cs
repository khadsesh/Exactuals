using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLTempDataStagingRevenueExpense
    {
        List<RevenueExpenseProductSearchEntity> SearchRevenueExpenseProductType(RevenueExpenseProductSearchEntity searchContext, ExceptionMessage message);        
        List<DataSourceSearchEntity> GetRevenueExpenseDataSourceSearchList(DataSourceSearchEntity SearchContext, ExceptionMessage message);
        RevenueExpenseDetailEntity GetRevenueExpenseDetails(RevenueExpenseDetailEntity SearchContext, ExceptionMessage message);
        RevenueExpenseProductSearchEntity GetProductSeriesDeatils(RevenueExpenseProductSearchEntity searchContext, ExceptionMessage message);
        List<RevenueExpenseProductDetailEntity> GetRevenueExpenseSearchDetails(RevenueExpenseProductDetailEntity SearchContext, ExceptionMessage message);
        List<DataStagingRevenuseExpenseDetailEntity> GetDataStagingSRevenueExpenseSearchList(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message);
        DataStagingRevenuseExpenseDetailEntity GetDataStagingSRevenueExpenseDetail (DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message);
        DataStagingRevenueExpenseTotalDetailsEntity GetDataStagingRevenueExpenseTotalDetails(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message);
    }
}
