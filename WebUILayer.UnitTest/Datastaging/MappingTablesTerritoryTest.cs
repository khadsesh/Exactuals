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
    public class MappingTablesTerritoryTest : TestBase<MappingTablesTerritoryController, IBLMappingTablesTerritory, StubMappingTablesTerritoryController, MappingTablesTerritoryEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesTerritoryEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesTerritoryEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesTerritoryEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetMappingTablesRecordDetail(It.IsAny<MappingTablesTerritoryEntity>()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesTerritoryEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesTerritoryEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesTerritoryEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesTerritoryEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesTerritoryController : MappingTablesTerritoryController
    {
        public StubMappingTablesTerritoryController(IBLMappingTablesTerritory BLMappingTablesTerritory) : base(BLMappingTablesTerritory)
        {
        }
        public new List<MappingTablesTerritoryEntity> GridSearch(MappingTablesTerritoryEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesTerritoryEntity GetRecordDetail(MappingTablesTerritoryEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesTerritoryEntity InternalUpdateExistingDetails(MappingTablesTerritoryEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesTerritoryEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }

    public class MappingTablesTerritoryMaintenanceTest : TestBase<MappingTablesTerritoryMaintenanceController, IBLMappingTablesTerritoryMaintenance, StubMappingTablesTerritoryMaintenanceController, MappingTablesTerritoryMaintenanceEntity>
    {
        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "MappingTablesTerritoryController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<MappingTablesTerritoryMaintenanceEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubMappingTablesTerritoryMaintenanceController : MappingTablesTerritoryMaintenanceController
    {
        public StubMappingTablesTerritoryMaintenanceController(IBLMappingTablesTerritoryMaintenance BLMappingTablesTerritoryMaintenance) : base(BLMappingTablesTerritoryMaintenance)
        {
        }
        public new List<MappingTablesTerritoryMaintenanceEntity> GridSearch(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new MappingTablesTerritoryMaintenanceEntity GetRecordDetail(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new MappingTablesTerritoryMaintenanceEntity InternalUpdateExistingDetails(MappingTablesTerritoryMaintenanceEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(MappingTablesTerritoryMaintenanceEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(MappingTablesTerritoryMaintenanceEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}