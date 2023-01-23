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
    public class SecurityRoleTest
    {
        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_GetSecurityRoles_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new SecurityRoleController(mockObject.Object);
            mockObject.Setup(x => x.GetSecurityRoles(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(securityRoleList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetSecurityRoles(It.IsAny<SecurityRoleEntity>());
            Assert.Equal(result.EntityList.Count, 1);
        }

        private List<SecurityRoleEntity> securityRoleList()
        {
            return new List<SecurityRoleEntity> { new SecurityRoleEntity() };
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_GetSecurityRoleDetail_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new SecurityRoleController(mockObject.Object);
            mockObject.Setup(x => x.GetSecurityRoleDetail(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(securityRole);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetSecurityRoleDetail(It.IsAny<SecurityRoleEntity>());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_GetSecurityRoleAssign_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new SecurityRoleController(mockObject.Object);
            mockObject.Setup(x => x.GetSecurityRoleAssign(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(securityRoleList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetSecurityRoleAssign(It.IsAny<SecurityRoleEntity>());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_UpadateSecurityRoleAssign_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new SecurityRoleController(mockObject.Object);
            mockObject.Setup(x => x.UpadateSecurityRoleAssign(It.IsAny<List<SecurityRoleEntity>>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.UpadateSecurityRoleAssign(It.IsAny<List<SecurityRoleEntity>>());
            Assert.NotNull(result);
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new StubSecurityRoleController(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            mockObject.Setup(x => x.UpdateSecurityRole(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(securityRole);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<SecurityRoleEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_InternalUpdateNewDetails_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new StubSecurityRoleController(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            mockObject.Setup(x => x.AddSecurityRole(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>()));            
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<SecurityRoleEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityRoleController")]
        public void test_InternalDeleteDetailsById_method()
        {
            var mockObject = new Mock<IBLSecurityRole>();
            var service = new StubSecurityRoleController(mockObject.Object);
            mockObject.Setup(x => x.DeleteSecurityRole(It.IsAny<SecurityRoleEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalDeleteDetailsById(It.IsAny<SecurityRoleEntity>(), new ExceptionMessage());
            mockObject.VerifyAll();

        }


        private CodesMarketGroupEntity marketGroup()
        {
            return new CodesMarketGroupEntity();
        }

        private SecurityRoleEntity securityRole()
        {
            return new SecurityRoleEntity();
        }
        private Mock<ISession> CreateStringSession(SecurityRoleController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }

    public class StubSecurityRoleController : SecurityRoleController
    {
        public StubSecurityRoleController(IBLSecurityRole BLSecurityRole) : base(BLSecurityRole)
        {
        }

        public new SecurityRoleEntity InternalUpdateExistingDetails(SecurityRoleEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(SecurityRoleEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(SecurityRoleEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }


}
