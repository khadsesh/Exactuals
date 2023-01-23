using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Controllers.Admin;
using WebUILayer.Controllers.Common;
using Xunit;

namespace WebUILayer.UnitTest
{
    public class FinancialTblsTerritoryCodesTest
    {
        Mock<IBLFinancialTblsTerritoryCodes> mockFinancialTblsTerritoryCodes;
        [Fact]
        [Trait("Category", "FinancialTblsTerritoryCodesController")]
        public void test_GetRecordDetail_method()
        {
            StubFinancialTblsTerritoryCodesController controller = GetControllerContext();
            mockFinancialTblsTerritoryCodes.Setup(x => x.GetFinancialTblsTerritoryDetail(It.IsAny<FinancialTblsTerritoryCodesEntity>(), It.IsAny<ExceptionMessage>())).Returns(TerritoryCodes);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<FinancialTblsTerritoryCodesEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "FinancialTblsTerritoryCodesController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubFinancialTblsTerritoryCodesController controller = GetControllerContext();
            mockFinancialTblsTerritoryCodes.Setup(x => x.UpdateFinancialTblsTerritoryDetail(It.IsAny<FinancialTblsTerritoryCodesEntity>(), It.IsAny<ExceptionMessage>())).Returns(TerritoryCodes);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<FinancialTblsTerritoryCodesEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "FinancialTblsTerritoryCodesController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubFinancialTblsTerritoryCodesController controller = GetControllerContext();
            mockFinancialTblsTerritoryCodes.Setup(x => x.SaveFinancialTblsTerritoryDetail(It.IsAny<FinancialTblsTerritoryCodesEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<FinancialTblsTerritoryCodesEntity>(), new ExceptionMessage());
            mockFinancialTblsTerritoryCodes.VerifyAll();

        }

        [Fact]
        [Trait("Category", "FinancialTblsTerritoryCodesController")]
        public void test_InternalDeleteDetailsById_method()
        {
            StubFinancialTblsTerritoryCodesController controller = GetControllerContext();
            mockFinancialTblsTerritoryCodes.Setup(x => x.DeleteTerritoryCodes(It.IsAny<FinancialTblsTerritoryCodesEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalDeleteDetailsById(It.IsAny<FinancialTblsTerritoryCodesEntity>(), new ExceptionMessage());
            mockFinancialTblsTerritoryCodes.VerifyAll();

        }

        [Fact]
        [Trait("Category", "FinancialTblsTerritoryCodesController")]
        public void test_CopyMoveTerritoryCodes_method()
        {
            FinancialTblsTerritoryCodesController controller = GetControllerContext();
            mockFinancialTblsTerritoryCodes.Setup(x => x.CopyMoveTerritoryCodes(It.IsAny<FinancialTblsTerritoryCodesEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.CopyMoveTerritoryCodes(It.IsAny<FinancialTblsTerritoryCodesEntity>());
            Assert.NotNull(result);

        }

        private FinancialTblsTerritoryCodesEntity TerritoryCodes()
        {
            return new FinancialTblsTerritoryCodesEntity();
        }

        private Mock<ISession> CreateStringSession(FinancialTblsTerritoryCodesController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubFinancialTblsTerritoryCodesController GetControllerContext()
        {
            mockFinancialTblsTerritoryCodes = new Mock<IBLFinancialTblsTerritoryCodes>();
            return new StubFinancialTblsTerritoryCodesController(mockFinancialTblsTerritoryCodes.Object);
        }
    }

        public class StubFinancialTblsTerritoryCodesController : FinancialTblsTerritoryCodesController
        {
            public StubFinancialTblsTerritoryCodesController(IBLFinancialTblsTerritoryCodes blFinancialTblsTerritoryCodes) : base(blFinancialTblsTerritoryCodes)
            {
            }

            public new FinancialTblsTerritoryCodesEntity InternalUpdateExistingDetails(FinancialTblsTerritoryCodesEntity updatedEntity, ExceptionMessage message)
            {
                return base.InternalUpdateExistingDetails(updatedEntity, message);
            }

            public new void InternalUpdateNewDetails(FinancialTblsTerritoryCodesEntity newEntity, ExceptionMessage message)
            {
                base.InternalUpdateNewDetails(newEntity, message);
            }

            public new void InternalDeleteDetailsById(FinancialTblsTerritoryCodesEntity deleteEntity, ExceptionMessage message)
            {
                base.InternalDeleteDetailsById(deleteEntity, message);
            }

            public new FinancialTblsTerritoryCodesEntity GetRecordDetail(FinancialTblsTerritoryCodesEntity existingEntity, ExceptionMessage message)
            {
                return base.GetRecordDetail(existingEntity, message);
            }


        }
    
}
