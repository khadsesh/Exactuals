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
    public class StakeholderPhoneTest
    {
        Mock<IBLStakeholderPhone> mockStakeHolderPhone;

        [Fact]
        [Trait("Category", "StakeHolderPhoneController")]
        public void test_GridSearch_method()
        {
            StubStakeHolderPhoneController controller = GetControllerContext();
            mockStakeHolderPhone.Setup(x => x.GetStakeHolderCommonDetail(It.IsAny<StakeholderPhoneEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderPhoneList);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GridSearch(It.IsAny<StakeholderPhoneEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);

        }

        [Fact]
        [Trait("Category", "StakeHolderPhoneController")]
        public void test_GetRecordDetail_method()
        {
            StubStakeHolderPhoneController controller = GetControllerContext();
            mockStakeHolderPhone.Setup(x => x.GetStakeholderPhoneDetails(It.IsAny<StakeholderPhoneEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderPhone);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<StakeholderPhoneEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderPhoneController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubStakeHolderPhoneController controller = GetControllerContext();
            mockStakeHolderPhone.Setup(x => x.UpdateStakeholderPhoneDetail(It.IsAny<StakeholderPhoneEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderPhone);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<StakeholderPhoneEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }



        [Fact]
        [Trait("Category", "StakeHolderPhoneController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubStakeHolderPhoneController controller = GetControllerContext();
            mockStakeHolderPhone.Setup(x => x.NewStakeholderPhoneDetail(It.IsAny<StakeholderPhoneEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<StakeholderPhoneEntity>(), new ExceptionMessage());
            mockStakeHolderPhone.VerifyAll();

        }

        [Fact]
        [Trait("Category", "StakeHolderPhoneController")]
        public void test_InternalDeleteDetailsById_method()
        {
            StubStakeHolderPhoneController controller = GetControllerContext();
            mockStakeHolderPhone.Setup(x => x.DeleteStakeHolderPhoneThroughEntity(It.IsAny<StakeholderPhoneEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalDeleteDetailsById(It.IsAny<StakeholderPhoneEntity>(), new ExceptionMessage());
            mockStakeHolderPhone.VerifyAll();

        }


        private StakeholderPhoneEntity stakeholderPhone()
        {
            return new StakeholderPhoneEntity();
        }

        private List<StakeholderPhoneEntity> stakeholderPhoneList()
        {
            return new List<StakeholderPhoneEntity> { new StakeholderPhoneEntity() };
        }

        private Mock<ISession> CreateStringSession(StakeHolderPhoneController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubStakeHolderPhoneController GetControllerContext()
        {
            mockStakeHolderPhone = new Mock<IBLStakeholderPhone>();
            return new StubStakeHolderPhoneController(mockStakeHolderPhone.Object);
        }


    }

    public class StubStakeHolderPhoneController : StakeHolderPhoneController
    {
        public StubStakeHolderPhoneController(IBLStakeholderPhone BLStakeholderPhone) : base(BLStakeholderPhone)
        {
        }
        public new List<StakeholderPhoneEntity> GridSearch(StakeholderPhoneEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new StakeholderPhoneEntity GetRecordDetail(StakeholderPhoneEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new StakeholderPhoneEntity InternalUpdateExistingDetails(StakeholderPhoneEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(StakeholderPhoneEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(StakeholderPhoneEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}
