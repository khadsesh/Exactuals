using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Admin;
using Xunit;
using Microsoft.AspNetCore.Http;

namespace WebUILayer.UnitTest
{
    public class SecurityUserTest
    {
       
        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void testexception_UpdateSecurityUserContract_method()
        {
            SecurityUserEntity securityUserEntity = new SecurityUserEntity();
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.UpdateSecurityUserContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var message = securityUserController.UpdateSecurityUserContract(new SecurityUserEntity());
            Assert.Throws<Exception>(() => mockIBLSecurityUser.Object.UpdateSecurityUserContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(message);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void test_UpdateSecurityUserContract_method()
        {
            SecurityUserEntity securityUserEntity = new SecurityUserEntity();
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.UpdateSecurityUserContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>()));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var message = securityUserController.UpdateSecurityUserContract(new SecurityUserEntity());
            Assert.NotNull(message);
            mockIBLSecurityUser.VerifyAll();
           }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void testexception_UpdateSecurityUserResidualContract_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.UpdateSecurityUserResidualContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var message = securityUserController.UpdateSecurityUserResidualContract(new SecurityUserEntity()) as JsonResult;
            Assert.Throws<Exception>(() => mockIBLSecurityUser.Object.UpdateSecurityUserResidualContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(message);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void test_UpdateSecurityUserResidualContract_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.UpdateSecurityUserResidualContract(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>()));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var message = securityUserController.UpdateSecurityUserResidualContract(new SecurityUserEntity()) as JsonResult;
            Assert.NotNull(message);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void test_LoadSecurityUserAssign_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();

            mockIBLSecurityUser.Setup(x => x.SearchSecurityUserAssign(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>())).Returns(ReturnMockResult);
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = securityUserController.LoadSecurityUserAssign(new SecurityUserEntity());
            Assert.Equal(result.EntityList.Count, 1);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void testexception_LoadSecurityUserAssign_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();

            mockIBLSecurityUser.Setup(x => x.SearchSecurityUserAssign(It.IsAny<SecurityUserEntity>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = securityUserController.LoadSecurityUserAssign(new SecurityUserEntity());
            Assert.Throws<Exception>(() => mockIBLSecurityUser.Object.SearchSecurityUserAssign(It.IsAny<SecurityUserEntity>(), new ExceptionMessage()));
            Assert.NotNull(result);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void test_SaveSecurityUserAssign_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.AddRemoveSecurityUserAssign(It.IsAny<List<SecurityUserEntity>>(), It.IsAny<ExceptionMessage>()));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = securityUserController.SaveSecurityUserAssign(ReturnMockResult());
            Assert.NotNull(result);
            mockIBLSecurityUser.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityUserController")]
        public void testexception_SaveSecurityUserAssign_method()
        {
            var mockIBLSecurityUser = new Mock<IBLSecurityUser>();
            mockIBLSecurityUser.Setup(x => x.AddRemoveSecurityUserAssign(It.IsAny<List<SecurityUserEntity>>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            SecurityUserController securityUserController = new SecurityUserController(mockIBLSecurityUser.Object);
            Mock<ISession> mockSession = CreateStringSession(securityUserController);
            securityUserController.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = securityUserController.SaveSecurityUserAssign(ReturnMockResult());
            Assert.Throws<Exception>(() => mockIBLSecurityUser.Object.AddRemoveSecurityUserAssign(It.IsAny<List<SecurityUserEntity>>(), It.IsAny<ExceptionMessage>()));
            Assert.NotNull(result);
            mockIBLSecurityUser.VerifyAll();
        }


        private List<SecurityUserEntity> ReturnMockResult()
        {
            List<SecurityUserEntity> lst = new List<SecurityUserEntity>();
            lst.Add(new SecurityUserEntity { UserName = "user" });
            return lst;
        }
        private Mock<ISession> CreateStringSession(SecurityUserController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }
}