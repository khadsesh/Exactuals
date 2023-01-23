using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Moq;
using WebUILayer.Controllers.DataStaging;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Datastaging
{
    public class ReportsPictureReconTest : TestBase<ReportsPictureReconController, IBLReportsPictureRecon, StubReportsPictureReconController, ReportsPictureReconEntity>
    {
        [Fact]
        [Trait("Category", "ReportsPictureReconController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ReportsPictureReconEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ReportsPictureReconEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ReportsPictureReconController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<ReportsPictureReconEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<ReportsPictureReconEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubReportsPictureReconController : ReportsPictureReconController
    {
        public StubReportsPictureReconController(IBLReportsPictureRecon BLReportsPictureRecon) : base(BLReportsPictureRecon)
        {
        }

        public new ReportsPictureReconEntity GetRecordDetail(ReportsPictureReconEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new void InternalUpdateNewDetails(ReportsPictureReconEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
