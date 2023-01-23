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
    #region Process Monitor
    public class ProcessMonitorTest : TestBase<ProcessMonitorController, IBLProcessMonitor, StubProcessMonitorController, ProcessMonitorEntity>
    {
        [Fact]
        [Trait("Category", "ProcessMonitorController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordDetailList(It.IsAny<ProcessMonitorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessMonitorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessMonitorController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetailList(It.IsAny<ProcessMonitorEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<ProcessMonitorEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessMonitorController")]
        public void test_TreeSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessMonitorTreeModel>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessMonitorTreeModel>);
            Assert.Single(GetController().TreeSearch(It.IsAny<ProcessMonitorTreeModel>(), new ExceptionMessage()));
        }


    }

    public class StubProcessMonitorController : ProcessMonitorController
    {
        public StubProcessMonitorController(IBLProcessMonitor bLProcessMonitor) : base(bLProcessMonitor)
        {
        }
        public new List<ProcessMonitorEntity> GridSearch(ProcessMonitorEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProcessMonitorEntity GetRecordDetail(ProcessMonitorEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new List<ProcessMonitorTreeModel> TreeSearch(ProcessMonitorTreeModel SearchContext, ExceptionMessage message)
        {
            return base.TreeSearch(SearchContext, message);
        }
    }
    #endregion

    #region Process Monitor Actions
    public class ProcessMonitorActionsTest : TestBase<ProcessMonitorActionsController, IBLProcessMonitorActions, StubProcessMonitorActionsController, ProcessMonitorActionEntity>
    {
        [Fact]
        [Trait("Category", "ProcessMonitorActionsController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessMonitorActionEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessMonitorActionGridModel>);
            Assert.Null(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessMonitorActionEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessMonitorActionsController : ProcessMonitorActionsController
    {
        public StubProcessMonitorActionsController(IBLProcessMonitorActions bLProcessMonitorActions) : base(bLProcessMonitorActions)
        {
        }
        public new List<ProcessMonitorActionGridModel> GridSearch(ProcessMonitorActionEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProcessMonitorActionEntity GetRecordDetail(ProcessMonitorActionEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new ProcessMonitorActionEntity InternalUpdateExistingDetails(ProcessMonitorActionEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Process Monitor Offline
    public class ProcessMonitorOfflineTest : TestBase<ProcessMonitorOfflineController, IBLProcessMonitorOffline, StubProcessMonitorOfflineController, ProcessMonitorOfflineEntity>
    {
        [Fact]
        [Trait("Category", "ProcessMonitorOfflineController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<ProcessMonitorOfflineEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<ProcessMonitorOfflineEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<ProcessMonitorOfflineEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "ProcessMonitorOfflineController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<ProcessMonitorOfflineEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<ProcessMonitorOfflineEntity>(), new ExceptionMessage()));
        }
    }

    public class StubProcessMonitorOfflineController : ProcessMonitorOfflineController
    {
        public StubProcessMonitorOfflineController(IBLProcessMonitorOffline bLProcessMonitorOffline) : base(bLProcessMonitorOffline)
        {
        }
        public new List<ProcessMonitorOfflineEntity> GridSearch(ProcessMonitorOfflineEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProcessMonitorOfflineEntity InternalUpdateExistingDetails(ProcessMonitorOfflineEntity SearchContext, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(SearchContext, message);
        }
    }
    #endregion
}