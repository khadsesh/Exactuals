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
    public class SchedulingSuspendedSourceTest : TestBase<SchedulingSuspendedSourceController, IBLSchedulingSuspendedSource, StubSchedulingSuspendedSourceController, SchedulingSuspendedSourceEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingSuspendedSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetSchedulingSuspendedSource(It.IsAny<SchedulingSuspendedSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SchedulingSuspendedSourceGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSuspendedSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSuspendedSourceController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetSchedulingSuspendedSourceDetail(It.IsAny<SchedulingSuspendedSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingSuspendedSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSuspendedSourceController")]
        public void test_GetSuspendedStatus_method()
        {
            mock.Setup(x => x.GetSuspendedStatus(It.IsAny<SchedulingSuspendedSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem<SuspendedStatusEntity>);
            Assert.NotNull(GetController().GetSuspendedStatus(It.IsAny<SchedulingSuspendedSourceEntity>()));
        }
    }

    public class StubSchedulingSuspendedSourceController : SchedulingSuspendedSourceController
    {
        public StubSchedulingSuspendedSourceController(IBLSchedulingSuspendedSource BLSchedulingSuspendedSource) : base(BLSchedulingSuspendedSource)
        {
        }
        public new List<SchedulingSuspendedSourceGridModel> GridSearch(SchedulingSuspendedSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingSuspendedSourceEntity GetRecordDetail(SchedulingSuspendedSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
}