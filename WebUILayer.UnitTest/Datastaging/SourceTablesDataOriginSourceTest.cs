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
    public class SourceTablesDataOriginSourceTest : TestBase<SourceTablesDataOriginSourceController, IBLSourceTablesDataOriginSource, StubSourceTablesDataOriginSourceController, SourceTablesDataOriginSourceEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesDataOriginSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesDataOriginSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesDataOriginSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginSourceController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesDataOriginSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesDataOriginSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesDataOriginSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesDataOriginSourceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesDataOriginSourceEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesDataOriginSourceEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SourceTablesDataOriginSourceController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SourceTablesDataOriginSourceEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SourceTablesDataOriginSourceEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSourceTablesDataOriginSourceController : SourceTablesDataOriginSourceController
    {
        public StubSourceTablesDataOriginSourceController(IBLSourceTablesDataOriginSource BLSourceTablesDataOriginSource) : base(BLSourceTablesDataOriginSource)
        {
        }

        public new List<SourceTablesDataOriginSourceEntity> GridSearch(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SourceTablesDataOriginSourceEntity GetRecordDetail(SourceTablesDataOriginSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SourceTablesDataOriginSourceEntity InternalUpdateExistingDetails(SourceTablesDataOriginSourceEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SourceTablesDataOriginSourceEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SourceTablesDataOriginSourceEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
