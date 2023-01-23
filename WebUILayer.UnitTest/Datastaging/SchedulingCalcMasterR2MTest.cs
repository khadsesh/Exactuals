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
    public class SchedulingCalcMasterR2MTest:TestBase<SchedulingCalcMasterR2MController, IBLSchedulingCalcMasterR2M, StubSchedulingCalcMasterR2MController, SchedulingCalcMasterR2MEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingCalcMasterR2MController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingCalcMasterR2MEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingCalcMasterR2MEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterR2MController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingCalcMasterR2MEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingCalcMasterR2MEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSchedulingCalcMasterR2MController : SchedulingCalcMasterR2MController
    {
        public StubSchedulingCalcMasterR2MController(IBLSchedulingCalcMasterR2M blSchedulingCalcMasterR2M) : base(blSchedulingCalcMasterR2M)
        {
        }

        public new List<SchedulingCalcMasterR2MEntity> GridSearch(SchedulingCalcMasterR2MEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingCalcMasterR2MEntity GetRecordDetail(SchedulingCalcMasterR2MEntity searchModel, ExceptionMessage message)
        {
            return base.GetRecordDetail(searchModel, message);
        }

        public new SchedulingCalcMasterR2MEntity InternalUpdateExistingDetails(SchedulingCalcMasterR2MEntity newEntity, ExceptionMessage message)
        {
           return base.InternalUpdateExistingDetails(newEntity, message);
        }
    }
}