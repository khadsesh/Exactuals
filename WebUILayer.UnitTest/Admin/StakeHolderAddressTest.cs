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

namespace WebUILayer.UnitTest.Admin
{
    public class StakeHolderAddressTest
    {
        Mock<IBLStakeHolderAddress> mockStakeHolderAddress;
        Mock<IBLStakeHolder> mockStakeHolder;

        [Fact]
        [Trait("Category", "StakeHolderAddressController")]
        public void test_GridSearch_method()
        {
            StubStakeHolderAddressController controller = GetControllerContext();
            mockStakeHolder.Setup(x => x.GetStakeHolderAddressDetail(It.IsAny<StakeHolderCommonDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderAddressList);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GridSearch(It.IsAny<StakeHolderCommonDetailEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);

        }

        [Fact]
        [Trait("Category", "StakeHolderAddressController")]
        public void test_GetRecordDetail_method()
        {
            StubStakeHolderAddressController controller = GetControllerContext();
            mockStakeHolderAddress.Setup(x => x.GetStakeHolderAddressDetail(It.IsAny<StakeHolderCommonDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderAddress);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<StakeHolderCommonDetailEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderAddressController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubStakeHolderAddressController controller = GetControllerContext();
            mockStakeHolderAddress.Setup(x => x.UpdateStakeholderAddressDetail(It.IsAny<StakeHolderCommonDetailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderAddress);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<StakeHolderCommonDetailEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }



        [Fact]
        [Trait("Category", "StakeHolderAddressController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubStakeHolderAddressController controller = GetControllerContext();
            mockStakeHolderAddress.Setup(x => x.NewStakeholderAddressDetail(It.IsAny<StakeHolderCommonDetailEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<StakeHolderCommonDetailEntity>(), new ExceptionMessage());
            mockStakeHolderAddress.VerifyAll();

        }

        [Fact]
        [Trait("Category", "StakeHolderAddressController")]
        public void test_InternalDeleteDetailsById_method()
        {
            StubStakeHolderAddressController controller = GetControllerContext();
            mockStakeHolderAddress.Setup(x => x.DeleteStakeHolderThroughEntity(It.IsAny<StakeHolderCommonDetailEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalDeleteDetailsById(It.IsAny<StakeHolderCommonDetailEntity>(), new ExceptionMessage());
            mockStakeHolderAddress.VerifyAll();

        }


        private StakeHolderCommonDetailEntity stakeholderAddress()
        {
            return new StakeHolderCommonDetailEntity();
        }

        private List<StakeHolderCommonDetailEntity> stakeholderAddressList()
        {
            return new List<StakeHolderCommonDetailEntity> { new StakeHolderCommonDetailEntity() };
        }

        private Mock<ISession> CreateStringSession(StakeHolderAddressController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubStakeHolderAddressController GetControllerContext()
        {
            mockStakeHolderAddress = new Mock<IBLStakeHolderAddress>();
            mockStakeHolder =  new Mock<IBLStakeHolder>();
            return new StubStakeHolderAddressController(mockStakeHolder.Object, mockStakeHolderAddress.Object);
        }
    }

    public class StubStakeHolderAddressController : StakeHolderAddressController
    {
        public StubStakeHolderAddressController(IBLStakeHolder BLStakeholder, IBLStakeHolderAddress BLStakeholderAddress) : base(BLStakeholder, BLStakeholderAddress)
        {
        }
        public new List<StakeHolderCommonDetailEntity> GridSearch(StakeHolderCommonDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new StakeHolderCommonDetailEntity GetRecordDetail(StakeHolderCommonDetailEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new StakeHolderCommonDetailEntity InternalUpdateExistingDetails(StakeHolderCommonDetailEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(StakeHolderCommonDetailEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(StakeHolderCommonDetailEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
