using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.DataStaging;
using WebUILayer.UnitTest.Common;
using WebUILayer.Utilities;
using Xunit;

namespace WebUILayer.UnitTest.Datastaging
{
    public class TmpDataStagingUploadTest : TestBase<TmpDataStagingUploadController, IBLTmpDataStagingUpload, StubTmpDataStagingUploadController, TmpDataStagingUploadEntity>
    {
        [Fact]
        [Trait("Category", "TmpDataStagingUploadController")]
        public void test_GridSearch_method()
        {
            mockConfig = new Mock<IConfig>();
            mock.Setup(x => x.GetTmpDataStagingUploadList(It.IsAny<TmpDataStagingUploadEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetConfigController(mockConfig).GridSearch(It.IsAny<TmpDataStagingUploadEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "TmpDataStagingUploadController")]
        public void test_GetRecordDetail_method()
        {
            //mockConfig = new Mock<IConfig>();
            //mock.Setup(x => x.GetDetail(It.IsAny<TmpDataStagingUploadEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            //mockConfig.Setup(c => c.STGAdjustmentFolderPath).Returns("path");
            //Assert.NotNull(GetConfigController(mockConfig).GetRecordDetail(It.IsAny<TmpDataStagingUploadEntity>(), new ExceptionMessage()));
        }
    }

    public class StubTmpDataStagingUploadController : TmpDataStagingUploadController
    {
        public StubTmpDataStagingUploadController(IBLTmpDataStagingUpload blTmpDataStagingUpload, IConfig config) : base(blTmpDataStagingUpload, config)
        {
        }

        public new List<TmpDataStagingUploadEntity> GridSearch(TmpDataStagingUploadEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new TmpDataStagingUploadEntity GetRecordDetail(TmpDataStagingUploadEntity searchModel, ExceptionMessage message)
        {
            return base.GetRecordDetail(searchModel, message);
        }
    }
}