using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;


namespace WebUILayer.UnitTest.Residuals
{
    public class RevMatrixExtractReportTest : TestBase<StubRevMatrixExtractReportController, IBLRevMatrixExtractReport, StubRevMatrixExtractReportController, RevMatrixExtractReportEntity>
    {
        [Fact]
        [Trait("Category", "RevMatrixExtractReportController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RevMatrixExtractReportEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RevMatrixExtractReportEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRevMatrixExtractReportController : RevMatrixExtractReportController
    {
        public StubRevMatrixExtractReportController(IBLRevMatrixExtractReport bLRevMatrixExtractReport) : base(bLRevMatrixExtractReport)
        {
        }

        public new void InternalUpdateNewDetails(RevMatrixExtractReportEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
