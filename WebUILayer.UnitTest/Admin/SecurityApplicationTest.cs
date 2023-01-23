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

namespace WebUILayer.UnitTest
{
    public class SecurityApplicationControllerTest
    {
        [Fact]
        [Trait("Category", "SecurityApplicationController")]
        public void test_gridsearch_called()
        {          
            var mockObject = new Mock<IBLSecurityApplication>();
            var service = new StubSecondaryApplicationMock(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var obj = service.GridSearch();
            mockObject.VerifyAll();
        }

        [Fact]
        [Trait("Category", "SecurityApplicationController")]
        public void test_security_application_controller_index_method()
        {
            var mockIBLSecurityApplication = new Mock<IBLSecurityApplication>();
            var IBLSecurityUserService = mockIBLSecurityApplication.Object;
            var controller = new SecurityApplicationController(mockIBLSecurityApplication.Object);
            var result = controller.Index() as ViewResult;
            mockIBLSecurityApplication.VerifyAll();
            Assert.Null(result.ViewName);
        }

        [Fact]
        [Trait("Category", "SecurityApplicationController")]
        public void test_internal_update_new_details_method()
        {
            var mockObject = new Mock<IBLSecurityApplication>();
            var service = new StubSecondaryApplicationMock(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(It.IsAny<SecurityApplicationEntity>(),new ExceptionMessage());
            mockObject.VerifyAll();
        }

        [Theory]
        [Trait("Category", "SecurityApplicationController")]
        [MemberData(nameof(TestDataGenerator.GetTestData), MemberType = typeof(TestDataGenerator))]
        public void test_internal_update_new_details_method_theory(TestDataGenerator test)
        {
            var mockObject = new Mock<IBLSecurityApplication>();
            var service = new StubSecondaryApplicationMock(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateNewDetails(test.security, new ExceptionMessage());
            mockObject.VerifyAll();
        }


        [Theory]
        [Trait("Category", "SecurityApplicationController")]
        [MemberData(nameof(TestDataGenerator.GetTestData), MemberType = typeof(TestDataGenerator))]
        public void test_internal_update_existing_details_method_theory(TestDataGenerator test)
        {
            var mockObject = new Mock<IBLSecurityApplication>();
            var service = new StubSecondaryApplicationMock(mockObject.Object);
           
            mockObject.Setup(x => x.UpdateSecurityApplication(It.IsAny<SecurityApplicationEntity>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);

          //  mockObject.Setup(x => x.UpdateSecurityApplication(test.security, test.message)).Returns(valueFunction);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            service.InternalUpdateExistingDetails(test.security,new ExceptionMessage());
            mockObject.VerifyAll();
        }             

        private SecurityApplicationEntity valueFunction()
        {
            return new SecurityApplicationEntity();
        }
        private Mock<ISession> CreateStringSession(SecurityApplicationController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }
    
    public class StubSecondaryApplicationMock : SecurityApplicationController
    {
        // public bool InnerGridSearchCalled { get; private set; }

        public StubSecondaryApplicationMock(IBLSecurityApplication _blSecurityApplication)
            : base(_blSecurityApplication)
        {

        }

        public List<SecurityApplicationEntity> GridSearch()
        {
            return base.GridSearch(new SecurityApplicationEntity(), new ExceptionMessage());
        }

        public new void InternalUpdateNewDetails(SecurityApplicationEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public void InternalDeleteDetailsById(int id, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(id, message);
        }

        public new SecurityApplicationEntity InternalUpdateExistingDetails(SecurityApplicationEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }






}
