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
    public class ReportsFeedStatusTest : TestBase<ReportsFeedStatusController, IBLReportsFeedStatus, StubReportsFeedStatusController, ReportsFeedStatusEntity>
    {
        [Fact]
        [Trait("Category", "ReportsFeedStatusController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ReportsFeedStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<ReportsFeedStatusEntity>(), new ExceptionMessage()));
        }
    }

    public class StubReportsFeedStatusController : ReportsFeedStatusController
    {
        public StubReportsFeedStatusController(IBLReportsFeedStatus BLReportsFeedStatus) : base(BLReportsFeedStatus)
        {
        }
        public new List<ReportsFeedStatusEntity> GridSearch(ReportsFeedStatusEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
}