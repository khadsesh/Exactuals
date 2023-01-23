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
    public class StakeHolderRoleTest
    {
        Mock<IBLStakeHolderRole> mockStakeHolderRole;       

        [Fact]
        [Trait("Category", "StakeHolderRoleController")]
        public void test_GridSearch_method()
        {
            StubStakeHolderRoleController controller = GetControllerContext();
            mockStakeHolderRole.Setup(x => x.GetStakeHolderRoles(It.IsAny<StakeHolderRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderRoleList);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;           
            var result = controller.GridSearch(It.IsAny<StakeHolderRoleEntity>(), new ExceptionMessage());
            Assert.Equal(result.Count, 1);

        }

        [Fact]
        [Trait("Category", "StakeHolderRoleController")]
        public void test_GetRecordDetail_method()
        {
            StubStakeHolderRoleController controller = GetControllerContext();
            mockStakeHolderRole.Setup(x => x.GetStakeHolderRoleDetail(It.IsAny<StakeHolderRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderRole);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetRecordDetail(It.IsAny<StakeHolderRoleEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderRoleController")]
        public void test_GetStakeHolderRoleAssigned_method()
        {
            StakeHolderRoleController controller = GetControllerContext();
            mockStakeHolderRole.Setup(x => x.GetStakeHolderRoleAssigned(It.IsAny<StakeHolderRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderRoleList);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.GetStakeHolderRoleAssigned(It.IsAny<StakeHolderRoleEntity>());
            Assert.Equal(result.EntityList.Count, 1);

        }

        [Fact]
        [Trait("Category", "StakeHolderRoleController")]
        public void test_AddRemoveStakeHolderRoleAssign_method()
        {
            StakeHolderRoleController controller = GetControllerContext();
            mockStakeHolderRole.Setup(x => x.AddRemoveStakeHolderRoleAssign(It.IsAny<List<StakeHolderRoleEntity>>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.AddRemoveStakeHolderRoleAssign(ReturnMockResult());
            Assert.NotNull(result);
            mockStakeHolderRole.VerifyAll();

        }

        [Fact]
        [Trait("Category", "StakeHolderRoleController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            StubStakeHolderRoleController controller = GetControllerContext();
            mockStakeHolderRole.Setup(x => x.UpdateStakeHolderRoleDetail(It.IsAny<StakeHolderRoleEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderRole);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<StakeHolderRoleEntity>(), new ExceptionMessage());
            Assert.NotNull(result);
        }

        private Mock<ISession> CreateStringSession(StakeHolderRoleController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubStakeHolderRoleController GetControllerContext()
        {
            mockStakeHolderRole = new Mock<IBLStakeHolderRole>();
            return new StubStakeHolderRoleController(mockStakeHolderRole.Object);
        }

        private StakeHolderRoleEntity stakeholderRole()
        {
            return new StakeHolderRoleEntity();
        }

        private List<StakeHolderRoleEntity> stakeholderRoleList()
        {
            return new List<StakeHolderRoleEntity> { new StakeHolderRoleEntity() };
        }

        private List<StakeHolderRoleEntity> ReturnMockResult()
        {
            return new List<StakeHolderRoleEntity>();
        }




    }

    public class StubStakeHolderRoleController : StakeHolderRoleController
    {
        public StubStakeHolderRoleController(IBLStakeHolderRole BLStakeholderPhone) : base(BLStakeholderPhone)
        {
        }
        public new List<StakeHolderRoleEntity> GridSearch(StakeHolderRoleEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new StakeHolderRoleEntity GetRecordDetail(StakeHolderRoleEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new StakeHolderRoleEntity InternalUpdateExistingDetails(StakeHolderRoleEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

   
    }
}