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

    public class CodesMarketGroupMatrixTest
    {
        Mock<IBLCodesMarketGroupMatrix> mockCodesMarketGroupMatrix;
        
        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_InternalUpdateNewDetails_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroupMatrix>();
            var service = new StubCodesMarketGroupMatrixController(mockObject.Object);
            mockObject.Setup(x => x.AddMarketGroupMatrix(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<CodesMarketGroupMatrixEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_InternalDeleteDetailsById_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroupMatrix>();
            var service = new StubCodesMarketGroupMatrixController(mockObject.Object);
            mockObject.Setup(x => x.DeleteMarketGroupMatrix(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalDeleteDetailsById(It.IsAny<CodesMarketGroupMatrixEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();
        }
        
        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_GetMarketCodeList_method()
        {
            CodesMarketGroupMatrixController controller = GetControllerContext();
            mockCodesMarketGroupMatrix.Setup(x => x.GetMarketCodeList(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstMarketGroupMatrix);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetMarketCodeList(It.IsAny<CodesMarketGroupMatrixEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }

        private CodesMarketGroupMatrixController GetControllerContext()
        {
            mockCodesMarketGroupMatrix = new Mock<IBLCodesMarketGroupMatrix>();
            return new CodesMarketGroupMatrixController(mockCodesMarketGroupMatrix.Object);
        }

        private Mock<ISession> CreateStringSession(CodesMarketGroupMatrixController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_GetMarketGroupList_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroupMatrix>();
            var service = new CodesMarketGroupMatrixController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketGroupList(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstGroupMarketentity);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetMarketGroupList(It.IsAny<CodesMarketGroupMatrixEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }

        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_GetMarketMatrixResidual_method()
        {            
            CodesMarketGroupMatrixController controller = GetControllerContext();
            mockCodesMarketGroupMatrix.Setup(x => x.GetMarketMatrixResidual(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstMarketMatrix);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetMarketMatrixResidual(It.IsAny<CodesMarketGroupMatrixEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }
        
        [Fact]
        [Trait("Category", "MarketGroupMatrixController")]
        public void test_GetMarketMatrixParticipant_method()
        {
            var mockObject = new Mock<IBLCodesMarketGroupMatrix>();
            var service = new CodesMarketGroupMatrixController(mockObject.Object);
            mockObject.Setup(x => x.GetMarketMatrixParticipant(It.IsAny<CodesMarketGroupMatrixEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstMarketMatrix);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetMarketMatrixParticipant(It.IsAny<CodesMarketGroupMatrixEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }


        private List<CodesMarketGroupMatrixEntity> lstMarketMatrix()
        {
            return new List<CodesMarketGroupMatrixEntity> { new CodesMarketGroupMatrixEntity() };
        }

        private List<CodesMarketListEntity> lstMarketGroupMatrix()
        {
            return new List<CodesMarketListEntity>() { new CodesMarketListEntity() };
        }

        private List<CodesMarketGroupEntity> lstGroupMarketentity()
        {
            return new List<CodesMarketGroupEntity>() { new CodesMarketGroupEntity() };
        }

    }

    public class StubCodesMarketGroupMatrixController : CodesMarketGroupMatrixController
    {
        public StubCodesMarketGroupMatrixController(IBLCodesMarketGroupMatrix blMarketGroupMatrix) : base(blMarketGroupMatrix)
        {
        }

        public new void InternalUpdateNewDetails(CodesMarketGroupMatrixEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(CodesMarketGroupMatrixEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
