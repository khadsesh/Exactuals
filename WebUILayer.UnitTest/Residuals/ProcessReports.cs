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
    #region Pension Extract
    public class ProcessReportsPensionExtractTest : TestBase<ProcessReportsPensionExtractController, IBLProcessReportsPensionExtract, StubProcessReportsPensionExtractController, ProcessReportsPensionExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsPensionExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsPensionExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsPensionExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsPensionExtractController : ProcessReportsPensionExtractController
    {
        public StubProcessReportsPensionExtractController(IBLProcessReportsPensionExtract bLProcessReportsPensionExtract) : base(bLProcessReportsPensionExtract)
        {
        }
        public new ProcessReportsPensionExtractEntity InternalUpdateExistingDetails(ProcessReportsPensionExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Forecasting Extract
    public class ProcessReportsForecastingExtractTest : TestBase<ProcessReportsForecastingExtractController, IBLProcessReportsForecastingExtract, StubProcessReportsForecastingExtractController, ProcessReportsForecastingExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsForecastingExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsForecastingExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsForecastingExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsForecastingExtractController : ProcessReportsForecastingExtractController
    {
        public StubProcessReportsForecastingExtractController(IBLProcessReportsForecastingExtract bLProcessReportsForecastingExtract) : base(bLProcessReportsForecastingExtract)
        {
        }
        public new ProcessReportsForecastingExtractEntity InternalUpdateExistingDetails(ProcessReportsForecastingExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Payments Extract
    public class ProcessReportsPymtsExtractTest : TestBase<ProcessReportsPymtsExtractController, IBLProcessReportsPymtsExtract, StubProcessReportsPymtsExtractController, ProcessReportsPymtsExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsPymtsExtractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsPymtsExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsPymtsExtractEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsPymtsExtractEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessReportsPymtsExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsPymtsExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsPymtsExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsPymtsExtractController : ProcessReportsPymtsExtractController
    {
        public StubProcessReportsPymtsExtractController(IBLProcessReportsPymtsExtract bLProcessReportsPymtsExtract) : base(bLProcessReportsPymtsExtract)
        {
        }

        public new List<ProcessReportsPymtsExtractEntity> GridSearch(ProcessReportsPymtsExtractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProcessReportsPymtsExtractEntity InternalUpdateExistingDetails(ProcessReportsPymtsExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Payments Extract For SAG
    public class ProcessReportsPymtsExtractForSAGTest : TestBase<ProcessReportsPymtsExtractForSAGController, IBLProcessReportsPymtsExtractForSAG, StubProcessReportsPymtsExtractForSAGController, ProcessReportsPymtsExtractForSAGEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsPymtsExtractForSAGController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsPymtsExtractForSAGEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsPymtsExtractForSAGEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsPymtsExtractForSAGEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsPymtsExtractForSAGController : ProcessReportsPymtsExtractForSAGController
    {
        public StubProcessReportsPymtsExtractForSAGController(IBLProcessReportsPymtsExtractForSAG bLProcessReportsPymtsExtractForSAG) : base(bLProcessReportsPymtsExtractForSAG)
        {
        }

        public new List<ProcessReportsPymtsExtractForSAGEntity> GridSearch(ProcessReportsPymtsExtractForSAGEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
    #endregion

    #region Reports Estimating Extract
    public class ProcessReportsEstimatingExtractTest : TestBase<ProcessReportsEstimatingExtractController, IBLProcessReportsEstimatingExtract, StubProcessReportsEstimatingExtractController, ProcessReportsEstimatingExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsEstimatingExtractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsEstimatingExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsReBillExtractEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsEstimatingExtractEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessReportsEstimatingExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsEstimatingExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsEstimatingExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsEstimatingExtractController : ProcessReportsEstimatingExtractController
    {
        public StubProcessReportsEstimatingExtractController(IBLProcessReportsEstimatingExtract bLProcessReportsEstimatingExtract) : base(bLProcessReportsEstimatingExtract)
        {
        }
        public new List<ProcessReportsReBillExtractEntity> GridSearch(ProcessReportsEstimatingExtractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessReportsEstimatingExtractEntity InternalUpdateExistingDetails(ProcessReportsEstimatingExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Reports Re Bill Extract
    public class ProcessReportsReBillExtractTest : TestBase<ProcessReportsReBillExtractController, IBLProcessReportsReBillExtract, StubProcessReportsReBillExtractController, ProcessReportsReBillExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsReBillExtractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsReBillExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsReBillExtractEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsReBillExtractEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessReportsReBillExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsReBillExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsReBillExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsReBillExtractController : ProcessReportsReBillExtractController
    {
        public StubProcessReportsReBillExtractController(IBLProcessReportsReBillExtract bLProcessReportsReBillExtract) : base(bLProcessReportsReBillExtract)
        {
        }
        public new List<ProcessReportsReBillExtractEntity> GridSearch(ProcessReportsReBillExtractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessReportsReBillExtractEntity InternalUpdateExistingDetails(ProcessReportsReBillExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Reports EP/Paris Payment Comparison
    public class ProcessReportsEPParisPaymentComparisonTest : TestBase<ProcessReportsEPParisPaymentComparisonController, IBLProcessReportsEPParisPaymentComparison, StubProcessReportsEPParisPaymentComparisonController, ProcessReportsEPParisPaymentComparisonEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsEPParisPaymentComparisonController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsEPParisPaymentComparisonEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsEPParisPaymentComparisonEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsEPParisPaymentComparisonController : ProcessReportsEPParisPaymentComparisonController
    {
        public StubProcessReportsEPParisPaymentComparisonController(IBLProcessReportsEPParisPaymentComparison bLProcessReportsEPParisPaymentComparison) : base(bLProcessReportsEPParisPaymentComparison)
        {
        }
        public new ProcessReportsEPParisPaymentComparisonEntity InternalUpdateExistingDetails(ProcessReportsEPParisPaymentComparisonEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Reports Residuals Status
    public class ProcessReportsResidualsStatusTest : TestBase<ProcessReportsResidualsStatusController, IBLProcessReportsResidualsStatus, StubProcessReportsResidualsStatusController, ProcessReportsResidualsStatusEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsResidualsStatusController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsResidualsStatusEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsResidualsStatusEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsResidualsStatusController : ProcessReportsResidualsStatusController
    {
        public StubProcessReportsResidualsStatusController(IBLProcessReportsResidualsStatus bLProcessReportsResidualsStatus) : base(bLProcessReportsResidualsStatus)
        {
        }
        public new ProcessReportsResidualsStatusEntity InternalUpdateExistingDetails(ProcessReportsResidualsStatusEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Reports Obligation Detail Extract
    public class ProcessReportsObligationDetailExtractTest : TestBase<ProcessReportsObligationDetailExtractController, IBLProcessReportsObligationDetailExtract, StubProcessReportsObligationDetailExtractController, ProcessReportsObligationDetailExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsObligationDetailExtractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsObligationDetailExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsObligationDetailExtractEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsObligationDetailExtractEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessReportsObligationDetailExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsObligationDetailExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsObligationDetailExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsObligationDetailExtractController : ProcessReportsObligationDetailExtractController
    {
        public StubProcessReportsObligationDetailExtractController(IBLProcessReportsObligationDetailExtract bLProcessReportsObligationDetailExtract) : base(bLProcessReportsObligationDetailExtract)
        {
        }
        public new List<ProcessReportsObligationDetailExtractEntity> GridSearch(ProcessReportsObligationDetailExtractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessReportsObligationDetailExtractEntity InternalUpdateExistingDetails(ProcessReportsObligationDetailExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Process Reports Talent Advance Extract
    public class ProcessReportsTalentAdvanceExtractTest : TestBase<ProcessReportsTalentAdvanceExtractController, IBLProcessReportsTalentAdvanceExtract, StubProcessReportsTalentAdvanceExtractController, ProcessReportsTalentAdvanceExtractEntity>
    {
        [Fact]
        [Trait("Category", "ProcessReportsTalentAdvanceExtractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessReportsTalentAdvanceExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessReportsTalentAdvanceExtractEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessReportsTalentAdvanceExtractEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessReportsTalentAdvanceExtractController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessReportsTalentAdvanceExtractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessReportsTalentAdvanceExtractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessReportsTalentAdvanceExtractController : ProcessReportsTalentAdvanceExtractController
    {
        public StubProcessReportsTalentAdvanceExtractController(IBLProcessReportsTalentAdvanceExtract bLProcessReportsTalentAdvanceExtract) : base(bLProcessReportsTalentAdvanceExtract)
        {
        }
        public new List<ProcessReportsTalentAdvanceExtractEntity> GridSearch(ProcessReportsTalentAdvanceExtractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ProcessReportsTalentAdvanceExtractEntity InternalUpdateExistingDetails(ProcessReportsTalentAdvanceExtractEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion
}
