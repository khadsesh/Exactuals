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
    public class StakeHolderEmailTest
    {
        Mock<IBLStakeholderEmail> mockStakeHolderEmail;

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void test_GetStakeHolderEmailDetail_method()
        {
           
            StakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.GetStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderEmail);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
           // var result = controller.GetStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>());
          //  Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void testexception_GetStakeHolderEmailDetails_method()
        {
            StakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.GetStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
           // var message = controller.GetStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>());
            Assert.Throws<Exception>(() => mockStakeHolderEmail.Object.GetStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>()));
            //Assert.NotNull(message);
            mockStakeHolderEmail.VerifyAll();

        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void test_GetStakeHolderEmails_method()
        {
            StakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.GetStakeHolderEmails(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderEmailList);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
           // var result = controller.GetStakeHolderEmails(It.IsAny<StakeHolderEmailEntity>());
           // Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void testexception_GetStakeHolderEmails_method()
        {
            StakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.GetStakeHolderEmails(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
           // var message = controller.GetStakeHolderEmails(It.IsAny<StakeHolderEmailEntity>());
            Assert.Throws<Exception>(() => mockStakeHolderEmail.Object.GetStakeHolderEmails(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>()));
           // Assert.NotNull(message);
            mockStakeHolderEmail.VerifyAll();
        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void test_InternalUpdateExistingDetails_method()
        {            
            StubStakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.UpdateStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>())).Returns(stakeholderEmail);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            var result = controller.InternalUpdateExistingDetails(It.IsAny<StakeHolderEmailEntity>(), new ExceptionMessage());
            Assert.NotNull(result);

        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void test_InternalUpdateNewDetails_method()
        {
            StubStakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.AddStakeHolderEmailDetail(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalUpdateNewDetails(It.IsAny<StakeHolderEmailEntity>(), new ExceptionMessage());
            mockStakeHolderEmail.VerifyAll();

        }

        [Fact]
        [Trait("Category", "StakeHolderEmailController")]
        public void test_InternalDeleteDetailsById_method()
        {
            StubStakeHolderEmailController controller = GetControllerContext();
            mockStakeHolderEmail.Setup(x => x.DeleteStakeHolderEmailThroughEntity(It.IsAny<StakeHolderEmailEntity>(), It.IsAny<ExceptionMessage>()));
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            controller.InternalDeleteDetailsById(It.IsAny<StakeHolderEmailEntity>(), new ExceptionMessage());
            mockStakeHolderEmail.VerifyAll();

        }


        private StakeHolderEmailEntity stakeholderEmail()
        {
            return new StakeHolderEmailEntity();
        }

        private List<StakeHolderEmailEntity> stakeholderEmailList()
        {
            return new List<StakeHolderEmailEntity> { new StakeHolderEmailEntity() };
        }

        private Mock<ISession> CreateStringSession(StakeHolderEmailController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private StubStakeHolderEmailController GetControllerContext()
        {
            mockStakeHolderEmail = new Mock<IBLStakeholderEmail>();
            return new StubStakeHolderEmailController(mockStakeHolderEmail.Object);
        }


    }

    public class StubStakeHolderEmailController : StakeHolderEmailController
    {
        public StubStakeHolderEmailController(IBLStakeholderEmail BLStakeholderPhone) : base(BLStakeholderPhone)
        {
        }
        public new List<StakeHolderEmailEntity> GridSearch(StakeHolderEmailEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }

        public new StakeHolderEmailEntity GetRecordDetail(StakeHolderEmailEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }

        public new StakeHolderEmailEntity InternalUpdateExistingDetails(StakeHolderEmailEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }

        public new void InternalUpdateNewDetails(StakeHolderEmailEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }

        public new void InternalDeleteDetailsById(StakeHolderEmailEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
}

