using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Admin;
using Xunit;
using System;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace WebUILayer.UnitTest
{
    public class ApprovalQueueSetupRouteTest
    {
        Mock<IBLApprovalQueueSetupRoute> mockApprovalQueueSetupRoute;

        [Fact]
        [Trait("Category", "ApprovalQueueSetupRouteController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLApprovalQueueSetupRoute>();
            var service = new StubApprovalQueueSetupRouteController(mockObject.Object);
            mockObject.Setup(x => x.GetApprovalQueueSetupRouteList(It.IsAny<ApprovalQueueSetupRouteEntity>(), It.IsAny<ExceptionMessage>())).Returns(ApprovalQueueSetupRoute);           
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<ApprovalQueueSetupRouteEntity>(),new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "ApprovalQueueSetupRouteController")]
        public void test_GetRecordDetail_method()
        {
            var mockObject = new Mock<IBLApprovalQueueSetupRoute>();
            var service = new StubApprovalQueueSetupRouteController(mockObject.Object);
            mockObject.Setup(x => x.GetApprovalQueueSetupRouteDetail(It.IsAny<ApprovalQueueSetupRouteEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedApprovalQueueSetupRoute);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(It.IsAny<ApprovalQueueSetupRouteEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        private List<ApprovalQueueSetupRouteEntity> ApprovalQueueSetupRoute()
        {
            return new List<ApprovalQueueSetupRouteEntity> { new ApprovalQueueSetupRouteEntity() };
        }

        private ApprovalQueueSetupRouteEntity updatedApprovalQueueSetupRoute()
        {
            return new ApprovalQueueSetupRouteEntity();
        }

        private Mock<ISession> CreateStringSession(ApprovalQueueSetupRouteController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        private StubApprovalQueueSetupRouteController GetControllerContext()
        {
            mockApprovalQueueSetupRoute = new Mock<IBLApprovalQueueSetupRoute>();
            return new StubApprovalQueueSetupRouteController(mockApprovalQueueSetupRoute.Object);
        }
    }


    public class StubApprovalQueueSetupRouteController : ApprovalQueueSetupRouteController
    {
        public StubApprovalQueueSetupRouteController(IBLApprovalQueueSetupRoute blApprovalQueueSetupRoute) : base(blApprovalQueueSetupRoute)
        {
            
        }

        public new List<ApprovalQueueSetupRouteEntity> GridSearch(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ApprovalQueueSetupRouteEntity GetRecordDetail(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

    }

}
