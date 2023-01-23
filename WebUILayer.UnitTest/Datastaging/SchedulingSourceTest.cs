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
    public class SchedulingSourceTest : TestBase<SchedulingSourceController, IBLSchedulingSource, StubSchedulingSourceController, SchedulingSourceDetails>
    {
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingSourceDetails>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<SchedulingSourceGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSourceDetails>(), new ExceptionMessage()));
        }
        
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingSourceDetails>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingSourceDetails>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingSourceDetails>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingSourceDetails>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingSourceDetails>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingSourceDetails>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingSourceDetails>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingSourceDetails>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class SchedulingSourceLayout : TestBase<SchedulingSourceLayoutController, IBLSchedulingSourceLayout, StubSchedulingSourceLayoutController, SchedulingSourceLayoutEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class SchedulingSourceLayoutSequence : TestBase<SchedulingSourceLayoutSequenceController, IBLSchedulingSourceLayoutSequence, StubSchedulingSourceLayoutSequenceController, SchedulingSourceLayoutEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingSourceLayoutEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingSourceLayoutEntity>(), new ExceptionMessage()));
        }
    }

    public class SchedulingSourceNotify : TestBase<SchedulingSourceNotifyController, IBLSchedulingSourceNotify, StubSchedulingSourceNotifyController, SchedulingSourceNotifyEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingSourceNotifyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSourceNotifyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingSourceNotifyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingSourceNotifyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SchedulingSourceNotifyEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SchedulingSourceNotifyEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingSourceNotifyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingSourceNotifyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SchedulingSourceNotifyEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SchedulingSourceNotifyEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class SchedulingSourceSchedule : TestBase<SchedulingSourceScheduleController, IBLSchedulingSourceSchedule, StubSchedulingSourceScheduleController, SchedulingSourceScheduleEntity>
    {
        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SchedulingSourceScheduleEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SchedulingSourceScheduleEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_GridDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SchedulingSourceScheduleEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SchedulingSourceScheduleEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SchedulingSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SchedulingSourceScheduleEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SchedulingSourceScheduleEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSchedulingSourceController : SchedulingSourceController
    {
        public StubSchedulingSourceController(IBLSchedulingSource BLSchedulingSource) : base(BLSchedulingSource)
        {
        }
        public new List<SchedulingSourceGridModel> GridSearch(SchedulingSourceDetails SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingSourceDetails GetRecordDetail(SchedulingSourceDetails SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingSourceDetails InternalUpdateExistingDetails(SchedulingSourceDetails updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingSourceDetails newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingSourceDetails deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class StubSchedulingSourceLayoutController : SchedulingSourceLayoutController
    {
        public StubSchedulingSourceLayoutController(IBLSchedulingSourceLayout BLSchedulingSourceLayout) : base(BLSchedulingSourceLayout)
        {
        }
        public new List<SchedulingSourceLayoutEntity> GridSearch(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingSourceLayoutEntity InternalUpdateExistingDetails(SchedulingSourceLayoutEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingSourceLayoutEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingSourceLayoutEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class StubSchedulingSourceLayoutSequenceController : SchedulingSourceLayoutSequenceController
    {
        public StubSchedulingSourceLayoutSequenceController(IBLSchedulingSourceLayoutSequence BLSchedulingSourceLayoutSequence) : base(BLSchedulingSourceLayoutSequence)
        {
        }
        public new List<SchedulingSourceLayoutEntity> GridSearch(SchedulingSourceLayoutEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new SchedulingSourceLayoutEntity InternalUpdateExistingDetails(SchedulingSourceLayoutEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }

    public class StubSchedulingSourceNotifyController : SchedulingSourceNotifyController
    {
        public StubSchedulingSourceNotifyController(IBLSchedulingSourceNotify BLSchedulingSourceNotify) : base(BLSchedulingSourceNotify)
        {
        }
        public new List<SchedulingSourceNotifyEntity> GridSearch(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingSourceNotifyEntity GetRecordDetail(SchedulingSourceNotifyEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SchedulingSourceNotifyEntity InternalUpdateExistingDetails(SchedulingSourceNotifyEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SchedulingSourceNotifyEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SchedulingSourceNotifyEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

    public class StubSchedulingSourceScheduleController : SchedulingSourceScheduleController
    {
        public StubSchedulingSourceScheduleController(IBLSchedulingSourceSchedule BLSchedulingSourceSchedule) : base(BLSchedulingSourceSchedule)
        {
        }
        public new List<SchedulingSourceScheduleEntity> GridSearch(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SchedulingSourceScheduleEntity GetRecordDetail(SchedulingSourceScheduleEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new void InternalUpdateNewDetails(SchedulingSourceScheduleEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}