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
    public class SourceTablesLicensorTest : TestBase<SourceTablesLicensorController, IBLSourceTablesLicensor, StubSourceTablesLicensorController, SourceTablesLicensorEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesLicensorController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicensorController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesLicensorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicensorController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesLicensorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesLicensorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicensorController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesLicensorEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesLicensorEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }


        [Fact]
        [Trait("Category", "SourceTablesLicensorController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SourceTablesLicensorEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SourceTablesLicensorEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

    }

    public class StubSourceTablesLicensorController : SourceTablesLicensorController
    {
        public StubSourceTablesLicensorController(IBLSourceTablesLicensor blSourceTablesLicensor) : base(blSourceTablesLicensor)
        {

        }
        public new List<SourceTablesLicensorEntity> GridSearch(SourceTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SourceTablesLicensorEntity GetRecordDetail(SourceTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SourceTablesLicensorEntity InternalUpdateExistingDetails(SourceTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(SearchContext, message);
        }
        public new void InternalUpdateNewDetails(SourceTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(SearchContext, message);
        }
        public new void InternalDeleteDetailsById(SourceTablesLicensorEntity SearchContext, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(SearchContext, message);
        }
    }

    public class SourceTablesLicenseTest : TestBase<SourceTablesLicenseController, IBLSourceTablesLicense, StubSourceTablesLicenseController, SourceTablesLicenseEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesLicenseController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesLicenseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesLicenseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicenseController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesLicenseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesLicenseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicenseController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesLicenseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesLicenseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesLicenseController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesLicenseEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesLicenseEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

    }

    public class StubSourceTablesLicenseController : SourceTablesLicenseController
    {
        public StubSourceTablesLicenseController(IBLSourceTablesLicense blSourceTablesLicense) : base(blSourceTablesLicense)
        {
        }
        public new List<SourceTablesLicenseEntity> GridSearch(SourceTablesLicenseEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SourceTablesLicenseEntity GetRecordDetail(SourceTablesLicenseEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new SourceTablesLicenseEntity InternalUpdateExistingDetails(SourceTablesLicenseEntity SearchContext, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(SearchContext, message);
        }
        public new void InternalUpdateNewDetails(SourceTablesLicenseEntity SearchContext, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(SearchContext, message);
        }
    }
}
