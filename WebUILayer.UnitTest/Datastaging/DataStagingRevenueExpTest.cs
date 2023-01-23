using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.DataStaging;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Datastaging
{
    public class DataStagingRevenueExpTest : TestBase<DataStagingRevenueExpController, IBLTempDataStagingRevenueExpense, StubDataStagingRevenueExpController, DataStagingRevenuseExpenseDetailEntity>
    {
        [Fact]
        [Trait("Category", "DataStagingRevenueExpController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetDataStagingSRevenueExpenseSearchList(It.IsAny<DataStagingRevenuseExpenseDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<DataStagingRevenuseExpenseDetailEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "DataStagingRevenueExpController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetDataStagingSRevenueExpenseDetail(It.IsAny<DataStagingRevenuseExpenseDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<DataStagingRevenuseExpenseDetailEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "DataStagingRevenueExpController")]
        public void test_GetRevExpTotalDetails_method()
        {
            //mock.Setup(x => x.GetDataStagingRevenueExpenseTotalDetails(It.IsAny<DataStagingRevenuseExpenseDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem<DataStagingRevenueExpenseTotalDetailsEntity>);
            //Assert.Single(GetController().GetRevExpTotalDetails(It.IsAny<DataStagingRevenuseExpenseDetailEntity>()).EntityList);
        }
    }

    public class StubDataStagingRevenueExpController : DataStagingRevenueExpController
    {
        public StubDataStagingRevenueExpController(IBLTempDataStagingRevenueExpense bLTempDataStagingRevenueExpense) : base(bLTempDataStagingRevenueExpense)
        {
        }
        public new List<DataStagingRevenuseExpenseDetailEntity> GridSearch(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new DataStagingRevenuseExpenseDetailEntity GetRecordDetail(DataStagingRevenuseExpenseDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
}