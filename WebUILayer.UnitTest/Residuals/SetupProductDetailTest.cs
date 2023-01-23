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
    #region Product Detail
    public class SetupProductDetailTest : TestBase<SetupProductDetailController, IBLProductDetail, StubSetupProductDetailController, ProductDetailEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProductDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDeleteTalentEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProductDetailEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<ProductDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProductDetailEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProductDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProductDetailEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductDetailController : SetupProductDetailController
    {
        public StubSetupProductDetailController(IBLProductDetail BLProductDetail) : base(BLProductDetail)
        {
        }
        public new List<SetupProductDeleteTalentEntity> GridSearch(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProductDetailEntity GetRecordDetail(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new ProductDetailEntity InternalUpdateExistingDetails(ProductDetailEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(ProductDetailEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(ProductDetailEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Item hierarchy
    public class SetupProductDetailItemHierarchyTest : TestBase<SetupProductDetailItemHierarchyController, IBLSetupProductDetailItemHierarchy, StubSetupProductDetailItemHierarchyController, SetupProductDetailItemHierarchyEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailItemHierarchyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailItemHierDefinitionEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductDetailItemHierarchyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupProductDetailItemHierarchyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupProductDetailItemHierarchyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupProductDetailItemHierarchyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductDetailItemHierarchyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupProductDetailItemHierarchyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupProductDetailItemHierarchyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SetupProductDetailItemHierarchyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SetupProductDetailItemHierarchyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupProductDetailItemHierarchyController : SetupProductDetailItemHierarchyController
    {
        public StubSetupProductDetailItemHierarchyController(IBLSetupProductDetailItemHierarchy BLSetupProductDetailItemHierarchy) : base(BLSetupProductDetailItemHierarchy)
        {
        }
        public new List<SetupProductDetailItemHierDefinitionEntity> GridSearch(SetupProductDetailItemHierarchyEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductDetailItemHierarchyEntity GetRecordDetail(SetupProductDetailItemHierarchyEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductDetailItemHierarchyEntity InternalUpdateExistingDetails(SetupProductDetailItemHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(SetupProductDetailItemHierarchyEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(SetupProductDetailItemHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class SetupProductDetailItemHierarchyTreeTest : TestBase<SetupProductDetailItemHierarchyTreeController, IBLSetupProductDetailItemHierarchyList, StubSetupProductDetailItemHierarchyTreeController, SetupProductDetailItemHierarchyEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailItemHierarchyTreeController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailItemHierarchyTreeModel>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailItemHierarchyTreeModel>);
            Assert.Single(GetController().TreeSearch(It.IsAny<SetupProductDetailItemHierarchyTreeModel>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductDetailItemHierarchyTreeController : SetupProductDetailItemHierarchyTreeController
    {
        public StubSetupProductDetailItemHierarchyTreeController(IBLSetupProductDetailItemHierarchyList BLSetupProductDetailItemHierarchyList) : base(BLSetupProductDetailItemHierarchyList)
        {
        }
        public new List<SetupProductDetailItemHierarchyTreeModel> TreeSearch(SetupProductDetailItemHierarchyTreeModel SearchContext, ExceptionMessage message)
        {
            return base.TreeSearch(SearchContext, message);
        }
    }

    public class SetupProductDetailItemHierDefinitionTreeTest : TestBase<SetupProductDetailItemHierDefinitionTreeController, IBLSetupProductDetailItemHierDefinitionList, StubSetupProductDetailItemHierDefinitionTreeController, SetupProductDetailItemHierDefinitionEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailItemHierDefinitionTreeController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailItemHierDefinitionTreeModel>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailItemHierDefinitionTreeModel>);
            Assert.Single(GetController().TreeSearch(It.IsAny<SetupProductDetailItemHierDefinitionTreeModel>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductDetailItemHierDefinitionTreeController : SetupProductDetailItemHierDefinitionTreeController
    {
        public StubSetupProductDetailItemHierDefinitionTreeController(IBLSetupProductDetailItemHierDefinitionList BLSetupProductDetailItemHierDefinitionList) : base(BLSetupProductDetailItemHierDefinitionList)
        {
        }
        public new List<SetupProductDetailItemHierDefinitionTreeModel> TreeSearch(SetupProductDetailItemHierDefinitionTreeModel SearchContext, ExceptionMessage message)
        {
            return base.TreeSearch(SearchContext, message);
        }
    }
    #endregion

    #region Streaming Dates
    public class SetupProductDetailStreamingDatesTest : TestBase<SetupProductDetailStreamingDatesController, IBLSetupProductDetailStreamingDates, StubSetupProductDetailStreamingDatesController, SetupProductDetailStreamingDatesEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailStreamingDatesController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailStreamingDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailStreamingDatesEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductDetailStreamingDatesEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductDetailStreamingDatesController : SetupProductDetailStreamingDatesController
    {
        public StubSetupProductDetailStreamingDatesController(IBLSetupProductDetailStreamingDates bLProductDetailRevAllocation) : base(bLProductDetailRevAllocation)
        {
        }
        public new List<SetupProductDetailStreamingDatesEntity> GridSearch(SetupProductDetailStreamingDatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductDetailStreamingDatesEntity GetRecordDetail(SetupProductDetailStreamingDatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
    #endregion

    #region Multiple Product List
    public class SetupProductDetailMultiProdListTest : TestBase<SetupProductDetailMultiProdListController, IBLSetupProductDetailMultiProductList, StubSetupProductDetailMultiProdListController, SetupProductDetailMultiProductEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailMultiProdListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailMultiProductEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailMultiProductEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductDetailMultiProductEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailMultiProdListController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupProductDetailMultiProductEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupProductDetailMultiProductEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailMultiProdListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupProductDetailMultiProductEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductDetailMultiProductEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailMultiProdListController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupProductDetailMultiProductEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupProductDetailMultiProductEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SetupProductDetailMultiProdListController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SetupProductDetailMultiProductEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SetupProductDetailMultiProductEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupProductDetailMultiProdListController : SetupProductDetailMultiProdListController
    {
        public StubSetupProductDetailMultiProdListController(IBLSetupProductDetailMultiProductList bLSetupProductDetailMultiProductList) : base(bLSetupProductDetailMultiProductList)
        {
        }
        public new List<SetupProductDetailMultiProductEntity> GridSearch(SetupProductDetailMultiProductEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductDetailMultiProductEntity GetRecordDetail(SetupProductDetailMultiProductEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductDetailMultiProductEntity InternalUpdateExistingDetails(SetupProductDetailMultiProductEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(SetupProductDetailMultiProductEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(SetupProductDetailMultiProductEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Revenue Allocation
    public class SetupProductDetailRevAllocationTest : TestBase<SetupProductDetailRevAllocationController, IBLSetupProductDetailRevAllocation, StubProductDetailRevAllocationController, SetupProductDetailRevAllocationEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailRevAllocationController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductDetailRevAllocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductDetailRevAllocationEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductDetailRevAllocationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailRevAllocationController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupProductDetailRevAllocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductDetailRevAllocationEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProductDetailRevAllocationController : SetupProductDetailRevAllocationController
    {
        public StubProductDetailRevAllocationController(IBLSetupProductDetailRevAllocation bLProductDetailRevAllocation) : base(bLProductDetailRevAllocation)
        {
        }
        public new List<SetupProductDetailRevAllocationEntity> GridSearch(SetupProductDetailRevAllocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductDetailRevAllocationEntity GetRecordDetail(SetupProductDetailRevAllocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductDetailRevAllocationEntity InternalUpdateExistingDetails(SetupProductDetailRevAllocationEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Talent List
    public class SetupProductDetailTalentListTest : TestBase<SetupProductDetailTalentListController, IBLSetupProductTalentList, StubSetupProductDetailTalentListController, SetupProductTalentModelEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailTalentListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductTalentModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductTalentEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductTalentModelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailTalentListController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupProductTalentModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupProductTalentModelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailTalentListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.AddUpdateDelete(It.IsAny<SetupProductTalentModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductTalentModelEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductDetailTalentListController : SetupProductDetailTalentListController
    {
        public StubSetupProductDetailTalentListController(IBLSetupProductTalentList blSetupProductDetailTalentList) : base(blSetupProductDetailTalentList)
        {
        }
        public new List<SetupProductTalentEntity> GridSearch(SetupProductTalentModelEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductTalentModelEntity GetRecordDetail(SetupProductTalentModelEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductTalentModelEntity InternalUpdateExistingDetails(SetupProductTalentModelEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Guild/Contract Setup
    public class SetupProductGuildContractSetupTest : TestBase<SetupProductGuildContractSetupController, IBLSetupProductGuildContractSetup, StubSetupProductGuildContractSetupController, SetupProductGuildContractSetupEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailGuildContractSetupController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupProductGuildContractSetupEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupProductGuildContractSetupEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailGuildContractSetupController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupProductGuildContractSetupEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductGuildContractSetupEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductGuildContractSetupController : SetupProductGuildContractSetupController
    {
        public StubSetupProductGuildContractSetupController(IBLSetupProductGuildContractSetup blSetupProductGuildContractSetup) : base(blSetupProductGuildContractSetup)
        {
        }
        public new List<GuildContractSetupCalculationEntity> GridSearch(SetupProductGuildContractSetupEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductGuildContractSetupEntity GetRecordDetail(SetupProductGuildContractSetupEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductGuildContractSetupEntity InternalUpdateExistingDetails(SetupProductGuildContractSetupEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Copy Setup
    public class SetupProductCopySetupTest : TestBase<SetupProductCopySetupController, IBLSetupProductCopySetup, StubSetupProductCopySetupController, SetupProductCopySetupEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailCopySetupController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductCopySetupEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductCopySetupEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailCopySetupController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupProductCopySetupEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupProductCopySetupEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductCopySetupController : SetupProductCopySetupController
    {
        public StubSetupProductCopySetupController(IBLSetupProductCopySetup BLSetupProductCopySetup) : base(BLSetupProductCopySetup)
        {
        }
        public new List<SetupProductCopySetupEntity> GridSearch(SetupProductCopySetupEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductCopySetupEntity GetRecordDetail(SetupProductCopySetupEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
    #endregion

    #region Season
    public class SetupProductSeasonTest : TestBase<SetupProductSeasonController, IBLSetupProductSeason, StubSetupProductSeasonController, SetupProductSeasonEntity>
    {
        [Fact]
        [Trait("Category", "SetupProductDetailSeasonController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupProductSeasonEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupProductViewEpisodeEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupProductSeasonEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupProductDetailSeasonController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupProductSeasonEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupProductSeasonEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupProductSeasonController : SetupProductSeasonController
    {
        public StubSetupProductSeasonController(IBLSetupProductSeason BLSetupProductSeason) : base(BLSetupProductSeason)
        {
        }
        public new List<SetupProductViewEpisodeEntity> GridSearch(SetupProductSeasonEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupProductSeasonEntity GetRecordDetail(SetupProductSeasonEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupProductSeasonEntity InternalUpdateExistingDetails(SetupProductSeasonEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion
}