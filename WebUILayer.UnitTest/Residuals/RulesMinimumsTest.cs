using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Moq;
using System.Collections.Generic;
using WebUILayer.Controllers.Residuals;
using WebUILayer.UnitTest.Common;
using Xunit;

namespace WebUILayer.UnitTest.Residuals
{
    #region Contract Type List
    public class RulesMinimumsContractTypeListTest : TestBase<RulesMinimumsContractTypeListController, IBLRulesMinimumsContractTypeList, StubRulesMinimumsContractTypeListController, RulesMinimumsContractTypeListEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsContractTypeListController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsContractTypeListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsContractTypeListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsContractTypeListController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesMinimumsContractTypeListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesMinimumsContractTypeListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsContractTypeListController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsContractTypeListEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsContractTypeListEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsContractTypeListController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesMinimumsContractTypeListEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesMinimumsContractTypeListEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesMinimumsContractTypeListController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesMinimumsContractTypeListEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesMinimumsContractTypeListEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesMinimumsContractTypeListController : RulesMinimumsContractTypeListController
    {
        public StubRulesMinimumsContractTypeListController(IBLRulesMinimumsContractTypeList bLRulesMinimumsContractTypeList) : base(bLRulesMinimumsContractTypeList)
        {
        }
        public new List<RulesMinimumsContractTypeListEntity> GridSearch(RulesMinimumsContractTypeListEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumsContractTypeListEntity GetRecordDetail(RulesMinimumsContractTypeListEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumsContractTypeListEntity InternalUpdateExistingDetails(RulesMinimumsContractTypeListEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesMinimumsContractTypeListEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesMinimumsContractTypeListEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Initial Compensation
    public class RulesMinimumInitialCompensationTest : TestBase<RulesMinimumInitialCompensationController, IBLRulesMinimumInitialCompensation, StubRulesMinimumInitialCompensationController, RulesMinimumInitialCompensationEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumInitialCompensationController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumInitialCompensationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumInitialCompensationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumInitialCompensationController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesMinimumInitialCompensationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesMinimumInitialCompensationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumInitialCompensationController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumInitialCompensationEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumInitialCompensationEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumInitialCompensationController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesMinimumInitialCompensationEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesMinimumInitialCompensationEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesMinimumInitialCompensationController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesMinimumInitialCompensationEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesMinimumInitialCompensationEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesMinimumInitialCompensationController : RulesMinimumInitialCompensationController
    {
        public StubRulesMinimumInitialCompensationController(IBLRulesMinimumInitialCompensation bLRulesMinimumInitialCompensation) : base(bLRulesMinimumInitialCompensation)
        {
        }
        public new List<RulesMinimumInitialCompensationEntity> GridSearch(RulesMinimumInitialCompensationEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumInitialCompensationEntity GetRecordDetail(RulesMinimumInitialCompensationEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumInitialCompensationEntity InternalUpdateExistingDetails(RulesMinimumInitialCompensationEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesMinimumInitialCompensationEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesMinimumInitialCompensationEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Minimums By Made For Market
    public class RulesMinimumsByMadeForMarketTest : TestBase<RulesMinimumsByMadeForMarketController, IBLRulesMinimumsByMadeForMarket, StubRulesMinimumsByMadeForMarketController, RulesMinimumsByMadeForMarketEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsByMadeForMarketTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsByMadeForMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsByMadeForMarketGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsByMadeForMarketEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsByMadeForMarketTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsByMadeForMarketEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsByMadeForMarketEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesMinimumsByMadeForMarketController : RulesMinimumsByMadeForMarketController
    {
        public StubRulesMinimumsByMadeForMarketController(IBLRulesMinimumsByMadeForMarket blRulesMinimumsByMadeForMarket) : base(blRulesMinimumsByMadeForMarket)
        {
        }
        public new List<RulesMinimumsByMadeForMarketGridModel> GridSearch(RulesMinimumsByMadeForMarketEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumsByMadeForMarketEntity GetRecordDetail(RulesMinimumsByMadeForMarketEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumsByMadeForMarketEntity InternalUpdateExistingDetails(RulesMinimumsByMadeForMarketEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Minimums
    public class RulesMinimumsTest : TestBase<RulesMinimumsController, IBLRulesMinimums, StubRulesMinimumsController, RulesMinimumsEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsTest")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsTest")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesMinimumsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesMinimumsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsTest")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesMinimumsController : RulesMinimumsController
    {
        public StubRulesMinimumsController(IBLRulesMinimums blRulesMinimums) : base(blRulesMinimums)
        {
        }
        public new List<RulesMinimumsGridModel> GridSearch(RulesMinimumsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumsEntity GetRecordDetail(RulesMinimumsEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumsEntity InternalUpdateExistingDetails(RulesMinimumsEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Prime Time Base
    public class RulesMinimumsPrimeTimeBaseTest : TestBase<RulesMinimumsPrimeTimeBaseController, IBLRulesMinimumsPrimeTimeBase, StubRulesMinimumsPrimeTimeBaseController, RulesMinimumsPrimeTimeBaseEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsPrimeTimeBaseController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsPrimeTimeBaseGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsPrimeTimeBaseController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsPrimeTimeBaseController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsPrimeTimeBaseController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesMinimumsPrimeTimeBaseController")]
        public void test_InternalDeleteDetailsById_method()
        {
            mock.Setup(x => x.Delete(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalDeleteDetailsById(It.IsAny<RulesMinimumsPrimeTimeBaseEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }
    }

    public class StubRulesMinimumsPrimeTimeBaseController : RulesMinimumsPrimeTimeBaseController
    {
        public StubRulesMinimumsPrimeTimeBaseController(IBLRulesMinimumsPrimeTimeBase bLRulesMinimumsPrimeTimeBase) : base(bLRulesMinimumsPrimeTimeBase)
        {
        }
        public new List<RulesMinimumsPrimeTimeBaseGridModel> GridSearch(RulesMinimumsPrimeTimeBaseEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumsPrimeTimeBaseEntity GetRecordDetail(RulesMinimumsPrimeTimeBaseEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumsPrimeTimeBaseEntity InternalUpdateExistingDetails(RulesMinimumsPrimeTimeBaseEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesMinimumsPrimeTimeBaseEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new void InternalDeleteDetailsById(RulesMinimumsPrimeTimeBaseEntity deleteEntity, ExceptionMessage message)
        {
            base.InternalDeleteDetailsById(deleteEntity, message);
        }
    }
    #endregion

    #region Time and Salary Units
    public class RulesMinimumsTimeSalaryUnitsTest : TestBase<RulesMinimumsTimeSalaryUnitsController, IBLRulesMinimumsTimeSalaryUnits, StubRulesMinimumsTimeSalaryUnitsController, RulesMinimumsTimeSalaryUnitsEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsTimeSalaryUnitsController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsTimeSalaryUnitsGridModel>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsTimeSalaryUnitsController")]
        public void test_GetRecordDetail_method()
        {
            mock.Setup(x => x.GetRecordDetail(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().GetRecordDetail(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsTimeSalaryUnitsController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsTimeSalaryUnitsController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesMinimumsTimeSalaryUnitsEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }      
    }

    public class StubRulesMinimumsTimeSalaryUnitsController : RulesMinimumsTimeSalaryUnitsController
    {
        public StubRulesMinimumsTimeSalaryUnitsController(IBLRulesMinimumsTimeSalaryUnits bLRulesMinimumsTimeSalaryUnits) : base(bLRulesMinimumsTimeSalaryUnits)
        {
        }
        public new List<RulesMinimumsTimeSalaryUnitsGridModel> GridSearch(RulesMinimumsTimeSalaryUnitsEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new RulesMinimumsTimeSalaryUnitsEntity GetRecordDetail(RulesMinimumsTimeSalaryUnitsEntity SearchContext, ExceptionMessage message)
        {
            return base.GetRecordDetail(SearchContext, message);
        }
        public new RulesMinimumsTimeSalaryUnitsEntity InternalUpdateExistingDetails(RulesMinimumsTimeSalaryUnitsEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
        public new void InternalUpdateNewDetails(RulesMinimumsTimeSalaryUnitsEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }       
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit 
    public class RulesMinimumsAllocationJobCatTest : TestBase<RulesMinimumsAllocationJobCatController, IBLRulesMinimumsAllocationJobCat, StubRulesMinimumsAllocationJobCatController, RulesMinimumsAllocationJobCatEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsAllocationJobCatController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsAllocationJobCatEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), new ExceptionMessage()));
        }

        [Fact]
        [Trait("Category", "RulesMinimumsAllocationJobCatController")]
        public void test_InternalUpdateNewDetails_method()
        {
            mock.Setup(x => x.Add(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), It.IsAny<ExceptionMessage>()));
            GetController().InternalUpdateNewDetails(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), new ExceptionMessage());
            mock.VerifyAll();
        }

        [Fact]
        [Trait("Category", "RulesMinimumsAllocationJobCatController")]
        public void test_InternalUpdateExistingDetails_method()
        {
            mock.Setup(x => x.Update(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), It.IsAny<ExceptionMessage>())).Returns(getItem);
            Assert.NotNull(GetController().InternalUpdateExistingDetails(It.IsAny<RulesMinimumsAllocationJobCatEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesMinimumsAllocationJobCatController : RulesMinimumsAllocationJobCatController
    {
        public StubRulesMinimumsAllocationJobCatController(IBLRulesMinimumsAllocationJobCat blRulesMinimumsAllocationJobCat) : base(blRulesMinimumsAllocationJobCat)
        {
        }
        public new List<RulesMinimumsAllocationJobCatEntity> GridSearch(RulesMinimumsAllocationJobCatEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
        public new void InternalUpdateNewDetails(RulesMinimumsAllocationJobCatEntity newEntity, ExceptionMessage message)
        {
            base.InternalUpdateNewDetails(newEntity, message);
        }
        public new RulesMinimumsAllocationJobCatEntity InternalUpdateExistingDetails(RulesMinimumsAllocationJobCatEntity updatedEntity, ExceptionMessage message)
        {
            return base.InternalUpdateExistingDetails(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public class RulesMinimumsAllocationJobCatHistoryTest : TestBase<RulesMinimumsAllocationJobCatHistoryController, IBLRulesMinimumsAllocationJobCatHistory, StubRulesMinimumsAllocationJobCatHistoryController, RulesMinimumsAllocationJobCatHistoryEntity>
    {
        [Fact]
        [Trait("Category", "RulesMinimumsAllocationJobCatHistoryController")]
        public void test_GridSearch_method()
        {
            mock.Setup(x => x.GetRecordList(It.IsAny<RulesMinimumsAllocationJobCatHistoryEntity>(), It.IsAny<ExceptionMessage>())).Returns(getListItems<RulesMinimumsAllocationJobCatHistoryEntity>);
            Assert.Single(GetController().GridSearch(It.IsAny<RulesMinimumsAllocationJobCatHistoryEntity>(), new ExceptionMessage()));
        }
    }

    public class StubRulesMinimumsAllocationJobCatHistoryController : RulesMinimumsAllocationJobCatHistoryController
    {
        public StubRulesMinimumsAllocationJobCatHistoryController(IBLRulesMinimumsAllocationJobCatHistory blRulesMinimumsAllocationJobCatHistory) : base(blRulesMinimumsAllocationJobCatHistory)
        {
        }
        public new List<RulesMinimumsAllocationJobCatHistoryEntity> GridSearch(RulesMinimumsAllocationJobCatHistoryEntity SearchContext, ExceptionMessage message)
        {
            return base.GridSearch(SearchContext, message);
        }
    }
    #endregion

}