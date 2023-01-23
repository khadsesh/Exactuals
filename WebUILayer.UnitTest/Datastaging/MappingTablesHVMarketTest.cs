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
    public class MappingTablesHVMarketTest : TestBase<MappingTablesHVMarketController, IBLMappingTablesHVMarket, StubMappingTablesHVMarketController, MappingTablesHVMarketEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesHVMarketController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesHVMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single( GetController().GridSearch(It.IsAny<MappingTablesHVMarketEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesHVMarketController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesHVMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesHVMarketEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesHVMarketController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesHVMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesHVMarketEntity>(), new ExceptionMessage()));
        }
    }

    public class StubMappingTablesHVMarketController : MappingTablesHVMarketController
    {
        public StubMappingTablesHVMarketController(IBLMappingTablesHVMarket BLMappingTablesHVMarket) : base(BLMappingTablesHVMarket)
        {
        }

        public new List<MappingTablesHVMarketEntity> GridSearch(MappingTablesHVMarketEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesHVMarketEntity GetRecordDetail(MappingTablesHVMarketEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesHVMarketEntity InternalUpdateExistingDetails(MappingTablesHVMarketEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
}
