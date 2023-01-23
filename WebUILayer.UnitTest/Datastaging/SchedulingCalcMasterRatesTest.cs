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
    public class SchedulingCalcMasterRatesTest : TestBase<SchedulingCalcMasterRatesController, IBLSchedulingCalcMasterRates, StubSchedulingCalcMasterRatesController, SchedulingCalcMasterRatesEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingCalcMasterRatesController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingCalcMasterRatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingCalcMasterRatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterRatesController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingCalcMasterRatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingCalcMasterRatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterRatesController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingCalcMasterRatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingCalcMasterRatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterRatesController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingCalcMasterRatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingCalcMasterRatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSchedulingCalcMasterRatesController : SchedulingCalcMasterRatesController
    {
        public StubSchedulingCalcMasterRatesController(IBLSchedulingCalcMasterRates BLSchedulingCalcMasterRates) : base(BLSchedulingCalcMasterRates)
        {
        }
        public new List<SchedulingCalcMasterRatesEntity> GridSearch(SchedulingCalcMasterRatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingCalcMasterRatesEntity GetRecordDetail(SchedulingCalcMasterRatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingCalcMasterRatesEntity InternalUpdateExistingDetails(SchedulingCalcMasterRatesEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingCalcMasterRatesEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingCalcMasterRatesEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}