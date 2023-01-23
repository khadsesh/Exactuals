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
    #region  Setup Talent
    public class SetupTalentTest : TestBase<StubSetupTalentController, IBLSetupTalent, StubSetupTalentController, SetupTalentEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTalentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTalentEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupTalentEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupTalentEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupTalentEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupTalentEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SetupTalentController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SetupTalentEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SetupTalentEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupTalentController : SetupTalentController
    {
        public StubSetupTalentController(IBLSetupTalent blSetupTalent) : base(blSetupTalent)
        {
        }
        public new List<SetupTalentGridModel> GridSearch(SetupTalentEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupTalentEntity GetRecordDetail(SetupTalentEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupTalentEntity InternalUpdateExistingDetails(SetupTalentEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(SetupTalentEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(SetupTalentEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region  Setup Talent Payee Benefic
    public class SetupTalentPayeeBeneficTest : TestBase<SetupTalentPayeeBeneficController, IBLSetupTalentPayeeBenefic, StubSetupTalentPayeeBeneficController, SetupTalentPayeeBeneficEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentPayeeBeneficController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentPayeeBeneficEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentPayeeBeneficGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentPayeeBeneficEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentPayeeBeneficController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTalentPayeeBeneficEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTalentPayeeBeneficEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentPayeeBeneficController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupTalentPayeeBeneficEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupTalentPayeeBeneficEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentPayeeBeneficController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SetupTalentPayeeBeneficEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SetupTalentPayeeBeneficEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SetupTalentPayeeBeneficController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SetupTalentPayeeBeneficEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SetupTalentPayeeBeneficEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSetupTalentPayeeBeneficController : SetupTalentPayeeBeneficController
    {
        public StubSetupTalentPayeeBeneficController(IBLSetupTalentPayeeBenefic blSetupTalentPayeeBenefic) : base(blSetupTalentPayeeBenefic)
        {
        }
        public new List<SetupTalentPayeeBeneficGridModel> GridSearch(SetupTalentPayeeBeneficEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupTalentPayeeBeneficEntity GetRecordDetail(SetupTalentPayeeBeneficEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupTalentPayeeBeneficEntity InternalUpdateExistingDetails(SetupTalentPayeeBeneficEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(SetupTalentPayeeBeneficEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(SetupTalentPayeeBeneficEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region  Setup Talent Report
    public class SetupTalentReportTest : TestBase<SetupTalentReportController, IBLSetupTalentReport, StubSetupTalentReportController, SetupTalentReportEntity>
    {
        [Fact]
        [Trait("Category", "SetupTalentReportController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupTalentReportEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupTalentReportProductGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupTalentReportEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SetupTalentReportController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupTalentReportEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupTalentReportEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSetupTalentReportController : SetupTalentReportController
    {
        public StubSetupTalentReportController(IBLSetupTalentReport blSetupTalentReport) : base(blSetupTalentReport)
        {
        }
        public new List<SetupTalentReportProductGridModel> GridSearch(SetupTalentReportEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupTalentReportEntity GetRecordDetail(SetupTalentReportEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }
    #endregion
}