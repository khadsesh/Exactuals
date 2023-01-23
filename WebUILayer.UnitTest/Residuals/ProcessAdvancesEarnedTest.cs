using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;

public class ProcessAdvancesEarnedTest : TestBase<ProcessAdvancesEarnedController, IBLProcessAdvancesEarned, StubProcessAdvancesEarnedController, ProcessAdvancesEarnedEntity>
{
    [Fact]
    [Trait("Category", "ProcessAdvancesEarnedController")]
    public void test_GridSearch_method()
    {
        mock.Setup(x => x.GetRecordList(It.IsAny<ProcessAdvancesEarnedEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessAdvancesEarnedGridModel>);
        Assert.Single(GetController().GridSearch(It.IsAny<ProcessAdvancesEarnedEntity>(), new ExceptionMessage()));
    }
}

public class StubProcessAdvancesEarnedController : ProcessAdvancesEarnedController
{
    public StubProcessAdvancesEarnedController(IBLProcessAdvancesEarned bLProcessAdvancesEarned) : base(bLProcessAdvancesEarned)
    {
    }
    public new List<ProcessAdvancesEarnedGridModel> GridSearch(ProcessAdvancesEarnedEntity SearchContext, ExceptionMessage message)
    {
        return base.GridSearch(SearchContext, message);
    }
}