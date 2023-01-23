using BusinessModelEntities.BaseEntities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using WebUILayer.Utilities;

namespace WebUILayer.UnitTest.Common
{
    public abstract class TestBase<T, I, S, TItem> where T : Controller where I : class where S : T where TItem : BaseEntity, new()
    {
        public Mock<I> mock = null;
        public Mock<IConfig> mockConfig = null;
        public TestBase()
        {
            mock = new Mock<I>();
        }


        private Mock<ISession> CreateStringSession(T controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }

        private S GetControllerContext(Mock<I> mock)
        {
            return Activator.CreateInstance(typeof(S), new object[] { mock.Object }) as S;
        }

        private S GetConfigControllerContext(Mock<I> mock)
        {
            return Activator.CreateInstance(typeof(S), new object[] { mock.Object, mockConfig.Object }) as S;
        }
        private S CreateControllerWithSession(S controller)
        {
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            return controller;
        }

        public virtual List<TItem> getListItems()
        {
            return new List<TItem> { new TItem() };
        }

        public virtual List<TOther> getListItems<TOther>() where TOther : new()
        {
            return new List<TOther> { new TOther() };
        }

        public virtual TItem getItem()
        {
            return new TItem();
        }

        public virtual TOther getItem<TOther>() where TOther : new()
        {
            return new TOther();
        }

        public virtual S GetController()
        {
            S controller = GetControllerContext(mock);
            return CreateControllerWithSession(controller);
        }

        public virtual S GetConfigController(Mock<IConfig> config)
        {
            mockConfig = config;
            S controller = GetConfigControllerContext(mock);
            return CreateControllerWithSession(controller);
        }

    }
}
