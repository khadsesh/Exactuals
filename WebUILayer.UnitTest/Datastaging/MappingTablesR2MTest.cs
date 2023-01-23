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
    public class MappingTablesR2MTest : TestBase<MappingTablesR2MController, IBLMappingTablesR2M, StubMappingTablesR2MController, MappingTablesR2MEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesR2MController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesR2MEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesR2MEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesR2MEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesR2MEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesR2MEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesR2MEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesR2MEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesR2MEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesR2MController : MappingTablesR2MController
    {
        public StubMappingTablesR2MController(IBLMappingTablesR2M bLMappingTablesR2M) : base(bLMappingTablesR2M)
        {
        }

        public new List<MappingTablesR2MEntity> GridSearch(MappingTablesR2MEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesR2MEntity GetRecordDetail(MappingTablesR2MEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesR2MEntity InternalUpdateExistingDetails(MappingTablesR2MEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesR2MEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }

    public class MappingTablesR2MMaintTest : TestBase<MappingTablesR2MMaintController, IBLMappingTablesR2MMaint, StubMappingTablesR2MMaintController, MappingTablesR2MMaintEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesR2MMaintController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesR2MMaintEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesR2MMaintEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MMaintController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesR2MMaintEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesR2MMaintEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MMaintController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesR2MMaintEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesR2MMaintEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MMaintController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesR2MMaintEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesR2MMaintEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "MappingTablesR2MMaintController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<MappingTablesR2MMaintEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<MappingTablesR2MMaintEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesR2MMaintController : MappingTablesR2MMaintController
    {
        public StubMappingTablesR2MMaintController(IBLMappingTablesR2MMaint bLMappingTablesR2MMaint) : base(bLMappingTablesR2MMaint)
        {
        }

        public new List<MappingTablesR2MMaintEntity> GridSearch(MappingTablesR2MMaintEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesR2MMaintEntity GetRecordDetail(MappingTablesR2MMaintEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesR2MMaintEntity InternalUpdateExistingDetails(MappingTablesR2MMaintEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesR2MMaintEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(MappingTablesR2MMaintEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}