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
    public class SchedulingCalcMasterTerritoryTest : TestBase<SchedulingCalcMasterTerritoryController, IBLSchedulingCalcMasterTerritory, StubSchedulingCalcMasterTerritoryController, SchedulingCalcMasterTerritoryEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingCalcMasterTerritoryController")]
        public void test_GridSearch_method()
        {
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterTerritoryController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingCalcMasterTerritoryEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingCalcMasterTerritoryEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSchedulingCalcMasterTerritoryController : SchedulingCalcMasterTerritoryController
    {
        public StubSchedulingCalcMasterTerritoryController(IBLSchedulingCalcMasterTerritory blSchedulingCalcMasterTerritory) : base(blSchedulingCalcMasterTerritory)
        {
        }

        public new List<SchedulingCalcMasterTerritoryEntity> GridSearch(SchedulingCalcMasterTerritoryEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingCalcMasterTerritoryEntity InternalUpdateExistingDetails(SchedulingCalcMasterTerritoryEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
}