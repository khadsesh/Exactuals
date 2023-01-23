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
using WebUILayer.Controllers.Common;




namespace WebUILayer.UnitTest.Admin
{
    public class ProductXrefTest
    {
        Mock<IBLProductXref> mockProductXref;


        [Fact]
        [Trait("Category", "ProductXrefController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLProductXref>();
            var service = new StubProductXrefController(mockObject.Object);
            mockObject.Setup(x => x.SearchProductXref(It.IsAny<ProductXrefEntity>(), It.IsAny<ExceptionMessage>())).Returns(productList);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<ProductXrefEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);
            //result is null


        }

        [Fact]
        [Trait("Category", "ProductXrefController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLProductXref>();
            var service = new StubProductXrefController(mockObject.Object);
            mockObject.Setup(x => x.UpdateProductXref(It.IsAny<ProductXrefEntity>(), It.IsAny<ExceptionMessage>())).Returns(product);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<ProductXrefEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
            //result is null

        }

        private ProductXrefEntity product()
        {
            return new ProductXrefEntity();
        }

        private List<ProductXrefEntity> productList()
        {
            return new List<ProductXrefEntity> { new ProductXrefEntity() };
        }
        private Mock<ISession> CreateStringSession(ProductXrefController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        private StubProductXrefController GetControllerContext()
        {
            mockProductXref = new Mock<IBLProductXref>();
            return new StubProductXrefController(mockProductXref.Object);
        }

    }

    public class StubProductXrefController : ProductXrefController
    {
        public StubProductXrefController(IBLProductXref BLStakeholderPhone) : base(BLStakeholderPhone)
        {
        }
        public new List<ProductXrefEntity> GridSearch(ProductXrefEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProductXrefEntity GetRecordDetail(ProductXrefEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new ProductXrefEntity InternalUpdateExistingDetails(ProductXrefEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(ProductXrefEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(object Id, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(Id, message);
        }
    }
}

