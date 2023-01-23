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
    public class MappingTablesLicensorTest : TestBase<MappingTablesLicensorController, IBLMappingTablesLicensor, StubMappingTablesLicensorController, MappingTablesLicensorEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesLicensorController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesLicensorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLicensorController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesLicensorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLicensorController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesLicensorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLicensorController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesLicensorEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesLicensorEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesLicensorController : MappingTablesLicensorController
    {
        public StubMappingTablesLicensorController(IBLMappingTablesLicensor blMappingTablesLicensor) : base(blMappingTablesLicensor)
        {
        }

        public new List<MappingTablesLicensorEntity> GridSearch(MappingTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesLicensorEntity GetRecordDetail(MappingTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesLicensorEntity InternalUpdateExistingDetails(MappingTablesLicensorEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesLicensorEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
