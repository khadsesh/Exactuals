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
    public class SourceTablesCalendarTest : TestBase<SourceTablesCalendarController, IBLSourceTablesCalendar, StubSourceTablesCalendarController, SourceTablesCalendarEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesCalendarController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesCalendarEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesCalendarEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesCalendarEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesCalendarEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesCalendarEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesCalendarEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesCalendarEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesCalendarEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSourceTablesCalendarController : SourceTablesCalendarController
    {
        public StubSourceTablesCalendarController(IBLSourceTablesCalendar bLSourceTablesCalendar) : base(bLSourceTablesCalendar)
        {
        }

        public new List<SourceTablesCalendarEntity> GridSearch(SourceTablesCalendarEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SourceTablesCalendarEntity GetRecordDetail(SourceTablesCalendarEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SourceTablesCalendarEntity InternalUpdateExistingDetails(SourceTablesCalendarEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SourceTablesCalendarEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }

    public class SourceTablesCalendarDayTest : TestBase<SourceTablesCalendarDayController, IBLSourceTablesCalendarDay, StubSourceTablesCalendarDayController, SourceTablesCalendarDayEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesCalendarDayController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesCalendarDayEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesCalendarDayEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarDayController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<SourceTablesCalendarDayEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<SourceTablesCalendarDayEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarDayController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<SourceTablesCalendarDayEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<SourceTablesCalendarDayEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarDayController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<SourceTablesCalendarDayEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<SourceTablesCalendarDayEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SourceTablesCalendarDayController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<SourceTablesCalendarDayEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<SourceTablesCalendarDayEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubSourceTablesCalendarDayController : SourceTablesCalendarDayController
    {
        public StubSourceTablesCalendarDayController(IBLSourceTablesCalendarDay bLSourceTablesCalendarDay) : base(bLSourceTablesCalendarDay)
        {
        }

        public new List<SourceTablesCalendarDayEntity> GridSearch(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new SourceTablesCalendarDayEntity GetRecordDetail(SourceTablesCalendarDayEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new SourceTablesCalendarDayEntity InternalUpdateExistingDetails(SourceTablesCalendarDayEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SourceTablesCalendarDayEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SourceTablesCalendarDayEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}