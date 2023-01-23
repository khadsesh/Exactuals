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
    public class RulesPensionPercentTest : TestBase<RulesPensionPercentController, IBLRulesPensionPercent, StubRulesPensionPercentController, RulesPensionPercentEntity>
    {
        [Fact]
        [Trait("Category", "RulesPensionPercentTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesPensionPercentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesPensionPercentList>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesPensionPercentEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionPercentTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesPensionPercentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesPensionPercentEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionPercentTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesPensionPercentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesPensionPercentEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesPensionPercentController : RulesPensionPercentController
    {
        public StubRulesPensionPercentController(IBLRulesPensionPercent BLRulesPensionPercent) : base(BLRulesPensionPercent)
        {
        }
        public new List<RulesPensionPercentList> GridSearch(RulesPensionPercentEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new RulesPensionPercentEntity GetRecordDetail(RulesPensionPercentEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new RulesPensionPercentEntity InternalUpdateExistingDetails(RulesPensionPercentEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }

    public class RulesPensionCeilingTest : TestBase<RulesPensionCeilingController, IBLRulesPensionCeiling, StubRulesPensionCeilingController, RulesPensionCeilingEntity>
    {
        [Fact]
        [Trait("Category", "RulesPensionCeilingTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesPensionCeilingEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesPensionCeilingList>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesPensionCeilingEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionCeilingTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesPensionCeilingEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesPensionCeilingEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionCeilingTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesPensionCeilingEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesPensionCeilingEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesPensionCeilingController : RulesPensionCeilingController
    {
        public StubRulesPensionCeilingController(IBLRulesPensionCeiling BLRulesPensionCeiling) : base(BLRulesPensionCeiling)
        {
        }
        public new List<RulesPensionCeilingList> GridSearch(RulesPensionCeilingEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new RulesPensionCeilingEntity GetRecordDetail(RulesPensionCeilingEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new RulesPensionCeilingEntity InternalUpdateExistingDetails(RulesPensionCeilingEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }

    public class RulesPensionCodesTest : TestBase<RulesPensionCodesController, IBLRulesPensionCodes, StubRulesPensionCodesController, RulesPensionCodesEntity>
    {
        [Fact]
        [Trait("Category", "RulesPensionCodesTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesPensionCodesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesPensionCodesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionCodesTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesPensionCodesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesPensionCodesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionCodesTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesPensionCodesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesPensionCodesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesPensionCodesTest")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesPensionCodesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesPensionCodesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesPensionCodesTest")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesPensionCodesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesPensionCodesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesPensionCodesController : RulesPensionCodesController
    {
        public StubRulesPensionCodesController(IBLRulesPensionCodes BLRulesPensionCodes) : base(BLRulesPensionCodes)
        {
        }
        public new List<RulesPensionCodesEntity> GridSearch(RulesPensionCodesEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new RulesPensionCodesEntity GetRecordDetail(RulesPensionCodesEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new RulesPensionCodesEntity InternalUpdateExistingDetails(RulesPensionCodesEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(RulesPensionCodesEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(RulesPensionCodesEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}