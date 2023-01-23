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

    public class CodesSystemCodeTest
    { 
        [Fact]
        [Trait("Category", "CodesSystemCodeController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLCodesSystemCode>();
            var service = new StubCodesSystemCodeController(mockObject.Object);
            mockObject.Setup(x => x.UpdateSystemCodeDetail(It.IsAny<CodesSystemCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(systemCodeEntity);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<CodesSystemCodeEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }
    
        [Fact]
        [Trait("Category", "CodesSystemCodeController")]
        public void test_InternalUpdateNewDetails_method()
        {
            var mockObject = new Mock<IBLCodesSystemCode>();
            var service = new StubCodesSystemCodeController(mockObject.Object);
            mockObject.Setup(x => x.AddSystemCodeDetail(It.IsAny<CodesSystemCodeEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<CodesSystemCodeEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "CodesSystemCodeController")]
        public void test_GetMarketCodeTypeAll_method()
        {
            var mockObject = new Mock<IBLCodesSystemCode>();
            var service = new StubCodesSystemCodeController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketCodeTypeAll(It.IsAny<CodesSystemCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(systemCodeEntityList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetMarketCodeTypeAll(It.IsAny<CodesSystemCodeEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }

        [Fact]
        [Trait("Category", "CodesSystemCodeController")]
        public void test_GetMarketSystemCode_method()
        {
            var mockObject = new Mock<IBLCodesSystemCode>();
            var service = new CodesSystemCodeController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketSystemCode(It.IsAny<CodesSystemCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(systemCodeEntityList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetMarketSystemCode(It.IsAny<CodesSystemCodeEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }

        [Fact]
        [Trait("Category", "CodesSystemCodeController")]
        public void test_GetMarketSystemCodeDetail_method()
        {
            var mockObject = new Mock<IBLCodesSystemCode>();
            var service = new CodesSystemCodeController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketSystemCodeDetail(It.IsAny<CodesSystemCodeEntity>(), It.IsAny<ExceptionMessage>())).Returns(systemCodeEntity);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetMarketSystemCodeDetail(It.IsAny<CodesSystemCodeEntity>());
            Assert.NotNull(result);
        }

        private List<CodesSystemCodeEntity> systemCodeEntityList()
        {
            return new List<CodesSystemCodeEntity> { new CodesSystemCodeEntity() };
        }

        private CodesSystemCodeEntity systemCodeEntity()
        {
            return new CodesSystemCodeEntity();
        }
        private Mock<ISession> CreateStringSession(StubCodesMarketGroupController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        private Mock<ISession> CreateStringSession(CodesSystemCodeController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }

    public class StubCodesSystemCodeController : CodesSystemCodeController
    {
        public StubCodesSystemCodeController(IBLCodesSystemCode blSystemCode) : base(blSystemCode)
        {
        }

        public new CodesSystemCodeEntity InternalUpdateExistingDetails(CodesSystemCodeEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(CodesSystemCodeEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

    }
}
