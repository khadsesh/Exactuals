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
    #region Queue Usage
    public class QueueUsageTest : TestBase<QueueUsageController, IBLQueueUsage, StubQueueUsageController, QueueUsageEntity>
    {
        [Fact]
        [Trait("Category", "QueueUsageController")]

        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<QueueUsageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<QueueUsageGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<QueueUsageEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "QueueUsageController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<QueueUsageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<QueueUsageEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "QueueUsageController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<QueueUsageEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<QueueUsageEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "QueueUsageController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<QueueUsageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<QueueUsageEntity>(), new ExceptionMessage()));
        }
    }

    public class StubQueueUsageController : QueueUsageController
    {
        public StubQueueUsageController(IBLQueueUsage bLQueueUsage) : base(bLQueueUsage)
        {
        }
        public new List<QueueUsageGridModel> GridSearch(QueueUsageEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new QueueUsageEntity InternalUpdateExistingDetails(QueueUsageEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(QueueUsageEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new QueueUsageEntity GetRecordDetail(QueueUsageEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
    #endregion
}