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
    #region  Rules Contract Due Dates
    public class RulesContractDueDatesTest : TestBase<StubRulesContractDueDatesController, IBLRulesContractDueDates, StubRulesContractDueDatesController, RulesContractDueDatesEntity>
    {
        [Fact]
        [Trait("Category", "RulesContractDueDatesController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesContractDueDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesContractDueDatesEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesContractDueDatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractDueDatesController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesContractDueDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesContractDueDatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractDueDatesController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesContractDueDatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesContractDueDatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractDueDatesController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesContractDueDatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesContractDueDatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesContractDueDatesController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesContractDueDatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesContractDueDatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesContractDueDatesController : RulesContractDueDatesController
    {
        public StubRulesContractDueDatesController(IBLRulesContractDueDates blRulesContractDueDates) : base(blRulesContractDueDates)
        {
        }
        public new List<RulesContractDueDatesEntity> GridSearch(RulesContractDueDatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesContractDueDatesEntity GetRecordDetail(RulesContractDueDatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesContractDueDatesEntity InternalUpdateExistingDetails(RulesContractDueDatesEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesContractDueDatesEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesContractDueDatesEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region  Rules Contract Pension Groups
    public class RulesContractPensionGroupsTest : TestBase<StubRulesContractPensionGroupsController, IBLRulesContractPensionGroups, StubRulesContractPensionGroupsController, RulesContractPensionGroupsEntity>
    {
        [Fact]
        [Trait("Category", "RulesContractPensionGroupsController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesContractPensionGroupsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesContractPensionGroupsGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesContractPensionGroupsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractPensionGroupsController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesContractPensionGroupsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesContractPensionGroupsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractPensionGroupsController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesContractPensionGroupsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesContractPensionGroupsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractPensionGroupsController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesContractPensionGroupsEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesContractPensionGroupsEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesContractPensionGroupsController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesContractPensionGroupsEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesContractPensionGroupsEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesContractPensionGroupsController : RulesContractPensionGroupsController
    {
        public StubRulesContractPensionGroupsController(IBLRulesContractPensionGroups blRulesContractPensionGroups) : base(blRulesContractPensionGroups)
        {
        }
        public new List<RulesContractPensionGroupsGridModel> GridSearch(RulesContractPensionGroupsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesContractPensionGroupsEntity GetRecordDetail(RulesContractPensionGroupsEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesContractPensionGroupsEntity InternalUpdateExistingDetails(RulesContractPensionGroupsEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesContractPensionGroupsEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesContractPensionGroupsEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region  Rules Contract Allocation
    public class RulesContractAllocationTest : TestBase<StubRulesContractAllocationController, IBLRulesContractAllocation, StubRulesContractAllocationController, RulesContractAllocationEntity>
    {
        [Fact]
        [Trait("Category", "RulesContractAllocationController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesContractAllocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesContractAllocationEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesContractAllocationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractAllocationController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesContractAllocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesContractAllocationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractAllocationController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesContractAllocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesContractAllocationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractAllocationController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesContractAllocationEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesContractAllocationEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesContractAllocationController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesContractAllocationEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesContractAllocationEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesContractAllocationController : RulesContractAllocationController
    {
        public StubRulesContractAllocationController(IBLRulesContractAllocation blRulesContractAllocation) : base(blRulesContractAllocation)
        {
        }
        public new List<RulesContractAllocationEntity> GridSearch(RulesContractAllocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesContractAllocationEntity GetRecordDetail(RulesContractAllocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesContractAllocationEntity InternalUpdateExistingDetails(RulesContractAllocationEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesContractAllocationEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesContractAllocationEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region  Rules Contract Hierarchy
    public class RulesContractHierarchyTest : TestBase<StubRulesContractHierarchyController, IBLRulesContractHierarchy, StubRulesContractHierarchyController, RulesContractHierarchyEntity>
    {
        [Fact]
        [Trait("Category", "RulesContractHierarchyController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesContractHierarchyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesContractHierarchyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractHierarchyController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesContractHierarchyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesContractHierarchyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesContractHierarchyController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesContractHierarchyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesContractHierarchyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesContractHierarchyController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesContractHierarchyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesContractHierarchyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesContractHierarchyController : RulesContractHierarchyController
    {
        public StubRulesContractHierarchyController(IBLRulesContractHierarchy blRulesContractHierarchy) : base(blRulesContractHierarchy)
        {
        }
        public new RulesContractHierarchyEntity GetRecordDetail(RulesContractHierarchyEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesContractHierarchyEntity InternalUpdateExistingDetails(RulesContractHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesContractHierarchyEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesContractHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion
}