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
    public class SchedulingCalcMasterGLCodeTest  : TestBase<SchedulingCalcMasterGLCodeController, IBLSchedulingCalcMasterGLCode, StubSchedulingCalcMasterGLCodeController, SchedulingCalcMasterGLCodeEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), new ExceptionMessage());
            mock.VerifyAll();

        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), new ExceptionMessage());
            mock.VerifyAll();

        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_GetSchedulingCalcMasterGLCodeItemCode_method()
        {
            mock.Setup(x => x.GetUpdateSchedulingCalcMasterGLCodeItemCode(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetSchedulingCalcMasterGLCodeItemCode(It.IsAny<SchedulingCalcMasterGLCodeEntity>()));
        }

        [Fact]
        [Trait("Category", "SchedulingCalcMasterGLCodeController")]
        public void test_SaveOutputGLCode_method()
        {
            mock.Setup(x => x.SchedulingCalcMasterGLCodeUpdateGLItemCode(It.IsAny<SchedulingCalcMasterGLCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().SaveOutputGLCode(It.IsAny<SchedulingCalcMasterGLCodeEntity>()));
        }
    }

    public class StubSchedulingCalcMasterGLCodeController : SchedulingCalcMasterGLCodeController
    {
        public StubSchedulingCalcMasterGLCodeController(IBLSchedulingCalcMasterGLCode BLSchedulingCalcMasterGLCode) : base(BLSchedulingCalcMasterGLCode)
        {
        }
        public new List<SchedulingCalcMasterGLCodeEntity> GridSearch(SchedulingCalcMasterGLCodeEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingCalcMasterGLCodeEntity GetRecordDetail(SchedulingCalcMasterGLCodeEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingCalcMasterGLCodeEntity InternalUpdateExistingDetails(SchedulingCalcMasterGLCodeEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingCalcMasterGLCodeEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingCalcMasterGLCodeEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}