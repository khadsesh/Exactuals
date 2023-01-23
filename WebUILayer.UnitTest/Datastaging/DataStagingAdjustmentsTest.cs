using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.DataStaging;
using WebUILayer.UnitTest.Common;
using WebUILayer.Utilities;
using Xunit;

namespace WebUILayer.UnitTest.Datastaging
{
    public class DataStagingAdjustmentsTest : TestBase<DataStagingAdjustmentsController, IBLDataStagingAdjustments, StubDataStagingAdjustmentsController, DataStagingAdjustmentsEntity>
    {
        [Fact]
        [Trait("Category", "DataStagingAdjustmentsController")]
        public void test_GridSearch_method()
        {    
            mock.Setup(x => x.GetDataStagingAdjustmentsList(It.IsAny<DataStagingAdjustmentsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetConfigController(new Mock<IConfig>()).GridSearch(It.IsAny<DataStagingAdjustmentsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "DataStagingAdjustmentsController")]
        public void test_GetRecordDetail_method()
        {
            //mockConfig = new Mock<IConfig>();
            //mock.Setup(x => x.GetDetail(It.IsAny<DataStagingAdjustmentsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            //mockConfig.Setup(c => c.STGAdjustmentFolderPath).Returns("path");
            //Assert.NotNull(GetConfigController(mockConfig).GetRecordDetail(It.IsAny<DataStagingAdjustmentsEntity>(), new ExceptionMessage()));
        }
    }

    public class StubDataStagingAdjustmentsController : DataStagingAdjustmentsController
    {
		 
        public StubDataStagingAdjustmentsController(IBLDataStagingAdjustments blDataStagingAdjustments, IConfig config) : base(blDataStagingAdjustments,config)
        {
        }

        public new List<DataStagingAdjustmentsEntity> GridSearch(DataStagingAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new DataStagingAdjustmentsEntity GetRecordDetail(DataStagingAdjustmentsEntity searchModel, ExceptionMessage message)
        {
            return base.GetRecordDetail(searchModel, message);
        }
    }
}