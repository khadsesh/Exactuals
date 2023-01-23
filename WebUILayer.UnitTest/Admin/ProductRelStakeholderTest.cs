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
    public class ProductRelStakeholderTest
    {
        Mock<IBLProductRelStakeholder> mockProductRelStakeholder;

        [Fact]
        [Trait("Category", "ProductRelStakeholderController")]
        public void test_GridSearch_method()
        {
            var mockObject = new Mock<IBLProductRelStakeholder>();
            var service = new StubProductRelStakeholderController(mockObject.Object);
            mockObject.Setup(x => x.GetProductRelStakeholder(It.IsAny<ProductRelStakeholderEntity>(), It.IsAny<ExceptionMessage>())).Returns(productRelStakeholder);
           
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GridSearch(It.IsAny<ProductRelStakeholderEntity>(),new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        private List<ProductRelStakeholderEntity> productRelStakeholder()
        {
            return new List<ProductRelStakeholderEntity> { new ProductRelStakeholderEntity() };
        }
        private Mock<ISession> CreateStringSession(ProductRelStakeholderController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        private StubProductRelStakeholderController GetControllerContext()
        {
            mockProductRelStakeholder = new Mock<IBLProductRelStakeholder>();
            return new StubProductRelStakeholderController(mockProductRelStakeholder.Object);
        }
    }


    public class StubProductRelStakeholderController : ProductRelStakeholderController
    {
        public StubProductRelStakeholderController(IBLProductRelStakeholder blProductRelStakeholder) : base(blProductRelStakeholder)
        {
            
        }

        public new List<ProductRelStakeholderEntity> GridSearch(ProductRelStakeholderEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }

 

}
