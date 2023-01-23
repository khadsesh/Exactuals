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
    public class ResStatusTest : TestBase<StubStatusResController, IBLSetupStatus, StubStatusResController, SetupStatusEntity>
    {
        [Fact]
        [Trait("Category", "StatusResController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SetupStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SetupStatusGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SetupStatusEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "StatusResController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SetupStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SetupStatusEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "StatusResController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SetupStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SetupStatusEntity>(), new ExceptionMessage()));
        }
    }

    public class StubStatusResController : SetupStatusController
    {
        public StubStatusResController(IBLSetupStatus bLSetupStatus) : base(bLSetupStatus)
        {
        }
        public new List<SetupStatusGridModel> GridSearch(SetupStatusEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SetupStatusEntity GetRecordDetail(SetupStatusEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SetupStatusEntity InternalUpdateExistingDetails(SetupStatusEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
}