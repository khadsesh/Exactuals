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
    public class FinancialTblsCurrencyRateTest
    {
        Mock<IBLFinancialTblsCurrencyRate> mockFinancialTblsCurrencyRate;
        //GetFinancialTablesCurrencyRates
        //GetFinancialTablesCurrencyDetail
        //GetNextDateInterval


        [Fact]
        [Trait("Category", "FinancialTblsCurrencyRateController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubFinancialTblsCurrencyRateController controller = GetControllerContext();
            mockFinancialTblsCurrencyRate.Setup(x => x.UpdateFinancialTablesCurrencyRate(It.IsAny<FinancialTblsCurrencyRateEntity>(), It.IsAny<ExceptionMessage>())).Returns(currencyRate);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<FinancialTblsCurrencyRateEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        

        [Fact]
        [Trait("Category", "FinancialTblsCurrencyRateController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubFinancialTblsCurrencyRateController controller = GetControllerContext();
            mockFinancialTblsCurrencyRate.Setup(x => x.AddFinancialTablesCurrencyRate(It.IsAny<FinancialTblsCurrencyRateEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<FinancialTblsCurrencyRateEntity>(), new ExceptionMessage());
            mockFinancialTblsCurrencyRate.VerifyAll();

        }

        [Fact]
        [Trait("Category", "FinancialTblsCurrencyRateController")]
        public void test_GetFinancialTablesCurrencyRates_method()
        {
            FinancialTblsCurrencyRateController controller = GetControllerContext();
            mockFinancialTblsCurrencyRate.Setup(x => x.GetFinancialTablesCurrencyRates(It.IsAny<FinancialTblsCurrencyRateEntity>(), It.IsAny<ExceptionMessage>())).Returns(currencyRates);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetFinancialTablesCurrencyRates(It.IsAny<FinancialTblsCurrencyRateEntity>());
            Assert.Equal(result.EntityList.Count, 1);

        }

        

        [Fact]
        [Trait("Category", "FinancialTblsCurrencyRateController")]
        public void test_GetFinancialTablesCurrencyDetail_method()
        {
            FinancialTblsCurrencyRateController controller = GetControllerContext();
            mockFinancialTblsCurrencyRate.Setup(x => x.GetFinancialTablesCurrencyDetail(It.IsAny<FinancialTblsCurrencyRateEntity>(), It.IsAny<ExceptionMessage>())).Returns(currencyRate);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetFinancialTablesCurrencyDetail(It.IsAny<FinancialTblsCurrencyRateEntity>());
            Assert.NotNull(result);
        }

        [Fact]
        [Trait("Category", "FinancialTblsCurrencyRateController")]
        public void test_GetNextDateInterval_method()
        {
            FinancialTblsCurrencyRateController controller = GetControllerContext();
            mockFinancialTblsCurrencyRate.Setup(x => x.GetNextDateInterval(It.IsAny<FinancialTblsCurrencyRateEntity>(), It.IsAny<ExceptionMessage>())).Returns(nextDateInterval);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetNextDateInterval(It.IsAny<FinancialTblsCurrencyRateEntity>());
            Assert.NotNull(result);
        }

        private FinancialTblsNextTableEntity nextDateInterval()
        {
            return new FinancialTblsNextTableEntity();
        }

        private FinancialTblsCurrencyRateEntity currencyRate()
        {
            return new FinancialTblsCurrencyRateEntity();
        }

        private List<FinancialTblsCurrencyRateEntity> currencyRates()
        {
            return new List<FinancialTblsCurrencyRateEntity> { new FinancialTblsCurrencyRateEntity() };
        }

        private Mock<ISession> CreateStringSession(FinancialTblsCurrencyRateController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubFinancialTblsCurrencyRateController GetControllerContext()
        {
            mockFinancialTblsCurrencyRate = new Mock<IBLFinancialTblsCurrencyRate>();
            return new StubFinancialTblsCurrencyRateController(mockFinancialTblsCurrencyRate.Object);
        }

    }

  

   

    public class StubFinancialTblsCurrencyRateController : FinancialTblsCurrencyRateController
    {
        public StubFinancialTblsCurrencyRateController(IBLFinancialTblsCurrencyRate blFinancialTblsTerritoryCodes) : base(blFinancialTblsTerritoryCodes)
        {
        }

        public new FinancialTblsCurrencyRateEntity InternalUpdateExistingDetails(FinancialTblsCurrencyRateEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(FinancialTblsCurrencyRateEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        

    }
}
