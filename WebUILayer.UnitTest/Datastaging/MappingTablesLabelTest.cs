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
    public class MappingTablesLabelTest : TestBase<MappingTablesLabelController, IBLMappingTablesLabel, StubMappingTablesLabelController, MappingTablesLabelEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesLabelController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesLabelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesLabelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLabelController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesLabelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesLabelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLabelController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesLabelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesLabelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesLabelController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesLabelEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesLabelEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
             
    }

    public class StubMappingTablesLabelController : MappingTablesLabelController
    {
        public StubMappingTablesLabelController(IBLMappingTablesLabel BLMappingTablesLabel) : base(BLMappingTablesLabel)
        {
        }

        public new List<MappingTablesLabelEntity> GridSearch(MappingTablesLabelEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesLabelEntity GetRecordDetail(MappingTablesLabelEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesLabelEntity InternalUpdateExistingDetails(MappingTablesLabelEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesLabelEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
