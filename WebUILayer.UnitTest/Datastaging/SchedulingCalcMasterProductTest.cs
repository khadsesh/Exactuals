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
    public class SchedulingCalcMasterProductTest : TestBase<SchedulingCalcMasterProductController, IBLSchedulingCalcMasterProductAndSource, StubSchedulingCalcMasterProductController, SchedulingCalcMasterProductAndSourceEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingCalcMasterProductController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingCalcMasterProductAndSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingCalcMasterProductAndSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterProductController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingCalcMasterProductAndSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingCalcMasterProductAndSourceEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSchedulingCalcMasterProductController : SchedulingCalcMasterProductController
    {
        public StubSchedulingCalcMasterProductController(IBLSchedulingCalcMasterProductAndSource blSchedulingCalcMasterProduct) : base(blSchedulingCalcMasterProduct)
        {
        }

        public new List<SchedulingCalcMasterProductAndSourceEntity> GridSearch(SchedulingCalcMasterProductAndSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingCalcMasterProductAndSourceEntity InternalUpdateExistingDetails(SchedulingCalcMasterProductAndSourceEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
}