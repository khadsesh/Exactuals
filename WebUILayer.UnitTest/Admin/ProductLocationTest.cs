using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Admin;
using Xunit;
using System;
using Microsoft.AspNetCore.Http;
using WebUILayer.Controllers.Common;
using Microsoft.AspNetCore.Mvc;

namespace WebUILayer.UnitTest
{
    public class ProductLocationTest
    {

        [Fact]
        [Trait("Category", "ProductLocationController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLProductLocation>();
            var service = new StubProductLocationController(mockObject.Object);
            mockObject.Setup(x => x.GetProductLocation(It.IsAny<ProductLocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(productLocation);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<ProductLocationEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "ProductLocationController")]
        public void test_GetRecordDetail_method()
        {
            var mockObject = new Mock<IBLProductLocation>();
            var service = new StubProductLocationController(mockObject.Object);
            mockObject.Setup(x => x.GetProductLocationDetail(It.IsAny<ProductLocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedLocation);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(It.IsAny<ProductLocationEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "ProductLocationController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLProductLocation>();
            var service = new StubProductLocationController(mockObject.Object);
            mockObject.Setup(x => x.UpdateProductLocation(It.IsAny<ProductLocationEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedLocation);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<ProductLocationEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        private ProductLocationEntity updatedLocation()
        {
            return new ProductLocationEntity();
        }

        private List<ProductLocationEntity> productLocation()
        {
            return new List<ProductLocationEntity> { new ProductLocationEntity() };
        }
        private Mock<ISession> CreateStringSession(ProductLocationController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }


    public class StubProductLocationController : ProductLocationController
    {
        public StubProductLocationController(IBLProductLocation blProductLocation) : base(blProductLocation)
        {
            
        }

        public new List<ProductLocationEntity> GridSearch(ProductLocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProductLocationEntity GetRecordDetail(ProductLocationEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new ProductLocationEntity InternalUpdateExistingDetails(ProductLocationEntity updatedEntity, ExceptionMessage message)
        {
          return  base.InternalUpdateExistingDetails(updatedEntity, message);
        }


    }

 

}
