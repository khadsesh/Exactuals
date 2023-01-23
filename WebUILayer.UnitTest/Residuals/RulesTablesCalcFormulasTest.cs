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
    public class RulesTablesCalcFormulasTest : TestBase<StubRulesTablesCalcFormulasController, IBLRulesTablesCalcFormulas, StubRulesTablesCalcFormulasController, RulesTablesCalcFormulasEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesCalcFormulasEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesCalcFormulasGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesCalcFormulasEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesTablesCalcFormulasEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesTablesCalcFormulasEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesCalcFormulasEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesCalcFormulasEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesTablesCalcFormulasEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesTablesCalcFormulasEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesTablesCalcFormulasEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesTablesCalcFormulasEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTablesCalcFormulasController : RulesTablesCalcFormulasController
    {
        public StubRulesTablesCalcFormulasController(IBLRulesTablesCalcFormulas bLRulesTablesCalcFormulas) : base(bLRulesTablesCalcFormulas)
        {
        }
        public new List<RulesTablesCalcFormulasGridModel> GridSearch(RulesTablesCalcFormulasEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesTablesCalcFormulasEntity GetRecordDetail(RulesTablesCalcFormulasEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesTablesCalcFormulasEntity InternalUpdateExistingDetails(RulesTablesCalcFormulasEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesTablesCalcFormulasEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesTablesCalcFormulasEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class RulesTablesCalcFormulasMarketMatrixTest : TestBase<StubRulesTablesCalcFormulasMarketMatrixController, IBLRulesTablesCalcFormulasMarketMatrix, StubRulesTablesCalcFormulasMarketMatrixController, RulesTablesCalcFormulasMarketEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesCalcFormulasMarketMatrixController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesCalcFormulasMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesCalcFormulasMarketEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesCalcFormulasMarketEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesTablesCalcFormulasMarketMatrixController : RulesTablesCalcFormulasMarketMatrixController
    {
        public StubRulesTablesCalcFormulasMarketMatrixController(IBLRulesTablesCalcFormulasMarketMatrix bLRulesTablesCalcFormulasMarketMatrix) : base(bLRulesTablesCalcFormulasMarketMatrix)
        {
        }

        public new List<RulesTablesCalcFormulasMarketEntity> GridSearch(RulesTablesCalcFormulasMarketEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }

    #region Time Slot Conversion
    public class RulesTablesTimeSlotConversionTest : TestBase<StubRulesTablesTimeSlotConversionController, IBLRulesTablesTimeSlotConversion, StubRulesTablesTimeSlotConversionController, RulesTablesTimeSlotConversionEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesTimeSlotConversionController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesTimeSlotConversionEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesTimeSlotConversionEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesTimeSlotConversionEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesTimeSlotConversionController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesTablesTimeSlotConversionEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesTablesTimeSlotConversionEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesTimeSlotConversionController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesTimeSlotConversionEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesTimeSlotConversionEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesTimeSlotConversionController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesTablesTimeSlotConversionEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesTablesTimeSlotConversionEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesTablesTimeSlotConversionController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesTablesTimeSlotConversionEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesTablesTimeSlotConversionEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTablesTimeSlotConversionController : RulesTablesTimeSlotConversionController
    {
        public StubRulesTablesTimeSlotConversionController(IBLRulesTablesTimeSlotConversion blRulesTablesTimeSlotConversion) : base(blRulesTablesTimeSlotConversion)
        {
        }
        public new List<RulesTablesTimeSlotConversionEntity> GridSearch(RulesTablesTimeSlotConversionEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesTablesTimeSlotConversionEntity GetRecordDetail(RulesTablesTimeSlotConversionEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesTablesTimeSlotConversionEntity InternalUpdateExistingDetails(RulesTablesTimeSlotConversionEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesTablesTimeSlotConversionEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesTablesTimeSlotConversionEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Allocation Base List
    public class RulesTablesAllocationBaseListTest : TestBase<RulesTablesAllocationBaseListController, IBLRulesTablesAllocationBaseList, StubRulesTablesAllocationBaseListController, RulesTablesAllocationBaseListEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesAllocationBaseListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesAllocationBaseListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesAllocationBaseEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesAllocationBaseListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesAllocationBaseListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesAllocationBaseListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesAllocationBaseListEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesTablesAllocationBaseListController : RulesTablesAllocationBaseListController
    {
        public StubRulesTablesAllocationBaseListController(IBLRulesTablesAllocationBaseList bLRulesTablesAllocationBaseList) : base(bLRulesTablesAllocationBaseList)
        {
        }
        public new List<RulesTablesAllocationBaseEntity> GridSearch(RulesTablesAllocationBaseListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesTablesAllocationBaseListEntity InternalUpdateExistingDetails(RulesTablesAllocationBaseListEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region SAP Market Format Mapping List
    public class RulesTablesSAPMktFmtMappingListTest : TestBase<StubRulesTablesSAPMktFmtMappingListController, IBLRulesTablesSAPMktFmtMapping, StubRulesTablesSAPMktFmtMappingListController, RulesTablesSAPMktFmtMappingListEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesSAPMktFmtMappingListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesSAPMktFmtMappingEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesSAPMktFmtMappingListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesSAPMktFmtMappingListController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesTablesSAPMktFmtMappingListEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTablesSAPMktFmtMappingListController : RulesTablesSAPMktFmtMappingListController
    {
        public StubRulesTablesSAPMktFmtMappingListController(IBLRulesTablesSAPMktFmtMapping blRulesTablesSAPMktFmtMapping) : base(blRulesTablesSAPMktFmtMapping)
        {
        }
        public new List<RulesTablesSAPMktFmtMappingEntity> GridSearch(RulesTablesSAPMktFmtMappingListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesTablesSAPMktFmtMappingListEntity InternalUpdateExistingDetails(RulesTablesSAPMktFmtMappingListEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesTablesSAPMktFmtMappingListEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region SAP GL Account Mapping List
    public class RulesTablesSAPGLAccMappingListTest : TestBase<StubRulesTablesSAPGLAccMappingListController, IBLRulesTablesSAPGLAccMapping, StubRulesTablesSAPGLAccMappingListController, RulesTablesSAPGLAccMappingListEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesSAPGLAccMappingListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesSAPGLAccMappingEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesSAPGLAccMappingListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesSAPGLAccMappingListController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesTablesSAPGLAccMappingListEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTablesSAPGLAccMappingListController : RulesTablesSAPGLAccMappingListController
    {
        public StubRulesTablesSAPGLAccMappingListController(IBLRulesTablesSAPGLAccMapping blRulesTablesSAPGLAccMapping) : base(blRulesTablesSAPGLAccMapping)
        {
        }
        public new List<RulesTablesSAPGLAccMappingEntity> GridSearch(RulesTablesSAPGLAccMappingListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesTablesSAPGLAccMappingListEntity InternalUpdateExistingDetails(RulesTablesSAPGLAccMappingListEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesTablesSAPGLAccMappingListEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Rules tables Platform Maintenance
    public class RulesTablesPlatformMaintenanceTest : TestBase<RulesTablesPlatformMaintenanceController, IBLRulesTablesPlatformMaintenance, StubRulesTablesPlatformMaintenanceController, RulesTablesPlatformMaintenanceEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesPlatformMaintenanceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesPlatformMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesPlatformMaintenanceGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesPlatformMaintenanceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesPlatformMaintenanceController")]
        public void test_InternalUpdateExistingDetails_method()
        {            
            mock.Setup(x => x.Update(It.IsAny<RulesTablesPlatformMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesPlatformMaintenanceEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesTablesPlatformMaintenanceController : RulesTablesPlatformMaintenanceController
    {
        public StubRulesTablesPlatformMaintenanceController(IBLRulesTablesPlatformMaintenance blRulesTablesPlatformMaintenance) : base(blRulesTablesPlatformMaintenance)
        {
        }

        public new List<RulesTablesPlatformMaintenanceGridModel> GridSearch(RulesTablesPlatformMaintenanceEntity searchModel, ExceptionMessage message)
        {
            return base.GridSearch(searchModel, message);
        }

        public new RulesTablesPlatformMaintenanceEntity InternalUpdateExistingDetails(RulesTablesPlatformMaintenanceEntity newEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(newEntity, message);
        }
    }
    #endregion

    #region Rules tables Platform subscriber Maintenance
    public class RulesTablesPlatformSubscriberMaintenanceTest : TestBase<RulesTablesPlatformSubscriberMaintenanceController, IBLRulesTablesPlatformSubscriberMaintenance, StubRulesTablesPlatformSubscriberMaintenanceController, RulesTablesPlatformSubscriberMaintenanceEntity>
    {
        [Fact]
        [Trait("Category", "RulesTablesPlatformSubscriberMaintenanceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTablesPlatformSubscriberMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTablesPlatformSubscriberMaintenanceGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTablesPlatformSubscriberMaintenanceEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTablesPlatformSubscriberMaintenanceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTablesPlatformSubscriberMaintenanceEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTablesPlatformSubscriberMaintenanceEntity>(), new ExceptionMessage()));          
        }
    }

    public class StubRulesTablesPlatformSubscriberMaintenanceController : RulesTablesPlatformSubscriberMaintenanceController
    {
        public StubRulesTablesPlatformSubscriberMaintenanceController(IBLRulesTablesPlatformSubscriberMaintenance blRulesTablesPlatformSubscriberMaintenance) : base(blRulesTablesPlatformSubscriberMaintenance)
        {
        }

        public new List<RulesTablesPlatformSubscriberMaintenanceGridModel> GridSearch(RulesTablesPlatformSubscriberMaintenanceEntity searchModel, ExceptionMessage message)
        {
            return base.GridSearch(searchModel, message);
        }

        public new RulesTablesPlatformSubscriberMaintenanceEntity InternalUpdateExistingDetails(RulesTablesPlatformSubscriberMaintenanceEntity newEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(newEntity, message);
        }
    }
    #endregion
}
