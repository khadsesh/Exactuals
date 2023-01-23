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
    public class ApprovalQueueSetupRouteActivitiesTest
    {
        Mock<IBLApprovalQueueSetupRouteActivities> mockApprovalQueueSetupRouteActivities;

        [Fact]
        [Trait("Category", "ApprovalQueueSetupRouteActivitiesController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLApprovalQueueSetupRouteActivities>();
            var service = new StubApprovalQueueSetupRouteActivitiesController(mockObject.Object);
            mockObject.Setup(x => x.GetApprovalQueueSetupRouteActivitiesList(It.IsAny<ApprovalQueueSetupRouteActivitiesDetail>(), It.IsAny<ExceptionMessage>())).Returns(ApprovalQueueSetupRouteActivities);
           
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<ApprovalQueueSetupRouteActivitiesDetail>(),new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "ApprovalQueueSetupRouteActivitiesController")]
        public void test_GetRecordDetail_method()
        {
            var mockObject = new Mock<IBLApprovalQueueSetupRouteActivities>();
            var service = new StubApprovalQueueSetupRouteActivitiesController(mockObject.Object);
            mockObject.Setup(x => x.GetApprovalQueueSetupRouteActivitiesHeader(It.IsAny<ApprovalQueueSetupRouteActivitiesDetail>(), It.IsAny<ExceptionMessage>())).Returns(updatedApprovalQueueSetupRouteActivities);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(It.IsAny<ApprovalQueueSetupRouteActivitiesDetail>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        private List<ApprovalQueueSetupRouteActivitiesDetail> ApprovalQueueSetupRouteActivities()
        {
            return new List<ApprovalQueueSetupRouteActivitiesDetail> { new ApprovalQueueSetupRouteActivitiesDetail() };
        }
        private ApprovalQueueSetupRouteActivitiesDetail updatedApprovalQueueSetupRouteActivities()
        {
            return new ApprovalQueueSetupRouteActivitiesDetail();
        }

        private Mock<ISession> CreateStringSession(ApprovalQueueSetupRouteActivitiesController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        private StubApprovalQueueSetupRouteActivitiesController GetControllerContext()
        {
            mockApprovalQueueSetupRouteActivities = new Mock<IBLApprovalQueueSetupRouteActivities>();
            return new StubApprovalQueueSetupRouteActivitiesController(mockApprovalQueueSetupRouteActivities.Object);
        }
    }

    public class StubApprovalQueueSetupRouteActivitiesController : ApprovalQueueSetupRouteActivitiesController
    {
        public StubApprovalQueueSetupRouteActivitiesController(IBLApprovalQueueSetupRouteActivities blApprovalQueueSetupRouteActivities) : base(blApprovalQueueSetupRouteActivities)
        {
            
        }

        public new List<ApprovalQueueSetupRouteActivitiesDetail> GridSearch(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new ApprovalQueueSetupRouteActivitiesDetail GetRecordDetail(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
    }

 

}
