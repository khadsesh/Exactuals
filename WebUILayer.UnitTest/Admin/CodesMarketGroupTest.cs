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

    public class CodesMarketGroupTest
    {
        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new StubCodesMarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.UpdateMarketGroupDetail(It.IsAny<CodesMarketGroupEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketGroup);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<CodesMarketGroupEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_InternalUpdateNewDetails_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new StubCodesMarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.AddMarketGroupDetail(It.IsAny<CodesMarketGroupEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<CodesMarketGroupEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();

        }

        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_IInternalDeleteDetailsById_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new StubCodesMarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.DeleteMarketGroupCode(It.IsAny<CodesMarketGroupEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalDeleteDetailsById(It.IsAny<CodesMarketGroupEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();

        }

        private List<CodesMarketGroupEntity> marketGroupList()
        {
            return new List<CodesMarketGroupEntity> { new CodesMarketGroupEntity() };
        }

        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_GetMarketGroupListAll_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new StubCodesMarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketGroupListAll(It.IsAny<CodesMarketGroupEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketGroupList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<CodesMarketGroupEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_GetMarketGroupDetail_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new StubCodesMarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketGroupDetail(It.IsAny<CodesMarketGroupEntity>(), It.IsAny<ExceptionMessage>())).Returns(marketGroup);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(It.IsAny<CodesMarketGroupEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "MarketGroupController")]
        public void test_AddRemoveMarketCodeAssign_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroup>();
            var service = new MarketGroupController(mockObject.Object);
            mockObject.Setup(x => x.UpdateMarketGroupAssign(It.IsAny<List<CodesMarketGroupEntity>>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.AddRemoveMarketCodeAssign(It.IsAny<List<CodesMarketGroupEntity>>());
            Assert.NotNull(result);
            mockObject.VerifyAll();
        }

        private CodesMarketGroupEntity marketGroup()
        {
            return new CodesMarketGroupEntity();
        }
        private Mock<ISession> CreateStringSession(MarketGroupController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }

    public class StubCodesMarketGroupController : MarketGroupController
    {
        public StubCodesMarketGroupController(IBLCodesMarketGroup blMarketGroup) : base(blMarketGroup)
        {
        }

        public new List<CodesMarketGroupEntity> GridSearch(CodesMarketGroupEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new CodesMarketGroupEntity GetRecordDetail(CodesMarketGroupEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }


        public new CodesMarketGroupEntity InternalUpdateExistingDetails(CodesMarketGroupEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(CodesMarketGroupEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(CodesMarketGroupEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
