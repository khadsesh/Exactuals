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
    public class SchedulingFeederSystemTest : TestBase<SchedulingFeederSystemController, IBLSchedulingFeederSystem, StubSchedulingFeederSystemController, SchedulingFeederSystemEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingFeederSystemController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingFeederSystemEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingFeederSystemEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingFeederSystemController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingFeederSystemEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingFeederSystemEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingFeederSystemController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingFeederSystemEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingFeederSystemEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingFeederSystemController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingFeederSystemEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingFeederSystemEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SchedulingFeederSystemController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingFeederSystemEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingFeederSystemEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSchedulingFeederSystemController : SchedulingFeederSystemController
    {
        public StubSchedulingFeederSystemController(IBLSchedulingFeederSystem BLSchedulingFeederSystem) : base(BLSchedulingFeederSystem)
        {
        }
        public new List<SchedulingFeederSystemEntity> GridSearch(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingFeederSystemEntity GetRecordDetail(SchedulingFeederSystemEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingFeederSystemEntity InternalUpdateExistingDetails(SchedulingFeederSystemEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingFeederSystemEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingFeederSystemEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}