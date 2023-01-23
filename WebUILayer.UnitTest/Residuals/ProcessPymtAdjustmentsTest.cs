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
    public class ProcessPymtAdjustmentsTest : TestBase<StubProcessPymtAdjustmentController, IBLProcessPymtAdjustments, StubProcessPymtAdjustmentController, ProcessPymtAdjustmentsEntity>
    {
        [Fact]
        [Trait("Category", "ProcessPymtAdjustmentController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessPymtAdjustmentsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessPymtAdjustmentsGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessPymtAdjustmentsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessPymtAdjustmentController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<ProcessPymtAdjustmentsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProcessPymtAdjustmentsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessPymtAdjustmentController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessPymtAdjustmentsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessPymtAdjustmentsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessPymtAdjustmentController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<ProcessPymtAdjustmentsEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<ProcessPymtAdjustmentsEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "ProcessPymtAdjustmentController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<ProcessPymtAdjustmentsEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<ProcessPymtAdjustmentsEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubProcessPymtAdjustmentController : ProcessPymtAdjustmentController
    {
        public StubProcessPymtAdjustmentController(IBLProcessPymtAdjustments bLProcessPymtAdjustments) : base(bLProcessPymtAdjustments)
        {
        }
        public new List<ProcessPymtAdjustmentsGridModel> GridSearch(ProcessPymtAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessPymtAdjustmentsEntity GetRecordDetail(ProcessPymtAdjustmentsEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new ProcessPymtAdjustmentsEntity InternalUpdateExistingDetails(ProcessPymtAdjustmentsEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(ProcessPymtAdjustmentsEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(ProcessPymtAdjustmentsEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}