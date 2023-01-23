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
    public class DataStagingRequestStatusTest : TestBase<DataStagingRequestStatusController, IBLDataStagingRequestStatus, StubDataStagingRequestStatusController, DataStagingRequestStatusEntity>
    {
        [Fact]
        [Trait("Category", "DataStagingRequestStatusController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<DataStagingRequestStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<DataStagingRequestStatusEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "DataStagingRequestStatusController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<DataStagingRequestStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<DataStagingRequestStatusEntity>(),new ExceptionMessage()));
        }


        [Fact]
        [Trait("Category", "DataStagingRequestStatusController")]
        public void test_UpdateProcessMode_method()
        {
            mock.Setup(x => x.UpdateProcessMode(It.IsAny<int>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(GetController().UpdateProcessMode(It.IsAny<int>()));
        }

        [Fact]
        [Trait("Category", "DataStagingRequestStatusController")]
        public void test_UpdateRequestStatus_method()
        {
            mock.Setup(x => x.UpdateRequestStatus(It.IsAny<int>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(GetController().UpdateRequestStatus(It.IsAny<int>()));
        }
    
    }


    public class StubDataStagingRequestStatusController : DataStagingRequestStatusController
    {
        public StubDataStagingRequestStatusController(IBLDataStagingRequestStatus blDataStagingRequestStatus) : base(blDataStagingRequestStatus)
        {
        }

        public new List<DataStagingRequestStatusEntity> GridSearch(DataStagingRequestStatusEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new DataStagingRequestStatusEntity GetRecordDetail(DataStagingRequestStatusEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
}