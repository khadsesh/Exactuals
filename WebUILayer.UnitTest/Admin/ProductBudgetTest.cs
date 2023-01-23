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
    public class ProductBudgetTest
    {
        Mock<IBLProductBudget> mockProductBudget;

        [Fact]
        [Trait("Category", "ProductBudgetController")]
        public void test_GridSearch_method()
        {
           StubProductBudgetController controller = GetControllerContext();
            mockProductBudget.Setup(x => x.GetProductBudgetDetail(It.IsAny<ProductBudgetEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedBudget);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GridSearch(It.IsAny<ProductBudgetEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);
        }

        [Fact]
        [Trait("Category", "ProductBudgetController")]
        public void test_InternalUpdateExistingDetails_method()
        {            
            StubProductBudgetController controller = GetControllerContext();
            mockProductBudget.Setup(x => x.UpdateProductBudget(It.IsAny<ProductBudgetEntity>(), It.IsAny<ExceptionMessage>())).Returns(productBudget);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<ProductBudgetEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        private ProductBudgetEntity productBudget()
        {
            return new ProductBudgetEntity();
        }

        private List<ProductBudgetEntity> updatedBudget()
        {
            return new List<ProductBudgetEntity> { new ProductBudgetEntity() };
        }
        private StubProductBudgetController GetControllerContext()
        {
            mockProductBudget = new Mock<IBLProductBudget>();
            return new StubProductBudgetController(mockProductBudget.Object);
        }

        private Mock<ISession> CreateStringSession(ProductBudgetController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }


    public class StubProductBudgetController : ProductBudgetController
    {
        public StubProductBudgetController(IBLProductBudget blProductBudget) : base(blProductBudget)
        {

        }

        public new List<ProductBudgetEntity> GridSearch(ProductBudgetEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProductBudgetEntity InternalUpdateExistingDetails(ProductBudgetEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

    }
    
}
