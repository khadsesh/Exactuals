using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;

public class SetupAvailabilityTest : TestBase<AvailabilityDatesController, IBLAvailabilityDates, StubAvailabilityDatesController, AvailabilityDatesEntity>
{
    [Fact]
    [Trait("Category", "SetupAvailabilityTest")]
    public void test_GridSearch_method()
    {
        mock.Setup(x => x.GetRecordList(It.IsAny<AvailabilityDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<AvailabilityDatesGridModel>);
        Assert.Single(GetController().GridSearch(It.IsAny<AvailabilityDatesEntity>(), new ExceptionMessage()));
    }

    [Fact]
    [Trait("Category", "SetupAvailabilityTest")]
    public void test_InternalUpdateExistingDetails_method()
    {
        mock.Setup(x => x.Update(It.IsAny<AvailabilityDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
        Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<AvailabilityDatesEntity>(), new ExceptionMessage()));
    }
}

public class StubAvailabilityDatesController : AvailabilityDatesController
{
    public StubAvailabilityDatesController(IBLAvailabilityDates bLAvailabilityDates) : base(bLAvailabilityDates)
    {
    }
    public new List<AvailabilityDatesGridModel> GridSearch(AvailabilityDatesEntity SearchContext, ExceptionMessage message)
    {
        return base.GridSearch(SearchContext, message);
    }
    public new AvailabilityDatesEntity GetRecordDetail(AvailabilityDatesEntity SearchContext, ExceptionMessage message)
    {
        return base.GetRecordDetail(SearchContext, message);
    }
    public new AvailabilityDatesEntity InternalUpdateExistingDetails(AvailabilityDatesEntity updatedEntity, ExceptionMessage message)
    {
        return base.InternalUpdateExistingDetails(updatedEntity, message);
    }
}