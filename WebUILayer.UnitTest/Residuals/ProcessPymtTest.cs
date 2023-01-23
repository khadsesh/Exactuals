using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Residuals
{
    public class ProcessPymtTest : TestBase<ProcessPymtController, IBLProcessPymt, StubProcessPymtController, ProcessPymtEntity>
    {
        [Fact]
        [Trait("Category", "ProcessPymtController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessPymtEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessPymtGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessPymtEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessPymtController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<ProcessPymtEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProcessPymtEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessPymtController : ProcessPymtController
    {
        public StubProcessPymtController(IBLProcessPymt bLProcessPymt) : base(bLProcessPymt)
        {
        }
        public new List<ProcessPymtGridModel> GridSearch(ProcessPymtEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessPymtEntity GetRecordDetail(ProcessPymtEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
}