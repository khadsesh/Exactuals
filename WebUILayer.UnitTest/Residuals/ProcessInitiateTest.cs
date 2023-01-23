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
    public class ProcessInitiateTest : TestBase<StubProcessInitiateController, IBLProcessInitiate, StubProcessInitiateController, ProcessInitiateEntity>
    {
        [Fact]
        [Trait("Category", "ProcessInitiateController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessInitiateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessInitiateGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessInitiateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessInitiateController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<ProcessInitiateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProcessInitiateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessInitiateController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessInitiateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessInitiateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessInitiateController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<ProcessInitiateEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<ProcessInitiateEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "ProcessInitiateController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<ProcessInitiateEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<ProcessInitiateEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubProcessInitiateController : ProcessInitiateController
    {
        public StubProcessInitiateController(IBLProcessInitiate bLProcessProcessInitiate) : base(bLProcessProcessInitiate)
        {
        }
        public new List<ProcessInitiateGridModel> GridSearch(ProcessInitiateEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessInitiateEntity GetRecordDetail(ProcessInitiateEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new ProcessInitiateEntity InternalUpdateExistingDetails(ProcessInitiateEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(ProcessInitiateEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(ProcessInitiateEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class ProcessInitiateBatchDetailTest : TestBase<StubProcessInitiateBatchDetailController, IBLProcessInitiateBatchDetail, StubProcessInitiateBatchDetailController, ProcessInitiateBatchDetailEntity>
    {
        [Fact]
        [Trait("Category", "ProcessInitiateBatchDetailController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessInitiateBatchDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessInitiateBatchDetailEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessInitiateBatchDetailEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessInitiateBatchDetailController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<ProcessInitiateBatchDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProcessInitiateBatchDetailEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessInitiateBatchDetailController : ProcessInitiateBatchDetailController
    {
        public StubProcessInitiateBatchDetailController(IBLProcessInitiateBatchDetail bLProcessInitiateBatchDetail) : base(bLProcessInitiateBatchDetail)
        {
        }
        public new List<ProcessInitiateBatchDetailEntity> GridSearch(ProcessInitiateBatchDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessInitiateBatchDetailEntity GetRecordDetail(ProcessInitiateBatchDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
}