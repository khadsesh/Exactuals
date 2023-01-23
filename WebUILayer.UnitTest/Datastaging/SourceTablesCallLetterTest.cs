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
    public class SourceTablesCallLetterTest : TestBase<SourceTablesCallLetterController, IBLSourceTablesCallLetter, StubSourceTablesCallLetterController, SourceTablesCallLetterEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesCallLetterController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesCallLetterEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesCallLetterEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCallLetterController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesCallLetterEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesCallLetterEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCallLetterController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesCallLetterEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesCallLetterEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCallLetterController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesCallLetterEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesCallLetterEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSourceTablesCallLetterController : SourceTablesCallLetterController
    {
        public StubSourceTablesCallLetterController(IBLSourceTablesCallLetter bLSourceTablesCallLetterController) : base(bLSourceTablesCallLetterController)
        {
        }

        public new List<SourceTablesCallLetterEntity> GridSearch(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SourceTablesCallLetterEntity GetRecordDetail(SourceTablesCallLetterEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SourceTablesCallLetterEntity InternalUpdateExistingDetails(SourceTablesCallLetterEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SourceTablesCallLetterEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}