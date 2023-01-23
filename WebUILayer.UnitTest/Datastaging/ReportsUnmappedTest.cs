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
    public class ReportsUnmappedTest : TestBase<ReportsUnmappedController, IBLReportsUnmapped, StubReportsUnmappedController, ReportsUnmappedEntity>
    {
        [Fact]
        [Trait("Category", "ReportsUnmappedController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ReportsUnmappedEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<ReportsUnmappedEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ReportsUnmappedController")]
        public void test_SaveOutputGLCode_method()
        {
            mock.Setup(x => x.ReportsUnmappedEmail(It.IsAny<ReportsUnmappedEntity>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(GetController().ReportsUnmappedEmail(It.IsAny<ReportsUnmappedEntity>()));
        }
    }

    public class StubReportsUnmappedController : ReportsUnmappedController
    {
        public StubReportsUnmappedController(IBLReportsUnmapped bLReportsUnmapped) : base(bLReportsUnmapped)
        {
        }

        public new List<ReportsUnmappedEntity> GridSearch(ReportsUnmappedEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
}