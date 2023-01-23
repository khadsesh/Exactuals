using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessLayer.Admin.Interfaces;
using WebUILayer.Controllers.Admin;
using Xunit;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Moq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;

namespace WebUILayer.UnitTest
{
    public class ProductDetailTest
    {
        [Theory]
        [Trait("Category", "ProductDetailController")]
        [MemberData(nameof(TestDataGeneratorForProductController.GetTestDataForGridSearch), MemberType = typeof(TestDataGeneratorForProductController))]
        public void test_GridSearch_method(TestDataGeneratorForProductController test)
        {
            var mockObject = new Mock<IBLProductDetail>();

            var service = new StubProductDetailController(mockObject.Object);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            if (test.product.ResultViewType == 1)
            {
                mockObject.Setup(x => x.SearchProductDetail(test.product, It.IsAny<ExceptionMessage>())).Returns(valueFunction);
                var result = service.GridSearch(test.product, test.message);
                Assert.Equal(1, result.Count);
            }
            if (test.product.ResultViewType == 2)
            {
                mockObject.Setup(x => x.SearchProductDetail(test.product, It.IsAny<ExceptionMessage>())).Returns(valueFunctionWithTwoItems);
                var result = service.GridSearch(test.product, new ExceptionMessage());
               
            }

            mockObject.VerifyAll();
            
        }

       
       

        [Theory]
        [Trait("Category", "ProductDetailController")]
        [MemberData(nameof(TestDataGeneratorForProductController.GetTestDataForRecordDetail), MemberType = typeof(TestDataGeneratorForProductController))]
        public void test_GetRecordDetail_method(TestDataGeneratorForProductController test)
        {
            var mockObject = new Mock<IBLProductDetail>();
            
            var service = new StubProductDetailController(mockObject.Object);
           
            mockObject.Setup(x => x.GetProductDetail(It.IsAny<ProductDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(valueProducts);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.GetRecordDetail(test.product, new ExceptionMessage());

            Assert.Equal(result.ProductId, 1);
        }

        [Fact]
        [Trait("Category", "ProductDetailController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            var mockObject = new Mock<IBLProductDetail>();
            var service = new StubProductDetailController(mockObject.Object);
            mockObject.Setup(x => x.UpdateProductDetail(It.IsAny<ProductDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(updatedProducts);
            Mock<ISession> mockSession = CreateStringSession(service);
            service.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = service.InternalUpdateExistingDetails(It.IsAny<ProductDetailEntity>(), new ExceptionMessage());
            Assert.Equal(result.ProductId, 1);
        }


        #region private methods for returning mock data
        private List<ProductDetailEntity> valueProducts()
        {
            return new List<ProductDetailEntity> { new ProductDetailEntity { ProductId = 1 }, new ProductDetailEntity { ProductId = 2 } };
        }

        private List<ProductGridModel> valueFunctionWithTwoItems()
        {
            return new List<ProductGridModel> { new ProductGridModel { Sort = 1 }, new ProductGridModel { Sort = 2 } };
        }

        private List<ProductGridModel> valueFunction()
        {
            return new List<ProductGridModel> { new ProductGridModel() };
        }

        private ProductDetailEntity updatedProducts()
        {
            return new ProductDetailEntity { ProductId = 1 };
        }
        private Mock<ISession> CreateStringSession(ProductDetailController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
        #endregion
    }


    public class StubProductDetailController : ProductDetailController
    {
        public StubProductDetailController(IBLProductDetail blProductDetail) : base(blProductDetail)
        {
            
        }

        public new List<ProductGridModel> GridSearch(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new ProductDetailEntity GetRecordDetail(ProductDetailEntity SearchContext, ExceptionMessage message)
        {            
            return base.GetRecordDetail(SearchContext, message);
        }

        public new ProductDetailEntity InternalUpdateExistingDetails(ProductDetailEntity updatedEntity, ExceptionMessage message)
        {
          return  base.InternalUpdateExistingDetails(updatedEntity, message);
        }


    }


}
