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
    public class SchedulingFeederSystemStatusTest : TestBase<SchedulingFeederSystemStatusController, IBLSchedulingFeederSystemStatus, StubSchedulingFeederSystemStatusController, SchedulingFeederSystemStatusEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingFeederSystemStatusController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetSchedulingFeederSystemList(It.IsAny<SchedulingFeederSystemStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SchedulingFeederSystemStatusGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingFeederSystemStatusEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingFeederSystemStatusController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetSchedulingFeederSystemDetail(It.IsAny<SchedulingFeederSystemStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingFeederSystemStatusEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSchedulingFeederSystemStatusController : SchedulingFeederSystemStatusController
    {
        public StubSchedulingFeederSystemStatusController(IBLSchedulingFeederSystemStatus blSchedulingFeederSystemStatus) : base(blSchedulingFeederSystemStatus)
        {
        }
        public new SchedulingFeederSystemStatusEntity GetRecordDetail(SchedulingFeederSystemStatusEntity searchModel, ExceptionMessage message)
        {
            return base.GetRecordDetail(searchModel, message);
        }

        public new List<SchedulingFeederSystemStatusGridModel> GridSearch(SchedulingFeederSystemStatusEntity searchModel, ExceptionMessage message)
        {
            return base.GridSearch(searchModel, message);
        }
    }
}