using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Admin;
using Xunit;

namespace WebUILayer.UnitTest.Admin
{
    public class CodesGLItemTest
    {
        Mock<IBLCodesGLItem> mockCodesGLItem;

        [Fact]
        [Trait("Category", "CodesGLItemController")]
        public void test_GetRecordDetail_method()
        {
            StubCodesGLItemController controller = GetControllerContext();
            mockCodesGLItem.Setup(x => x.GetGLItemDetail(It.IsAny<CodesGLItemDetail>(), It.IsAny<ExceptionMessage>())).Returns(GLItemCodes);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<CodesGLItemDetail>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "CodesGLItemController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubCodesGLItemController controller = GetControllerContext();
            mockCodesGLItem.Setup(x => x.UpdateCodesGLItem(It.IsAny<CodesGLItemDetail>(), It.IsAny<ExceptionMessage>())).Returns(updatedGLItem);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<CodesGLItemDetail>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "CodesGLItemController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubCodesGLItemController controller = GetControllerContext();
            mockCodesGLItem.Setup(x => x.AddCodesGLItem(It.IsAny<CodesGLItemDetail>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<CodesGLItemDetail>(), new ExceptionMessage());
            mockCodesGLItem.VerifyAll();
        }

        private Mock<ISession> CreateStringSession(CodesGLItemController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private CodesGLItemDetail updatedGLItem()
        {
            return new CodesGLItemDetail();
        }

        private List<CodesGLItemDetail> GLItemCodes()
        {
            return new List<CodesGLItemDetail> { new CodesGLItemDetail() };
        }

        private StubCodesGLItemController GetControllerContext()
        {
            mockCodesGLItem = new Mock<IBLCodesGLItem>();
            return new StubCodesGLItemController(mockCodesGLItem.Object);
        }
    }

    public class StubCodesGLItemController : CodesGLItemController
    {
        public StubCodesGLItemController(IBLCodesGLItem BLCodesGLItem) : base(BLCodesGLItem)
        {
        }
        public new List<CodesGLItemDetail> GridSearch(CodesGLItemDetail SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new CodesGLItemDetail GetRecordDetail(CodesGLItemDetail SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new CodesGLItemDetail InternalUpdateExistingDetails(CodesGLItemDetail updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(CodesGLItemDetail newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
