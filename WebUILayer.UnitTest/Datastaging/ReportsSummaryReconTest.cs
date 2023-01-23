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
    public class ReportsSummaryReconTest : TestBase<ReportsSummaryReconController, IBLReportsSummaryRecon, StubReportsSummaryReconController, ReportsSummaryReconEntity>
    {
        [Fact]
        [Trait("Category", "ReportsSummaryReconController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ReportsSummaryReconEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<ReportsSummaryReconEntity>(), new ExceptionMessage()));
        }
    }

    public class StubReportsSummaryReconController : ReportsSummaryReconController
    {
        public StubReportsSummaryReconController(IBLReportsSummaryRecon BLReportsSummaryRecon) : base(BLReportsSummaryRecon)
        {
        }
        public new List<ReportsSummaryReconEntity> GridSearch(ReportsSummaryReconEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
}