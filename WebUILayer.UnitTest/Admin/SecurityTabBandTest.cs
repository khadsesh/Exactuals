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
    public class SecurityTabBandTest
    {

        Mock<IBLSecurityTabBand> mockBlSecurityTabBand;

        [Fact]
        [Trait("Category", "SecurityTabBandController")]
        public void test_GetWindowsTab_method()
        {
            SecurityTabBandController controller = GetControllerContext();
            mockBlSecurityTabBand.Setup(x => x.GetWindowsTab(It.IsAny<SecurityTabBandEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstTabBandEntity);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetWindowsTab(It.IsAny<SecurityTabBandEntity>());
            Assert.Equal(result.EntityList.Count, 1);

        }

        private List<SecurityTabBandEntity> lstTabBandEntity()
        {
            return new List<SecurityTabBandEntity> { new SecurityTabBandEntity() };
        }

        [Fact]
        [Trait("Category", "SecurityTabBandController")]
        public void test_GetWindowsTabAssign_method()
        {
            SecurityTabBandController controller = GetControllerContext();
            mockBlSecurityTabBand.Setup(x => x.GetWindowsTabAssign(It.IsAny<SecurityTabBandEntity>(), It.IsAny<ExceptionMessage>())).Returns(lstTabBandEntity);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetWindowsTabAssign(It.IsAny<SecurityTabBandEntity>());
            Assert.Equal(result.EntityList.Count, 1);   
        }
        [Fact]
        [Trait("Category", "SecurityTabBandController")]
        public void test_AddRemoveWindowsTabAssign_method()
        {
            SecurityTabBandController controller = GetControllerContext();
            mockBlSecurityTabBand.Setup(x => x.AddRemoveWindowsTabAssign(It.IsAny<List<SecurityTabBandEntity>>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.AddRemoveWindowsTabAssign(It.IsAny<List<SecurityTabBandEntity>>());
            Assert.NotNull(result);

        }

       
        private Mock<ISession> CreateStringSession(SecurityTabBandController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private SecurityTabBandController GetControllerContext()
        {
            mockBlSecurityTabBand = new Mock<IBLSecurityTabBand>(); 
            return new SecurityTabBandController(mockBlSecurityTabBand.Object);
        }


    }

     


}
