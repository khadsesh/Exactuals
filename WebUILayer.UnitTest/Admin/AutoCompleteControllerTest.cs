using BusinessLayer.Common;
using BusinessModelEntities.Common;
using ExceptionHandler;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Controllers.Common;
using Xunit;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace WebUILayer.UnitTest
{
    public class AutoCompleteControllerTest
    {
        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetApplicationList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetApplicationList().Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetApplicationList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetApplicationList().Count(), 0);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetRoleList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchRoleAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetRoleList(It.IsAny<AutoCompleteItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetRoleList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchRoleAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetRoleList(It.IsAny<AutoCompleteItem>()).Count(), 0);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetSystemCodeList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchSystemCodeAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodeList(It.IsAny<AutoCompleteItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetSystemCodeList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchSystemCodeAutocomplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodeList(It.IsAny<AutoCompleteItem>()).Count(), 0);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetReportList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchReportAutocomplete(It.IsAny<ExceptionMessage>())).Returns(StringValueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetReportList().Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetReportList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchReportAutocomplete(It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetReportList().Count(), 0);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetSystemCodeNetList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchSystemCodeNetAutoComplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);
            var controller = new AutocompleteController(service);

            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodeNetList(It.IsAny<AutoCompleteItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetSystemCodeNetList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchSystemCodeNetAutoComplete(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodeNetList(It.IsAny<AutoCompleteItem>()).Count(), 0);
        }


        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetSystemCodesList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.GetSystemCodesList(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(valueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodesList(It.IsAny<AutoCompleteItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetSystemCodesList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.GetSystemCodesList(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetSystemCodesList(It.IsAny<AutoCompleteItem>()).Count(), 0);
        }


        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetMktR2MList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchMktR2MList(It.IsAny<ExceptionMessage>())).Returns(StringValueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetMktR2MList().Count(), 1);

        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetMktR2MList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchMktR2MList(It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetMktR2MList().Count(), 0);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetMktCodeList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchMktCodeList(It.IsAny<AutoCompleteStrItem>(), It.IsAny<ExceptionMessage>())).Returns(StringValueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetMktCodeList(It.IsAny<AutoCompleteStrItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetMktCodeList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.SearchMktCodeList(It.IsAny<AutoCompleteStrItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetMktCodeList(It.IsAny<AutoCompleteStrItem>()).Count(), 0);
        }


        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void test_GetReassignContractList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.GetReassignContractList(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Returns(StringValueFunction);
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetReassignContractList(It.IsAny<AutoCompleteItem>()).Count(), 1);
        }

        [Fact]
        [Trait("Category", "AutoCompleteController")]
        public void testexception_GetReassignContractList_method()
        {
            var mock = new Mock<IBLAutocomplete>();
            var service = mock.Object;
            mock.Setup(x => x.GetReassignContractList(It.IsAny<AutoCompleteItem>(), It.IsAny<ExceptionMessage>())).Throws(new Exception("New Exception Message"));
            var controller = new AutocompleteController(service);
            Mock<ISession> mockSession = CreateStringSession(controller);
            controller.ControllerContext.HttpContext.Session = mockSession.Object;
            Assert.Equal(controller.GetReassignContractList(It.IsAny<AutoCompleteItem>()).Count(),0);
        }

        private List<AutoCompleteStrItem> StringValueFunction()
        {
            return new List<AutoCompleteStrItem> { new AutoCompleteStrItem() };
        }

        private List<AutoCompleteItem> valueFunction()
        {
            return new List<AutoCompleteItem> { new AutoCompleteItem() };
        }
        private Mock<ISession> CreateStringSession(AutocompleteController controller)
        {
            controller.ControllerContext = new ControllerContext();
            controller.ControllerContext.HttpContext = new DefaultHttpContext();
            var mockSession = new Mock<ISession>();
            byte[] testUser = System.Text.Encoding.UTF8.GetBytes("Test User");
            mockSession.Setup(x => x.TryGetValue(It.IsAny<string>(), out testUser)).Returns(true).Verifiable();
            return mockSession;
        }
    }
}
