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
    #region Pymt Holds
    public class SetupTalentLookupPymtHoldsTest : TestBase<SetupTalentLookupPymtHoldsController, IBLSetupTalentLookupPymtHolds, StubSetupTalentLookupPymtHoldsController, SetupTalentLookupPymtHoldsEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentLookupPymtHoldsTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentLookupPymtHoldsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentLookupPymtHoldsEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentLookupPymtHoldsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentLookupPymtHoldsTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTalentLookupPymtHoldsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTalentLookupPymtHoldsEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupTalentLookupPymtHoldsController : SetupTalentLookupPymtHoldsController
    {
        public StubSetupTalentLookupPymtHoldsController(IBLSetupTalentLookupPymtHolds bLSetupTalentLookupPymtHolds) : base(bLSetupTalentLookupPymtHolds)
        {
        }
        public new List<SetupTalentLookupPymtHoldsEntity> GridSearch(SetupTalentLookupPymtHoldsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupTalentLookupPymtHoldsEntity GetRecordDetail(SetupTalentLookupPymtHoldsEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
    #endregion

    #region Product List

    public class SetupTalentLookupProductListTest : TestBase<SetupTalentLookupProductListController, IBLSetupTalentLookupProductList, StubSetupTalentLookupProductListController, SetupTalentLookupProductListEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentLookupProductListTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentLookupProductListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentLookupProductListEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentLookupProductListEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupTalentLookupProductListController : SetupTalentLookupProductListController
    {
        public StubSetupTalentLookupProductListController(IBLSetupTalentLookupProductList bLSetupTalentLookupProductList) : base(bLSetupTalentLookupProductList)
        {
        }
        public new List<SetupTalentLookupProductListEntity> GridSearch(SetupTalentLookupProductListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
    #endregion

    #region Product List Payee Update

    public class SetupTalentLookupProductListPayeeUpdateTest : TestBase<SetupTalentLookupProductListPayeeUpdateController, IBLSetupTalentLookupProductListPayeeUpdate, StubSetupTalentLookupProductListPayeeUpdateController, SetupTalentLookupProductListPayeeEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentLookupProductListPayeeUpdateTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentLookupProductListPayeeEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentLookupProductListPayeeUpdateTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentLookupProductListPayeeUpdateTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentLookupProductListPayeeUpdateTest")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupTalentLookupProductListPayeeEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupTalentLookupProductListPayeeUpdateController : SetupTalentLookupProductListPayeeUpdateController
    {
        public StubSetupTalentLookupProductListPayeeUpdateController(IBLSetupTalentLookupProductListPayeeUpdate bLSetupTalentLookupProductListPayeeUpdate) : base(bLSetupTalentLookupProductListPayeeUpdate)
        {
        }
        public new List<SetupTalentLookupProductListPayeeEntity> GridSearch(SetupTalentLookupProductListPayeeEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SetupTalentLookupProductListPayeeEntity GetRecordDetail(SetupTalentLookupProductListPayeeEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SetupTalentLookupProductListPayeeEntity InternalUpdateExistingDetails(SetupTalentLookupProductListPayeeEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SetupTalentLookupProductListPayeeEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
    #endregion
}