using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Admin;
using Xunit;
using System;
using Microsoft.AspNetCore.Http;


namespace WebUILayer.UnitTest.Admin
{

    public class CodesMarketListTest
    {
        [Fact]
        [Trait("Category", "MarketListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLCodesMarketList>();
            var service = new StubCodesMarketListController(mockObject.Object);
            mockObject.Setup(x => x.UpdateMarketCodeDetail(It.IsAny<CodesMarketListEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<CodesMarketListEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "MarketListController")]
        public void test_InternalUpdateNewDetails_method()
        {
            var mockObject = new Mock<IBLCodesMarketList>();
            var service = new StubCodesMarketListController(mockObject.Object);
            mockObject.Setup(x => x.AddMarketCodeDetail(It.IsAny<CodesMarketListEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<CodesMarketListEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "MarketListController")]
        public void test_InternalDeleteDetailsById_method()
        {
            var mockObject = new Mock<IBLCodesMarketList>();
            var service = new StubCodesMarketListController(mockObject.Object);
            mockObject.Setup(x => x.DeleteMarketCodeDetail(It.IsAny<CodesMarketListEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalDeleteDetailsById(It.IsAny<CodesMarketListEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();

        }

        [Fact]
        [Trait("Category", "MarketListController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLCodesMarketList>();
            var service = new StubCodesMarketListController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketCodeList(It.IsAny<CodesMarketListEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketLists);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<CodesMarketListEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "MarketListController")]
        public void test_RecordDetail_method()
        {
            var mockObject = new Mock<IBLCodesMarketList>();
            var service = new StubCodesMarketListController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketCodeDetail(It.IsAny<CodesMarketListEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(It.IsAny<CodesMarketListEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }


        private List<CodesMarketListEntity> marketLists()
        {
            return new List<CodesMarketListEntity> { new CodesMarketListEntity() };
        }

        private CodesMarketListEntity marketList()
        {
            return new CodesMarketListEntity();
        }

        private Mock<ISession> CreateStringSession(CodesMarketListController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }

    public class StubCodesMarketListController : CodesMarketListController
    {
        public StubCodesMarketListController(IBLCodesMarketList blMarketList) : base(blMarketList)
        {
        }

        public new List<CodesMarketListEntity> GridSearch(CodesMarketListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new CodesMarketListEntity GetRecordDetail(CodesMarketListEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new CodesMarketListEntity InternalUpdateExistingDetails(CodesMarketListEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(CodesMarketListEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(CodesMarketListEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }

}
