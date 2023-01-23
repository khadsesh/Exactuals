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
    #region  Rules Guild Obligation Contract Hier
    public class RulesGuildObligationContractHierTest : TestBase<RulesGuildObligationContractHierController, IBLRulesGuildObligationContractHier, StubRulesGuildObligationContractHierController, RulesGuildObligationContractHierEntity>
    {
        [Fact]
        [Trait("Category", "RulesGuildObligationContractHierController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesGuildObligationContractHierTreeModel>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesGuildObligationContractHierTreeModel>);
            Assert.Single(GetController().TreeSearch(It.IsAny<RulesGuildObligationContractHierTreeModel>(), new ExceptionMessage()));
        }
    }

    public class StubRulesGuildObligationContractHierController : RulesGuildObligationContractHierController
    {
        public StubRulesGuildObligationContractHierController(IBLRulesGuildObligationContractHier blRulesGuildObligationContractHier) : base(blRulesGuildObligationContractHier)
        {
        }
        public new List<RulesGuildObligationContractHierTreeModel> TreeSearch(RulesGuildObligationContractHierTreeModel SearchContext, ExceptionMessage message)
        {
            return base.TreeSearch(SearchContext, message);
        }
    }
    #endregion

    #region  Rules Guild Obligation
    public class RulesGuildObligationControllerTest : TestBase<RulesGuildObligationController, IBLRulesGuildObligation, StubRulesGuildObligationController, RulesGuildObligationModelEntity>
    {
        [Fact]
        [Trait("Category", "RulesGuildObligationController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesGuildObligationModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesGuildObligationCalculationMatrixEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesGuildObligationModelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesGuildObligationController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesGuildObligationModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesGuildObligationModelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesGuildObligationController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesGuildObligationModelEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesGuildObligationModelEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesGuildObligationController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesGuildObligationModelEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesGuildObligationModelEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesGuildObligationController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesGuildObligationModelEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesGuildObligationModelEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesGuildObligationController : RulesGuildObligationController
    {
        public StubRulesGuildObligationController(IBLRulesGuildObligation blRulesGuildObligation) : base(blRulesGuildObligation, null)
        {
        }
        public new List<RulesGuildObligationCalculationMatrixEntity> GridSearch(RulesGuildObligationModelEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesGuildObligationModelEntity GetRecordDetail(RulesGuildObligationModelEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesGuildObligationModelEntity InternalUpdateExistingDetails(RulesGuildObligationModelEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesGuildObligationModelEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesGuildObligationModelEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion
}