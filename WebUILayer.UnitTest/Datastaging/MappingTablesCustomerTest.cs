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
    public class MappingTablesCustomerTest : TestBase<MappingTablesCustomerController, IBLMappingTablesCustomer, StubMappingTablesCustomerController, MappingTablesCustomerEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesCustomerController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesCustomerEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesCustomerEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesCustomerController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesCustomerEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesCustomerEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesCustomerController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesCustomerEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesCustomerEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesCustomerController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesCustomerEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesCustomerEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesCustomerController : MappingTablesCustomerController
    {
        public StubMappingTablesCustomerController(IBLMappingTablesCustomer bLMappingTablesCustomer) : base(bLMappingTablesCustomer)
        {
        }

        public new List<MappingTablesCustomerEntity> GridSearch(MappingTablesCustomerEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesCustomerEntity GetRecordDetail(MappingTablesCustomerEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesCustomerEntity InternalUpdateExistingDetails(MappingTablesCustomerEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesCustomerEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}