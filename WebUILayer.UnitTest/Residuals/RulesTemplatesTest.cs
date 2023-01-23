using BusinessLayer.Participations.Interfaces;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Participations;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Residuals
{
    #region Territory Percentage Templates
    public class RulesTemplatesTerritoryPercentageTemplateTest : TestBase<RulesTemplatesTerritoryPercentageTemplateController, IBLRulesTemplatesTerritoryPercentageTemplates, StubRulesTemplatesTerritoryPercentageTemplateController, RulesTemplatesTerritoryPercentageTemplatesEntity>
    {
        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageTemplateTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTemplatesTerritoryPercentageTemplatesEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageTemplateTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageTemplateTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageTemplateTest")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageTemplateTest")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesTemplatesTerritoryPercentageTemplatesEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTemplatesTerritoryPercentageTemplateController : RulesTemplatesTerritoryPercentageTemplateController
    {
        public StubRulesTemplatesTerritoryPercentageTemplateController(IBLRulesTemplatesTerritoryPercentageTemplates bLRulesTemplatesTerritoryPercentageTemplates) : base(bLRulesTemplatesTerritoryPercentageTemplates)
        {
        }
        public new List<RulesTemplatesTerritoryPercentageTemplatesEntity> GridSearch(RulesTemplatesTerritoryPercentageTemplatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new RulesTemplatesTerritoryPercentageTemplatesEntity GetRecordDetail(RulesTemplatesTerritoryPercentageTemplatesEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new RulesTemplatesTerritoryPercentageTemplatesEntity InternalUpdateExistingDetails(RulesTemplatesTerritoryPercentageTemplatesEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(RulesTemplatesTerritoryPercentageTemplatesEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(RulesTemplatesTerritoryPercentageTemplatesEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Territory Percentage List
    public class RulesTemplatesTerritoryPercentageListTest : TestBase<RulesTemplatesTerritoryPercentageListController, IBLRulesTemplatesTerritoryList, StubRulesTemplatesTerritoryPercentageListController, RulesTemplatesTerritoryPercentageEntity>
    {
        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageListTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesTemplatesTerritoryPercentageEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageListTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageListTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesTemplatesTerritoryPercentageListTest")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesTemplatesTerritoryPercentageEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesTemplatesTerritoryPercentageListController : RulesTemplatesTerritoryPercentageListController
    {
        public StubRulesTemplatesTerritoryPercentageListController(IBLRulesTemplatesTerritoryList bLRulesTemplatesTerritoryList) : base(bLRulesTemplatesTerritoryList)
        {
        }
        public new List<RulesTemplatesTerritoryPercentageEntity> GridSearch(RulesTemplatesTerritoryPercentageEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new RulesTemplatesTerritoryPercentageEntity GetRecordDetail(RulesTemplatesTerritoryPercentageEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new RulesTemplatesTerritoryPercentageEntity InternalUpdateExistingDetails(RulesTemplatesTerritoryPercentageEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(RulesTemplatesTerritoryPercentageEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
    #endregion

    #region Territory Template

    public class SetupTempTerrTemplateTest : TestBase<SetupTempTerrTemplateController, IBLSetupTempTerrTemplate, StubSetupTempTerrTemplateController, SetupTempTerrTemplateEntity>
    {
        [Fact]
        [Trait("Category", "SetupTempTerrTemplateTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTempTerrTemplateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTempTerrTemplateEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTempTerrTemplateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTempTerrTemplateTest")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTempTerrTemplateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTempTerrTemplateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTempTerrTemplateTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupTempTerrTemplateEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupTempTerrTemplateEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTempTerrTemplateTest")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupTempTerrTemplateEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupTempTerrTemplateEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SetupTempTerrTemplateTest")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SetupTempTerrTemplateEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SetupTempTerrTemplateEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupTempTerrTemplateController : SetupTempTerrTemplateController
    {
        public StubSetupTempTerrTemplateController(IBLSetupTempTerrTemplate bLSetupTempTerrTemplate) : base(bLSetupTempTerrTemplate)
        {
        }
        public new List<SetupTempTerrTemplateEntity> GridSearch(SetupTempTerrTemplateEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SetupTempTerrTemplateEntity GetRecordDetail(SetupTempTerrTemplateEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SetupTempTerrTemplateEntity InternalUpdateExistingDetails(SetupTempTerrTemplateEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SetupTempTerrTemplateEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SetupTempTerrTemplateEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion
}