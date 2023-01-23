using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using WebUILayer.Controllers.Admin;
using Xunit;

namespace WebUILayer.UnitTest.Admin
{
    public class FinancialGLSourceTest
    {
        Mock<IBLFinancialGLSource> mockFinancialGLSource;

        [Fact]
        [Trait("Category", "FinancialGLSourceController")]
        public void test_GridSearch_method()
        {
            StubFinancialGLSourceController controller = GetControllerContext();
            mockFinancialGLSource.Setup(x => x.GetFinancialGLSourceItem(It.IsAny<FinancialGLSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(financialGLSource);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GridSearch(It.IsAny<FinancialGLSourceEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "FinancialGLSourceController")]
        public void test_GetRecordDetail_method()
        {
            StubFinancialGLSourceController controller = GetControllerContext();
            mockFinancialGLSource.Setup(x => x.GetFinancialGLSourceDetail(It.IsAny<FinancialGLSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedFinancialGLSource);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<FinancialGLSourceEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "FinancialGLSourceController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubFinancialGLSourceController controller = GetControllerContext();
            mockFinancialGLSource.Setup(x => x.UpdateFinancialGLSource(It.IsAny<FinancialGLSourceEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedFinancialGLSource);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<FinancialGLSourceEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "FinancialGLSourceController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubFinancialGLSourceController controller = GetControllerContext();
            mockFinancialGLSource.Setup(x => x.AddFinancialGLSource(It.IsAny<FinancialGLSourceEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<FinancialGLSourceEntity>(), new ExceptionMessage());
            mockFinancialGLSource.VerifyAll();
        }

        private Mock<ISession> CreateStringSession(FinancialGLSourceController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private FinancialGLSourceEntity updatedFinancialGLSource()
        {
            return new FinancialGLSourceEntity();
        }

        private List<FinancialGLSourceEntity> financialGLSource()
        {
            return new List<FinancialGLSourceEntity> { new FinancialGLSourceEntity() };
        }

        private StubFinancialGLSourceController GetControllerContext()
        {
            mockFinancialGLSource = new Mock<IBLFinancialGLSource>();
            return new StubFinancialGLSourceController(mockFinancialGLSource.Object);
        }
    }

    public class StubFinancialGLSourceController : FinancialGLSourceController
    {
        public StubFinancialGLSourceController(IBLFinancialGLSource BLFinancialGLSource) : base(BLFinancialGLSource)
        {
        }
        public new List<FinancialGLSourceEntity> GridSearch(FinancialGLSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new FinancialGLSourceEntity GetRecordDetail(FinancialGLSourceEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new FinancialGLSourceEntity InternalUpdateExistingDetails(FinancialGLSourceEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(FinancialGLSourceEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
    }
}
