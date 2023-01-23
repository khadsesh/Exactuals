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
    public class SourceTablesDataOriginTest : TestBase<SourceTablesDataOriginController, IBLSourceTablesDataOrigin, StubSourceTablesDataOriginController, SourceTablesDataOriginEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesDataOriginController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesDataOriginEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesDataOriginEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesDataOriginEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesDataOriginEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesDataOriginEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesDataOriginEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesDataOriginEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesDataOriginEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SourceTablesDataOriginEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SourceTablesDataOriginEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSourceTablesDataOriginController : SourceTablesDataOriginController
    {
        public StubSourceTablesDataOriginController(IBLSourceTablesDataOrigin BLSourceTablesDataOrigin) : base(BLSourceTablesDataOrigin)
        {
        }

        public new List<SourceTablesDataOriginEntity> GridSearch(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SourceTablesDataOriginEntity GetRecordDetail(SourceTablesDataOriginEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SourceTablesDataOriginEntity InternalUpdateExistingDetails(SourceTablesDataOriginEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SourceTablesDataOriginEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SourceTablesDataOriginEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
