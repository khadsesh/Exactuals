using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.DataStaging;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Datastaging
{
    public class SourceTablesLicenseeContractTest : TestBase<SourceTablesLicenseeContractController, IBLSourceTablesLicenseeContract, StubSourceTablesLicenseeContractController, SourceTablesLicenseeContractEntity>
    {
        [Fact]
        [Trait("Category", "SourceTablesLicenseeContractController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<SourceTablesLicenseeContractEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<SourceTablesLicenseeContractEntity>(), new ExceptionMessage()));
        }
    }

    public class StubSourceTablesLicenseeContractController : SourceTablesLicenseeContractController
    {
        public StubSourceTablesLicenseeContractController(IBLSourceTablesLicenseeContract blSourceTablesLicenseeContract) : base(blSourceTablesLicenseeContract)
        {

        }
        public new List<SourceTablesLicenseeContractEntity> GridSearch(SourceTablesLicenseeContractEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
}
