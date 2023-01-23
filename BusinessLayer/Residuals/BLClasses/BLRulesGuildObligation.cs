using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLRulesGuildObligationContractHier : IBLRulesGuildObligationContractHier
    {
        private readonly IRulesGuildObligationContractHierRepository _RulesGuildObligationContractHierRepo;
        public BLRulesGuildObligationContractHier(IRulesGuildObligationContractHierRepository RulesGuildObligationContractHierRepo)
        {
            _RulesGuildObligationContractHierRepo = RulesGuildObligationContractHierRepo;
        }

        public List<RulesGuildObligationContractHierTreeModel> GetRecordList(RulesGuildObligationContractHierTreeModel searchContext, ExceptionMessage message)
        {
            List<RulesGuildObligationContractHierTreeModel> objResultData = _RulesGuildObligationContractHierRepo.GetSPData(new { }, message).EntityList;
            objResultData.Where(o => o.NodeId == o.NodeParentId && o.NodeId1 == null).ToList().ForEach(d => d.NodeLevelNumber = 1);
            return objResultData;
        }
    }
    public class BLRulesGuildObligation : IBLRulesGuildObligation
    {
        #region declaration
        private readonly IRulesGuildObligationCalculationMatrixRepository _RulesGuildObligationCalculationMatrixRepo;
        private readonly IRulesGuildObligationDetailSelRepository _RulesGuildObligationDetailSelRepo;
        private readonly IRulesGuildObligationDetailRepository _RulesGuildObligationDetailRepo;
        private readonly IRulesGuildObligationCopyRepository _RulesGuildObligationCopyRepo;
        private readonly IRulesGuildObligationRES02Repository _RulesGuildObligationRES02Repo;
        private readonly IRulesGuildObligationRES02BaseDetailRepository _RulesGuildObligationRES02BaseDetailRepo;
        private readonly IRulesGuildObligationRES03Repository _RulesGuildObligationRES03Repo;
        private readonly IRulesGuildObligationRES03UpdateDetailRepository _RulesGuildObligationRES03UpdateDetailRepo;
        private readonly IRulesGuildObligationRES04ExclusiveRepository _RulesGuildObligationRES04ExclusiveRepo;
        private readonly IRulesGuildObligationRES04ExclusiveUpdateDetailRepository _RulesGuildObligationRES04ExclusiveUpdateDetailRepo;
        private readonly IRulesGuildObligationRES05ExclusiveRepository _RulesGuildObligationRES05ExclusiveRepo;
        private readonly IRulesGuildObligationRES06Repository _RulesGuildObligationRES06Repo;
        private readonly IRulesGuildObligationRES07Repository _RulesGuildObligationRES07Repo;
        private readonly IRulesGuildObligationRES08Repository _RulesGuildObligationRES08Repo;
        private readonly IRulesGuildObligationRES08TalentCeilingRepository _RulesGuildObligationRES08TalentCeilingRepo;
        private readonly IRulesGuildObligationRES08R2MDetailRepository _RulesGuildObligationRES08R2MDetailRepo;
        private readonly IRulesGuildObligationRES13Repository _RulesGuildObligationRES13Repo;
        private readonly IRulesGuildObligationRES15Repository _RulesGuildObligationRES15Repo;
        private readonly IRulesGuildObligationRES17Repository _RulesGuildObligationRES17Repo;
        private readonly IRulesGuildObligationRES18Repository _RulesGuildObligationRES18Repo;
        private readonly IRulesGuildObligationRES22Repository _RulesGuildObligationRES22Repo;
        private readonly IRulesGuildObligationRES24Repository _RulesGuildObligationRES24Repo;
        private readonly IRulesGuildObligationRES25Repository _RulesGuildObligationRES25Repo;
        private readonly IRulesGuildObligationRES26Repository _RulesGuildObligationRES26Repo;
        private readonly IRulesGuildObligationRES27Repository _RulesGuildObligationRES27Repo;
        private readonly IRulesGuildObligationRES28Repository _RulesGuildObligationRES28Repo;
        private readonly IRulesGuildObligationRES28ContractTypeRepository _RulesGuildObligationRES28ContractTypeRepo;
        private readonly IRulesGuildObligationRES29Repository _RulesGuildObligationRES29Repo;
        private readonly IRulesGuildObligationRES29DetailFreeWinRepository _RulesGuildObligationRES29DetailFreeWinRepo;
        private readonly IRulesGuildObligationRES30Repository _RulesGuildObligationRES30Repo;
        private readonly IRulesGuildObligationRES31Repository _RulesGuildObligationRES31Repo;
        private readonly IRulesGuildObligationRES31SubscriberFactorRepository _RulesGuildObligationRES31SubscriberFactorRepo;
        private readonly IRulesGuildObligationRES31TalentCeilingRepository _RulesGuildObligationRES31TalentCeilingRepo;
        private readonly IRulesGuildObligationDetailAUDRepository _RulesGuildObligationDetailAUDRepo;
        private readonly IRulesGuildObligationRES02AUDRepository _RulesGuildObligationRES02AUDRepo;
        private readonly IRulesGuildObligationRES02BaseAUDRepository _RulesGuildObligationRES02BaseAUDRepo;
        private readonly IRulesGuildObligationRES03AUDRepository _RulesGuildObligationRES03AUDRepo;
        private readonly IRulesGuildObligationRES04ExclusiveAUDRepository _RulesGuildObligationRES04ExclusiveAUDRepo;
        private readonly IRulesGuildObligationRES05ExclusiveAUDRepository _RulesGuildObligationRES05ExclusiveAUDRepo;
        private readonly IRulesGuildObligationRES06AUDRepository _RulesGuildObligationRES06AUDRepo;
        private readonly IRulesGuildObligationRES07AUDRepository _RulesGuildObligationRES07AUDRepo;
        private readonly IRulesGuildObligationRES08AUDRepository _RulesGuildObligationRES08AUDRepo;
        private readonly IRulesGuildObligationRES08TalCeilAUDRepository _RulesGuildObligationRES08TalCeilAUDRepo;
        private readonly IRulesGuildObligationRES05AUDRepository _RulesGuildObligationRES05AUDRepo;
        private readonly IRulesGuildObligationRES13AUDRepository _RulesGuildObligationRES13AUDRepo;
        private readonly IRulesGuildObligationRES15AUDRepository _RulesGuildObligationRES15AUDRepo;
        private readonly IRulesGuildObligationRES04AUDRepository _RulesGuildObligationRES04AUDRepo;
        private readonly IRulesGuildObligationRES17PlateauAUDRepository _RulesGuildObligationRES17PlateauAUDRepo;
        private readonly IRulesGuildObligationRES22AUDRepository _RulesGuildObligationRES22AUDRepo;
        private readonly IRulesGuildObligationRES24AUDRepository _RulesGuildObligationRES24AUDRepo;
        private readonly IRulesGuildObligationRES25AUDRepository _RulesGuildObligationRES25AUDRepo;
        private readonly IRulesGuildObligationRES26AUDRepository _RulesGuildObligationRES26AUDRepo;
        private readonly IRulesGuildObligationRES27AUDRepository _RulesGuildObligationRES27AUDRepo;
        private readonly IRulesGuildObligationRES28AUDRepository _RulesGuildObligationRES28AUDRepo;
        private readonly IRulesGuildObligationRES28ContractTypeDetailAUDRepository _RulesGuildObligationRES28ContractTypeDetailAUDRepo;
        private readonly IRulesGuildObligationRES29AUDRepository _RulesGuildObligationRES29AUDRepo;
        private readonly IRulesGuildObligationRES29FreeWinAUDRepository _RulesGuildObligationRES29FreeWinAUDRepo;
        private readonly IRulesGuildObligationRES30AUDRepository _RulesGuildObligationRES30AUDRepo;
        private readonly IRulesGuildObligationRES31ExhibitionYearAUDRepository _RulesGuildObligationRES31ExhibitionYearAUDRepo;
        private readonly IRulesGuildObligationRES31SubscriberFactorAUDRepository _RulesGuildObligationRES31SubscriberFactorAUDRepo;
        private readonly IRulesGuildObligationRES31TalentCeilingAUDRepository _RulesGuildObligationRES31TalentCeilingAUDRepo;
        private readonly IRulesGuildObligationRES02UpdateDetailRepository _RulesGuildObligationRES02UpdateDetailRepo;
        private readonly IRulesGuildObligationRES02BaseUpdateDetailRepository _RulesGuildObligationRES02BaseUpdateDetailRepo;
        private readonly IRulesGuildObligationRES05ExclusiveUpdateDetailRepository _RulesGuildObligationRES05ExclusiveUpdateDetailRepo;
        private readonly IRulesGuildObligationRES06UpdateDetailRepository _RulesGuildObligationRES06UpdateDetailRepo;
        private readonly IRulesGuildObligationRES07UpdateDetailRepository _RulesGuildObligationRES07UpdateDetailRepo;
        private readonly IRulesGuildObligationRES08UpdateDetailRepository _RulesGuildObligationRES08UpdateDetailRepo;
        private readonly IRulesGuildObligationRES08TalCeilUpdateDetailRepository _RulesGuildObligationRES08TalCeilUpdateDetailRepo;
        private readonly IRulesGuildObligationRES05UpdateDetailRepository _RulesGuildObligationRES05UpdateDetailRepo;
        private readonly IRulesGuildObligationRES13UpdateDetailRepository _RulesGuildObligationRES13UpdateDetailRepo;
        private readonly IRulesGuildObligationRES15UpdateDetailRepository _RulesGuildObligationRES15UpdateDetailRepo;
        private readonly IRulesGuildObligationRES04UpdateDetailRepository _RulesGuildObligationRES04UpdateDetailRepo;
        private readonly IRulesGuildObligationRES17PlateauUpdateDetailRepository _RulesGuildObligationRES17PlateauUpdateDetailRepo;
        private readonly IRulesGuildObligationRES22UpdateDetailRepository _RulesGuildObligationRES22UpdateDetailRepo;
        private readonly IRulesGuildObligationRES24UpdateDetailRepository _RulesGuildObligationRES24UpdateDetailRepo;
        private readonly IRulesGuildObligationRES25UpdateDetailRepository _RulesGuildObligationRES25UpdateDetailRepo;
        private readonly IRulesGuildObligationRES26UpdateDetailRepository _RulesGuildObligationRES26UpdateDetailRepo;
        private readonly IRulesGuildObligationRES27UpdateDetailRepository _RulesGuildObligationRES27UpdateDetailRepo;
        private readonly IRulesGuildObligationRES28UpdateDetailRepository _RulesGuildObligationRES28UpdateDetailRepo;
        private readonly IRulesGuildObligationRES28ContractTypeDetailUpdateDetailRepository _RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepo;
        private readonly IRulesGuildObligationRES29UpdateDetailRepository _RulesGuildObligationRES29UpdateDetailRepo;
        private readonly IRulesGuildObligationRES29FreeWinUpdateDetailRepository _RulesGuildObligationRES29FreeWinUpdateDetailRepo;
        private readonly IRulesGuildObligationRES05Repository _RulesGuildObligationRES05Repo;
        private readonly IRulesGuildObligationRES04Repository _RulesGuildObligationRES04Repo;
        private readonly int maxRowCount = 10;
        #endregion
        public BLRulesGuildObligation(IRulesGuildObligationCalculationMatrixRepository RulesGuildObligationCalculationMatrixRepo
            , IRulesGuildObligationDetailSelRepository RulesGuildObligationDetailSelRepo, IRulesGuildObligationDetailRepository RulesGuildObligationDetailRepo
            , IRulesGuildObligationCopyRepository RulesGuildObligationCopyRepo
            , IRulesGuildObligationRES02Repository RulesGuildObligationRES02Repo, IRulesGuildObligationRES02BaseDetailRepository RulesGuildObligationRES02BaseDetailRepo
            , IRulesGuildObligationRES03Repository RulesGuildObligationRES03Repo, IRulesGuildObligationRES04ExclusiveRepository RulesGuildObligationRES04ExclusiveRepo
            , IRulesGuildObligationRES03UpdateDetailRepository RulesGuildObligationRES03UpdateDetailRepo, IRulesGuildObligationRES04ExclusiveUpdateDetailRepository RulesGuildObligationRES04ExclusiveUpdateDetailRepo
            , IRulesGuildObligationRES05ExclusiveRepository RulesGuildObligationRES05ExclusiveRepo, IRulesGuildObligationRES06Repository RulesGuildObligationRES06Repo
            , IRulesGuildObligationRES07Repository RulesGuildObligationRES07Repo
            , IRulesGuildObligationRES08Repository RulesGuildObligationRES08Repo, IRulesGuildObligationRES08TalentCeilingRepository RulesGuildObligationRES08TalentCeilingRepo
            , IRulesGuildObligationRES08R2MDetailRepository RulesGuildObligationRES08R2MDetailRepo
            , IRulesGuildObligationRES13Repository RulesGuildObligationRES13Repo, IRulesGuildObligationRES15Repository RulesGuildObligationRES15Repo
            , IRulesGuildObligationRES17Repository RulesGuildObligationRES17Repo, IRulesGuildObligationRES18Repository RulesGuildObligationRES18Repo
            , IRulesGuildObligationRES22Repository RulesGuildObligationRES22Repo, IRulesGuildObligationRES24Repository RulesGuildObligationRES24Repo
            , IRulesGuildObligationRES25Repository RulesGuildObligationRES25Repo, IRulesGuildObligationRES26Repository RulesGuildObligationRES26Repo
            , IRulesGuildObligationRES27Repository RulesGuildObligationRES27Repo
            , IRulesGuildObligationRES28Repository RulesGuildObligationRES28Repo, IRulesGuildObligationRES28ContractTypeRepository RulesGuildObligationRES28ContractTypeRepo
            , IRulesGuildObligationRES29Repository RulesGuildObligationRES29Repo, IRulesGuildObligationRES29DetailFreeWinRepository RulesGuildObligationRES29DetailFreeWinRepo
            , IRulesGuildObligationRES30Repository RulesGuildObligationRES30Repo
            , IRulesGuildObligationRES31Repository RulesGuildObligationRES31Repo, IRulesGuildObligationRES31SubscriberFactorRepository RulesGuildObligationRES31SubscriberFactorRepo
            , IRulesGuildObligationRES31TalentCeilingRepository RulesGuildObligationRES31TalentCeilingRepo
            , IRulesGuildObligationDetailAUDRepository RulesGuildObligationDetailAUDRepo
            , IRulesGuildObligationRES02AUDRepository RulesGuildObligationRES02AUDRepo
            , IRulesGuildObligationRES02BaseAUDRepository RulesGuildObligationRES02BaseAUDRepo
            , IRulesGuildObligationRES03AUDRepository RulesGuildObligationRES03AUDRepo
            , IRulesGuildObligationRES04ExclusiveAUDRepository RulesGuildObligationRES04ExclusiveAUDRepo
            , IRulesGuildObligationRES05ExclusiveAUDRepository RulesGuildObligationRES05ExclusiveAUDRepo
            , IRulesGuildObligationRES06AUDRepository RulesGuildObligationRES06AUDRepo
            , IRulesGuildObligationRES07AUDRepository RulesGuildObligationRES07AUDRepo
            , IRulesGuildObligationRES08AUDRepository RulesGuildObligationRES08AUDRepo
            , IRulesGuildObligationRES08TalCeilAUDRepository RulesGuildObligationRES08TalCeilAUDRepo
            , IRulesGuildObligationRES05AUDRepository RulesGuildObligationRES05AUDRepo
            , IRulesGuildObligationRES13AUDRepository RulesGuildObligationRES13AUDRepo
            , IRulesGuildObligationRES15AUDRepository RulesGuildObligationRES15AUDRepo
            , IRulesGuildObligationRES04AUDRepository RulesGuildObligationRES04AUDRepo
            , IRulesGuildObligationRES17PlateauAUDRepository RulesGuildObligationRES17PlateauAUDRepo
            , IRulesGuildObligationRES22AUDRepository RulesGuildObligationRES22AUDRepo
            , IRulesGuildObligationRES24AUDRepository RulesGuildObligationRES24AUDRepo
            , IRulesGuildObligationRES25AUDRepository RulesGuildObligationRES25AUDRepo
            , IRulesGuildObligationRES26AUDRepository RulesGuildObligationRES26AUDRepo
            , IRulesGuildObligationRES27AUDRepository RulesGuildObligationRES27AUDRepo
            , IRulesGuildObligationRES28AUDRepository RulesGuildObligationRES28AUDRepo
            , IRulesGuildObligationRES28ContractTypeDetailAUDRepository RulesGuildObligationRES28ContractTypeDetailAUDRepo
            , IRulesGuildObligationRES29AUDRepository RulesGuildObligationRES29AUDRepo
            , IRulesGuildObligationRES29FreeWinAUDRepository RulesGuildObligationRES29FreeWinAUDRepo
            , IRulesGuildObligationRES30AUDRepository RulesGuildObligationRES30AUDRepo
            , IRulesGuildObligationRES31ExhibitionYearAUDRepository RulesGuildObligationRES31ExhibitionYearAUDRepo
            , IRulesGuildObligationRES31SubscriberFactorAUDRepository RulesGuildObligationRES31SubscriberFactorAUDRepo
            , IRulesGuildObligationRES31TalentCeilingAUDRepository RulesGuildObligationRES31TalentCeilingAUDRepo
            , IRulesGuildObligationRES02UpdateDetailRepository RulesGuildObligationRES02UpdateDetailRepo
            , IRulesGuildObligationRES02BaseUpdateDetailRepository RulesGuildObligationRES02BaseUpdateDetailRepo
            , IRulesGuildObligationRES04UpdateDetailRepository RulesGuildObligationRES04UpdateDetailRepo
            , IRulesGuildObligationRES05ExclusiveUpdateDetailRepository RulesGuildObligationRES05ExclusiveUpdateDetailRepo
            , IRulesGuildObligationRES06UpdateDetailRepository RulesGuildObligationRES06UpdateDetailRepo
            , IRulesGuildObligationRES07UpdateDetailRepository RulesGuildObligationRES07UpdateDetailRepo
            , IRulesGuildObligationRES08UpdateDetailRepository RulesGuildObligationRES08UpdateDetailRepo
            , IRulesGuildObligationRES08TalCeilUpdateDetailRepository RulesGuildObligationRES08TalCeilUpdateDetailRepo
            , IRulesGuildObligationRES05UpdateDetailRepository RulesGuildObligationRES05UpdateDetailRepo
            , IRulesGuildObligationRES13UpdateDetailRepository RulesGuildObligationRES13UpdateDetailRepo
            , IRulesGuildObligationRES15UpdateDetailRepository RulesGuildObligationRES15UpdateDetailRepo
            , IRulesGuildObligationRES17PlateauUpdateDetailRepository RulesGuildObligationRES17PlateauUpdateDetailRepo
            , IRulesGuildObligationRES22UpdateDetailRepository RulesGuildObligationRES22UpdateDetailRepo
            , IRulesGuildObligationRES24UpdateDetailRepository RulesGuildObligationRES24UpdateDetailRepo
            , IRulesGuildObligationRES25UpdateDetailRepository RulesGuildObligationRES25UpdateDetailRepo
            , IRulesGuildObligationRES26UpdateDetailRepository RulesGuildObligationRES26UpdateDetailRepo
            , IRulesGuildObligationRES27UpdateDetailRepository RulesGuildObligationRES27UpdateDetailRepo
            , IRulesGuildObligationRES28UpdateDetailRepository RulesGuildObligationRES28UpdateDetailRepo
            , IRulesGuildObligationRES28ContractTypeDetailUpdateDetailRepository RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepo
            , IRulesGuildObligationRES29UpdateDetailRepository RulesGuildObligationRES29UpdateDetailRepo
            , IRulesGuildObligationRES29FreeWinUpdateDetailRepository RulesGuildObligationRES29FreeWinUpdateDetailRepo
            , IRulesGuildObligationRES05Repository RulesGuildObligationRES05Repo
            , IRulesGuildObligationRES04Repository RulesGuildObligationRES04Repo)
        {
            _RulesGuildObligationCalculationMatrixRepo = RulesGuildObligationCalculationMatrixRepo;
            _RulesGuildObligationDetailSelRepo = RulesGuildObligationDetailSelRepo;
            _RulesGuildObligationDetailRepo = RulesGuildObligationDetailRepo;
            _RulesGuildObligationCopyRepo = RulesGuildObligationCopyRepo;
            _RulesGuildObligationRES02Repo = RulesGuildObligationRES02Repo; _RulesGuildObligationRES02BaseDetailRepo = RulesGuildObligationRES02BaseDetailRepo;
            _RulesGuildObligationRES03Repo = RulesGuildObligationRES03Repo;
            _RulesGuildObligationRES03UpdateDetailRepo = RulesGuildObligationRES03UpdateDetailRepo;
            _RulesGuildObligationRES04ExclusiveRepo = RulesGuildObligationRES04ExclusiveRepo;
            _RulesGuildObligationRES04ExclusiveUpdateDetailRepo = RulesGuildObligationRES04ExclusiveUpdateDetailRepo;
            _RulesGuildObligationRES05ExclusiveRepo = RulesGuildObligationRES05ExclusiveRepo;
            _RulesGuildObligationRES06Repo = RulesGuildObligationRES06Repo;
            _RulesGuildObligationRES07Repo = RulesGuildObligationRES07Repo;
            _RulesGuildObligationRES08Repo = RulesGuildObligationRES08Repo; _RulesGuildObligationRES08TalentCeilingRepo = RulesGuildObligationRES08TalentCeilingRepo;
            _RulesGuildObligationRES08R2MDetailRepo = RulesGuildObligationRES08R2MDetailRepo;
            _RulesGuildObligationRES13Repo = RulesGuildObligationRES13Repo;
            _RulesGuildObligationRES15Repo = RulesGuildObligationRES15Repo;
            _RulesGuildObligationRES17Repo = RulesGuildObligationRES17Repo;
            _RulesGuildObligationRES18Repo = RulesGuildObligationRES18Repo;
            _RulesGuildObligationRES22Repo = RulesGuildObligationRES22Repo;
            _RulesGuildObligationRES24Repo = RulesGuildObligationRES24Repo;
            _RulesGuildObligationRES25Repo = RulesGuildObligationRES25Repo;
            _RulesGuildObligationRES26Repo = RulesGuildObligationRES26Repo;
            _RulesGuildObligationRES27Repo = RulesGuildObligationRES27Repo;
            _RulesGuildObligationRES28Repo = RulesGuildObligationRES28Repo; _RulesGuildObligationRES28ContractTypeRepo = RulesGuildObligationRES28ContractTypeRepo;
            _RulesGuildObligationRES29Repo = RulesGuildObligationRES29Repo; _RulesGuildObligationRES29DetailFreeWinRepo = RulesGuildObligationRES29DetailFreeWinRepo;
            _RulesGuildObligationRES30Repo = RulesGuildObligationRES30Repo;
            _RulesGuildObligationRES31Repo = RulesGuildObligationRES31Repo; _RulesGuildObligationRES31SubscriberFactorRepo = RulesGuildObligationRES31SubscriberFactorRepo;
            _RulesGuildObligationRES31TalentCeilingRepo = RulesGuildObligationRES31TalentCeilingRepo;
            _RulesGuildObligationDetailAUDRepo = RulesGuildObligationDetailAUDRepo;
            _RulesGuildObligationRES02AUDRepo = RulesGuildObligationRES02AUDRepo;
            _RulesGuildObligationRES02BaseAUDRepo = RulesGuildObligationRES02BaseAUDRepo;
            _RulesGuildObligationRES03AUDRepo = RulesGuildObligationRES03AUDRepo;
            _RulesGuildObligationRES04AUDRepo = RulesGuildObligationRES04AUDRepo;
            _RulesGuildObligationRES04ExclusiveAUDRepo = RulesGuildObligationRES04ExclusiveAUDRepo;
            _RulesGuildObligationRES05ExclusiveAUDRepo = RulesGuildObligationRES05ExclusiveAUDRepo;
            _RulesGuildObligationRES06AUDRepo = RulesGuildObligationRES06AUDRepo;
            _RulesGuildObligationRES07AUDRepo = RulesGuildObligationRES07AUDRepo;
            _RulesGuildObligationRES08AUDRepo = RulesGuildObligationRES08AUDRepo;
            _RulesGuildObligationRES08TalCeilAUDRepo = RulesGuildObligationRES08TalCeilAUDRepo;
            _RulesGuildObligationRES05AUDRepo = RulesGuildObligationRES05AUDRepo;
            _RulesGuildObligationRES13AUDRepo = RulesGuildObligationRES13AUDRepo;
            _RulesGuildObligationRES15AUDRepo = RulesGuildObligationRES15AUDRepo;
            _RulesGuildObligationRES17PlateauAUDRepo = RulesGuildObligationRES17PlateauAUDRepo;
            _RulesGuildObligationRES17PlateauAUDRepo = RulesGuildObligationRES17PlateauAUDRepo;
            _RulesGuildObligationRES22AUDRepo = RulesGuildObligationRES22AUDRepo;
            _RulesGuildObligationRES24AUDRepo = RulesGuildObligationRES24AUDRepo;
            _RulesGuildObligationRES25AUDRepo = RulesGuildObligationRES25AUDRepo;
            _RulesGuildObligationRES26AUDRepo = RulesGuildObligationRES26AUDRepo;
            _RulesGuildObligationRES27AUDRepo = RulesGuildObligationRES27AUDRepo;
            _RulesGuildObligationRES28AUDRepo = RulesGuildObligationRES28AUDRepo;
            _RulesGuildObligationRES28ContractTypeDetailAUDRepo = RulesGuildObligationRES28ContractTypeDetailAUDRepo;
            _RulesGuildObligationRES29AUDRepo = RulesGuildObligationRES29AUDRepo;
            _RulesGuildObligationRES29FreeWinAUDRepo = RulesGuildObligationRES29FreeWinAUDRepo;
            _RulesGuildObligationRES30AUDRepo = RulesGuildObligationRES30AUDRepo;
            _RulesGuildObligationRES31ExhibitionYearAUDRepo = RulesGuildObligationRES31ExhibitionYearAUDRepo;
            _RulesGuildObligationRES31SubscriberFactorAUDRepo = RulesGuildObligationRES31SubscriberFactorAUDRepo;
            _RulesGuildObligationRES31TalentCeilingAUDRepo = RulesGuildObligationRES31TalentCeilingAUDRepo;
            _RulesGuildObligationRES02UpdateDetailRepo = RulesGuildObligationRES02UpdateDetailRepo;
            _RulesGuildObligationRES02BaseUpdateDetailRepo = RulesGuildObligationRES02BaseUpdateDetailRepo;
            _RulesGuildObligationRES03UpdateDetailRepo = RulesGuildObligationRES03UpdateDetailRepo;
            _RulesGuildObligationRES04ExclusiveUpdateDetailRepo = RulesGuildObligationRES04ExclusiveUpdateDetailRepo;
            _RulesGuildObligationRES05ExclusiveUpdateDetailRepo = RulesGuildObligationRES05ExclusiveUpdateDetailRepo;
            _RulesGuildObligationRES06UpdateDetailRepo = RulesGuildObligationRES06UpdateDetailRepo;
            _RulesGuildObligationRES07UpdateDetailRepo = RulesGuildObligationRES07UpdateDetailRepo;
            _RulesGuildObligationRES08UpdateDetailRepo = RulesGuildObligationRES08UpdateDetailRepo;
            _RulesGuildObligationRES08TalCeilUpdateDetailRepo = RulesGuildObligationRES08TalCeilUpdateDetailRepo;
            _RulesGuildObligationRES05UpdateDetailRepo = RulesGuildObligationRES05UpdateDetailRepo;
            _RulesGuildObligationRES13UpdateDetailRepo = RulesGuildObligationRES13UpdateDetailRepo;
            _RulesGuildObligationRES15UpdateDetailRepo = RulesGuildObligationRES15UpdateDetailRepo;
            _RulesGuildObligationRES04UpdateDetailRepo = RulesGuildObligationRES04UpdateDetailRepo;
            _RulesGuildObligationRES08UpdateDetailRepo = RulesGuildObligationRES08UpdateDetailRepo;
            _RulesGuildObligationRES17PlateauUpdateDetailRepo = RulesGuildObligationRES17PlateauUpdateDetailRepo;
            _RulesGuildObligationRES22UpdateDetailRepo = RulesGuildObligationRES22UpdateDetailRepo;
            _RulesGuildObligationRES24UpdateDetailRepo = RulesGuildObligationRES24UpdateDetailRepo;
            _RulesGuildObligationRES25UpdateDetailRepo = RulesGuildObligationRES25UpdateDetailRepo;
            _RulesGuildObligationRES26UpdateDetailRepo = RulesGuildObligationRES26UpdateDetailRepo;
            _RulesGuildObligationRES27UpdateDetailRepo = RulesGuildObligationRES27UpdateDetailRepo;
            _RulesGuildObligationRES28UpdateDetailRepo = RulesGuildObligationRES28UpdateDetailRepo;
            _RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepo = RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepo;
            _RulesGuildObligationRES29UpdateDetailRepo = RulesGuildObligationRES29UpdateDetailRepo;
            _RulesGuildObligationRES29FreeWinUpdateDetailRepo = RulesGuildObligationRES29FreeWinUpdateDetailRepo;
            _RulesGuildObligationRES05Repo = RulesGuildObligationRES05Repo;
            _RulesGuildObligationRES04Repo = RulesGuildObligationRES04Repo;
        }

        public List<RulesGuildObligationCalculationMatrixEntity> GetRecordList(RulesGuildObligationModelEntity searchContext, ExceptionMessage message)
        {
            return _RulesGuildObligationCalculationMatrixRepo.GetSPData(new
            {
                @Pcontract_version_id = searchContext.ContractVersionId,
                @Pmfm_cd = searchContext.MFMCode,
                @Pmedia_type_cd = searchContext.MediaTypeCode,
                @Pshow_type_cd = searchContext.ShowTypeCode
            }, false, message).EntityList;
        }

        public RulesGuildObligationModelEntity GetRecordDetail(RulesGuildObligationModelEntity searchContext, ExceptionMessage message)
        {
            RulesGuildObligationModelEntity ModelData = new RulesGuildObligationModelEntity();
            switch (searchContext.Mode)
            {
                case "Add":
                    switch (searchContext.FormulaCode)
                    {
                        case "RES13":
                            MainViewModel<RulesGuildObligationRES08R2MDetailEntity> res13R2MDetailEnity = _RulesGuildObligationRES08R2MDetailRepo.GetSPData(new { @Pmarket_matrix_id = searchContext.MarketMatrixId }, false, message);
                            if (res13R2MDetailEnity.EntityList.Count > 0)
                            {
                                ModelData.DependentDetailEntity.DetailEntity.R2MGroupCode = res13R2MDetailEnity.EntityList[0].R2MGroupCode;
                                ModelData.DependentDetailEntity.DetailEntity.MFMCode = res13R2MDetailEnity.EntityList[0].MFMCode;
                            }
                            break;
                        default: break;
                    }
                    break;
                case "View":
                    MainViewModel<RulesGuildObligationDetailSelEntity> RulesGuildObligDetailSelEntity = _RulesGuildObligationDetailSelRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DetailSelEntity = RulesGuildObligDetailSelEntity.EntityList.FirstOrDefault();
                    ModelData.DependentDetailEntity.DetailEntity.FormulaCode = ModelData.DetailSelEntity.FormulaCode;
                    ModelData.DependentDetailEntity.DetailEntity.FormulaDesc = ModelData.DetailSelEntity.FormulaDesc;
                    this.GetChildGrid(ModelData, searchContext, message);
                    break;
                case "Edit":
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    ModelData.DetailSelEntity = new RulesGuildObligationDetailSelEntity();
                    ModelData.DetailSelEntity.FormulaCode = ModelData.DependentDetailEntity.DetailEntity.FormulaCode;
                    this.GetChildGrid(ModelData, searchContext, message);
                    break;
                case "UpdateTable":
                    ModelData.DetailSelEntity = new RulesGuildObligationDetailSelEntity();
                    ModelData.DetailSelEntity.FormulaCode = searchContext.FormulaCode;
                    switch (searchContext.FormulaCode)
                    {
                        case "RES02":
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res02Entity = new RulesGuildObligationRES02Entity();
                                ModelData.DependentDetailEntity.Res02Entity.Res02DtlEntity = _RulesGuildObligationRES02UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res02Entity.Res02DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res02Entity.Res02DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res02Entity.Res02DtlEntity.Add(new RulesGuildObligationRES02DtlEntity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdateBase")
                            {
                                ModelData.DependentDetailEntity.Res02Entity = new RulesGuildObligationRES02Entity();
                                ModelData.DependentDetailEntity.Res02Entity.Res02CalculationBaseEntity = _RulesGuildObligationRES02BaseUpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res02Entity.Res02CalculationBaseEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res02Entity.Res02CalculationBaseEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res02Entity.Res02CalculationBaseEntity.Add(new RulesGuildObligationRES02BaseDetailEntity());
                            }
                            break;
                        case "RES03":
                            MainViewModel<RulesGuildObligationRES03Entity> res03Enity = _RulesGuildObligationRES03UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res03DtlEntity = res03Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res03DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res03DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res03DtlEntity.Add(new RulesGuildObligationRES03Entity());
                            break;
                        case "RES04":
                            MainViewModel<RulesGuildObligationRES04Entity> res04Enity = _RulesGuildObligationRES04ExclusiveUpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res04DtlEntity = res04Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res04DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res04DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res04DtlEntity.Add(new RulesGuildObligationRES04Entity());
                            break;
                        case "RES05":
                            MainViewModel<RulesGuildObligationRES05Entity> res05Enity = _RulesGuildObligationRES05ExclusiveUpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res05DtlEntity = res05Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res05DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res05DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res05DtlEntity.Add(new RulesGuildObligationRES05Entity());
                            break;
                        case "RES06":
                            MainViewModel<RulesGuildObligationRES06Entity> res06Enity = _RulesGuildObligationRES06UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res06DtlEntity = res06Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res06DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res06DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res06DtlEntity.Add(new RulesGuildObligationRES06Entity());
                            break;
                        case "RES07":
                            MainViewModel<RulesGuildObligationRES07Entity> res07Enity = _RulesGuildObligationRES07UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res07DtlEntity = res07Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res07DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res07DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res07DtlEntity.Add(new RulesGuildObligationRES07Entity());
                            break;
                        case "RES08":
                            ModelData.DependentDetailEntity.Res08Entity = new RulesGuildObligationRES08Entity();
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res08Entity.Res08DtlEntity = _RulesGuildObligationRES08UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res08Entity.Res08DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res08Entity.Res08DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res08Entity.Res08DtlEntity.Add(new RulesGuildObligationRES08DetailEntity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdateCeiling")
                            {
                                ModelData.DependentDetailEntity.Res08Entity.Res08TalentCellingEntity = _RulesGuildObligationRES08TalCeilUpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res08Entity.Res08TalentCellingEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res08Entity.Res08TalentCellingEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res08Entity.Res08TalentCellingEntity.Add(new RulesGuildObligationRES08DetailTalentCellingEntity());
                            }
                            break;
                        case "RES10":
                            MainViewModel<RulesGuildObligationRES05Entity> res10Enity = _RulesGuildObligationRES05UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res10DtlEntity = res10Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res10DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res10DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res10DtlEntity.Add(new RulesGuildObligationRES05Entity());
                            break;
                        case "RES11":
                            MainViewModel<RulesGuildObligationRES05Entity> res11Enity = _RulesGuildObligationRES05UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res11DtlEntity = res11Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res11DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res11DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res11DtlEntity.Add(new RulesGuildObligationRES05Entity());
                            break;
                        case "RES12":
                            MainViewModel<RulesGuildObligationRES05Entity> res12Enity = _RulesGuildObligationRES05UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res12DtlEntity = res12Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res12DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res12DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res12DtlEntity.Add(new RulesGuildObligationRES05Entity());
                            break;
                        case "RES13":
                            MainViewModel<RulesGuildObligationRES13Entity> res13Enity = _RulesGuildObligationRES13UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res13DtlEntity = res13Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res13DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res13DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res13DtlEntity.Add(new RulesGuildObligationRES13Entity());
                            break;
                        case "RES15":
                            MainViewModel<RulesGuildObligationRES15Entity> res15Enity = _RulesGuildObligationRES15UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res15DtlEntity = res15Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res15DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res15DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res15DtlEntity.Add(new RulesGuildObligationRES15Entity());
                            break;
                        case "RES16":
                            ModelData.DependentDetailEntity.Res16Entity = new RulesGuildObligationRES16Entity();
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res16Entity.Res16DtlEntity = _RulesGuildObligationRES04UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res16Entity.Res16DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res16Entity.Res16DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res16Entity.Res16DtlEntity.Add(new RulesGuildObligationRES04Entity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdateRuns")
                            {
                                ModelData.DependentDetailEntity.Res16Entity.Res16CalculationBaseEntity = _RulesGuildObligationRES05UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res16Entity.Res16CalculationBaseEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res16Entity.Res16CalculationBaseEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res16Entity.Res16CalculationBaseEntity.Add(new RulesGuildObligationRES05Entity());
                            }
                            break;
                        case "RES17":
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res08Entity = new RulesGuildObligationRES08Entity();
                                ModelData.DependentDetailEntity.Res08Entity.Res17DtlEntity = _RulesGuildObligationRES08UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res08Entity.Res17DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res08Entity.Res17DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res08Entity.Res17DtlEntity.Add(new RulesGuildObligationRES08DetailEntity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdatePlateau")
                            {
                                MainViewModel<RulesGuildObligationRES17PlateauEntity> res17PlateauEntity = _RulesGuildObligationRES17PlateauUpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                                ModelData.DependentDetailEntity.Res17PlateauDtlEntity = res17PlateauEntity.EntityList;
                                if (ModelData.DependentDetailEntity.Res17PlateauDtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res17PlateauDtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res17PlateauDtlEntity.Add(new RulesGuildObligationRES17PlateauEntity());
                            }
                            break;
                        case "RES18":
                            MainViewModel<RulesGuildObligationRES18Entity> res18Enity = _RulesGuildObligationRES18Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                            ModelData.DependentDetailEntity.Res18DtlEntity = res18Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res18DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res18DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res18DtlEntity.Add(new RulesGuildObligationRES18Entity());
                            break;
                        case "RES19":
                            MainViewModel<RulesGuildObligationRES17Entity> res19Enity = _RulesGuildObligationRES17Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                            ModelData.DependentDetailEntity.Res19DtlEntity = res19Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res19DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res19DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res19DtlEntity.Add(new RulesGuildObligationRES17Entity());
                            break;
                        case "RES22":
                            MainViewModel<RulesGuildObligationRES22Entity> res22Enity = _RulesGuildObligationRES22UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res22DtlEntity = res22Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res22DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res22DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res22DtlEntity.Add(new RulesGuildObligationRES22Entity());
                            break;
                        case "RES23":
                            MainViewModel<RulesGuildObligationRES05Entity> res23Enity = _RulesGuildObligationRES05UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res23DtlEntity = res23Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res23DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res23DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res23DtlEntity.Add(new RulesGuildObligationRES05Entity());
                            break;
                        case "RES24":
                            MainViewModel<RulesGuildObligationRES24Entity> res24Enity = _RulesGuildObligationRES24UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res24DtlEntity = res24Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res24DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res24DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res24DtlEntity.Add(new RulesGuildObligationRES24Entity());
                            break;
                        case "RES25":
                            MainViewModel<RulesGuildObligationRES25Entity> res25Enity = _RulesGuildObligationRES25UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res25DtlEntity = res25Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res25DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res25DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res25DtlEntity.Add(new RulesGuildObligationRES25Entity());
                            break;
                        case "RES26":
                            MainViewModel<RulesGuildObligationRES26Entity> res26Enity = _RulesGuildObligationRES26UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res26DtlEntity = res26Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res26DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res26DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res26DtlEntity.Add(new RulesGuildObligationRES26Entity());
                            break;
                        case "RES27":
                            MainViewModel<RulesGuildObligationRES27Entity> res27Enity = _RulesGuildObligationRES27UpdateDetailRepo.GetSPData(new { @contract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message);
                            ModelData.DependentDetailEntity.Res27DtlEntity = res27Enity.EntityList;
                            if (ModelData.DependentDetailEntity.Res27DtlEntity.Count < maxRowCount)
                                for (int i = ModelData.DependentDetailEntity.Res27DtlEntity.Count; i < maxRowCount; i++)
                                    ModelData.DependentDetailEntity.Res27DtlEntity.Add(new RulesGuildObligationRES27Entity());
                            break;
                        case "RES28":
                            ModelData.DependentDetailEntity.Res28Entity = new RulesGuildObligationRES28Entity();
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res28Entity.Res28DtlEntity = _RulesGuildObligationRES28UpdateDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res28Entity.Res28DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res28Entity.Res28DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res28Entity.Res28DtlEntity.Add(new RulesGuildObligationRES28DetailEntity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdateContractType")
                            {
                                ModelData.DependentDetailEntity.Res28Entity.Res28ContractTypeEntity = _RulesGuildObligationRES28ContractTypeDetailUpdateDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res28Entity.Res28ContractTypeEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res28Entity.Res28ContractTypeEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res28Entity.Res28ContractTypeEntity.Add(new RulesGuildObligationRES28ContractTypeEntity());
                            }
                            break;
                        case "RES29":
                            ModelData.DependentDetailEntity.Res29Entity = new RulesGuildObligationRES29Entity();
                            if (searchContext.UpdateTableMode == "UpdateTable")
                            {
                                ModelData.DependentDetailEntity.Res29Entity.Res29DtlEntity = _RulesGuildObligationRES29UpdateDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res29Entity.Res29DtlEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res29Entity.Res29DtlEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res29Entity.Res29DtlEntity.Add(new RulesGuildObligationRES29DetailEntity());
                            }
                            else if (searchContext.UpdateTableMode == "UpdateFreeWindow")
                            {
                                ModelData.DependentDetailEntity.Res29Entity.Res29DetailFreeWinEntity = _RulesGuildObligationRES29FreeWinUpdateDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId, @page_num = searchContext.PageNumber == null ? 1 : searchContext.PageNumber }, false, message).EntityList;
                                if (ModelData.DependentDetailEntity.Res29Entity.Res29DetailFreeWinEntity.Count < maxRowCount)
                                    for (int i = ModelData.DependentDetailEntity.Res29Entity.Res29DetailFreeWinEntity.Count; i < maxRowCount; i++)
                                        ModelData.DependentDetailEntity.Res29Entity.Res29DetailFreeWinEntity.Add(new RulesGuildObligationRES29DetailFreeWinEntity());
                            }
                            break;
                        case "RES30":
                            getRuleDetail(ModelData, searchContext, message);
                            break;
                        case "RES31":
                            getRuleDetail(ModelData, searchContext, message);
                            break;
                        default: break;
                    }
                    break;
                default: break;
            }
            return ModelData;
        }

        private void GetChildGrid(RulesGuildObligationModelEntity ModelData, RulesGuildObligationModelEntity searchContext, ExceptionMessage message)
        {
            #region Calculation Dependent Detail 
            switch (ModelData.DetailSelEntity.FormulaCode)
            {
                case "RES01":
                    break;
                case "RES02":
                    ModelData.DependentDetailEntity.Res02Entity = new RulesGuildObligationRES02Entity();
                    ModelData.DependentDetailEntity.Res02Entity.Res02DtlEntity = _RulesGuildObligationRES02Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.Res02Entity.Res02CalculationBaseEntity = _RulesGuildObligationRES02BaseDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    break;
                case "RES03":
                    MainViewModel<RulesGuildObligationRES03Entity> res03Enity = _RulesGuildObligationRES03Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res03DtlEntity = res03Enity.EntityList;
                    break;
                case "RES04":
                    MainViewModel<RulesGuildObligationRES04Entity> res04Enity = _RulesGuildObligationRES04ExclusiveRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res04DtlEntity = res04Enity.EntityList;
                    break;
                case "RES05":
                    MainViewModel<RulesGuildObligationRES05Entity> res05Enity = _RulesGuildObligationRES05ExclusiveRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res05DtlEntity = res05Enity.EntityList;
                    break;
                case "RES06":
                    MainViewModel<RulesGuildObligationRES06Entity> res06Enity = _RulesGuildObligationRES06Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res06DtlEntity = res06Enity.EntityList;
                    break;
                case "RES07":
                    MainViewModel<RulesGuildObligationRES07Entity> res07Enity = _RulesGuildObligationRES07Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res07DtlEntity = res07Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES08":
                    ModelData.DependentDetailEntity.Res08Entity = new RulesGuildObligationRES08Entity();
                    ModelData.DependentDetailEntity.Res08Entity.Res08DtlEntity = _RulesGuildObligationRES08Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.Res08Entity.Res08TalentCellingEntity = _RulesGuildObligationRES08TalentCeilingRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    MainViewModel<RulesGuildObligationRES08R2MDetailEntity> res08R2MDetailEnity = _RulesGuildObligationRES08R2MDetailRepo.GetSPData(new { @Pmarket_matrix_id = searchContext.MarketMatrixId }, false, message);
                    if (res08R2MDetailEnity.EntityList.Count > 0)
                    {
                        ModelData.DependentDetailEntity.DetailEntity.R2MGroupCode = res08R2MDetailEnity.EntityList[0].R2MGroupCode;
                        ModelData.DependentDetailEntity.DetailEntity.MFMCode = res08R2MDetailEnity.EntityList[0].MFMCode;
                    }
                    break;
                case "RES10":
                    MainViewModel<RulesGuildObligationRES05Entity> res10Enity = _RulesGuildObligationRES05Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res10DtlEntity = res10Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES11":
                    MainViewModel<RulesGuildObligationRES05Entity> res11Enity = _RulesGuildObligationRES05Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res11DtlEntity = res11Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES12":
                    MainViewModel<RulesGuildObligationRES05Entity> res12Enity = _RulesGuildObligationRES05Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res12DtlEntity = res12Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES13":
                    MainViewModel<RulesGuildObligationRES13Entity> res13Enity = _RulesGuildObligationRES13Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res13DtlEntity = res13Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    MainViewModel<RulesGuildObligationRES08R2MDetailEntity> res13R2MDetailEnity = _RulesGuildObligationRES08R2MDetailRepo.GetSPData(new { @Pmarket_matrix_id = searchContext.MarketMatrixId }, false, message);
                    if (res13R2MDetailEnity.EntityList.Count > 0)
                    {
                        ModelData.DependentDetailEntity.DetailEntity.R2MGroupCode = res13R2MDetailEnity.EntityList[0].R2MGroupCode;
                        ModelData.DependentDetailEntity.DetailEntity.MFMCode = res13R2MDetailEnity.EntityList[0].MFMCode;
                    }
                    break;
                case "RES14":
                    break;
                case "RES15":
                    MainViewModel<RulesGuildObligationRES15Entity> res15Enity = _RulesGuildObligationRES15Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res15DtlEntity = res15Enity.EntityList;
                    break;
                case "RES16":
                    ModelData.DependentDetailEntity.Res16Entity = new RulesGuildObligationRES16Entity();
                    ModelData.DependentDetailEntity.Res16Entity.Res16DtlEntity = _RulesGuildObligationRES04Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.Res16Entity.Res16CalculationBaseEntity = _RulesGuildObligationRES05Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES17":
                    MainViewModel<RulesGuildObligationRES17Entity> res17Enity = _RulesGuildObligationRES17Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res17DtlEntity = res17Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES18":
                    MainViewModel<RulesGuildObligationRES18Entity> res18Enity = _RulesGuildObligationRES18Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res18DtlEntity = res18Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES19":
                    MainViewModel<RulesGuildObligationRES17Entity> res19Enity = _RulesGuildObligationRES17Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res19DtlEntity = res19Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES22":
                    MainViewModel<RulesGuildObligationRES22Entity> res22Enity = _RulesGuildObligationRES22Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res22DtlEntity = res22Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES23":
                    MainViewModel<RulesGuildObligationRES05Entity> res23Enity = _RulesGuildObligationRES05Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res23DtlEntity = res23Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES24":
                    MainViewModel<RulesGuildObligationRES24Entity> res24Enity = _RulesGuildObligationRES24Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res24DtlEntity = res24Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES25":
                    MainViewModel<RulesGuildObligationRES25Entity> res25Enity = _RulesGuildObligationRES25Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res25DtlEntity = res25Enity.EntityList;
                    break;
                case "RES26":
                    MainViewModel<RulesGuildObligationRES26Entity> res26Enity = _RulesGuildObligationRES26Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res26DtlEntity = res26Enity.EntityList;
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    break;
                case "RES27":
                    MainViewModel<RulesGuildObligationRES27Entity> res27Enity = _RulesGuildObligationRES27Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    ModelData.DependentDetailEntity.Res27DtlEntity = res27Enity.EntityList;
                    break;
                case "RES28":
                    ModelData.DependentDetailEntity.Res28Entity = new RulesGuildObligationRES28Entity();
                    ModelData.DependentDetailEntity.DetailEntity = _RulesGuildObligationDetailRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList.FirstOrDefault();
                    ModelData.DependentDetailEntity.Res28Entity.Res28DtlEntity = _RulesGuildObligationRES28Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.Res28Entity.Res28ContractTypeEntity = _RulesGuildObligationRES28ContractTypeRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    break;
                case "RES29":
                    ModelData.DependentDetailEntity.Res29Entity = new RulesGuildObligationRES29Entity();
                    ModelData.DependentDetailEntity.Res29Entity.Res29DtlEntity = _RulesGuildObligationRES29Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    ModelData.DependentDetailEntity.Res29Entity.Res29DetailFreeWinEntity = _RulesGuildObligationRES29DetailFreeWinRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    break;
                case "RES30":
                    if (searchContext.Mode == "View" || searchContext.Mode == "Delete")
                    {
                        getRuleDetail(ModelData, searchContext, message);
                    }
                    break;
                case "RES31":
                    if (searchContext.Mode == "View" || searchContext.Mode == "Delete")
                    {
                        getRuleDetail(ModelData, searchContext, message);
                    }
                    break;
                default: break;
            }
            #endregion
        }

        private void getRuleDetail(RulesGuildObligationModelEntity modelData, RulesGuildObligationModelEntity searchContext, ExceptionMessage message)
        {
            switch (modelData.DetailSelEntity.FormulaCode)
            {
                case "RES30":
                    MainViewModel<RulesGuildObligationRES30Entity> res30Enity = _RulesGuildObligationRES30Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message);
                    modelData.DependentDetailEntity.Res30DtlEntity = res30Enity.EntityList;
                    break;
                case "RES31":
                    modelData.DependentDetailEntity.Res31Entity = new RulesGuildObligationRES31Entity();
                    modelData.DependentDetailEntity.Res31Entity.Res31DtlEntity = _RulesGuildObligationRES31Repo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    modelData.DependentDetailEntity.Res31Entity.Res31SubscriberFactorEntity = _RulesGuildObligationRES31SubscriberFactorRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    modelData.DependentDetailEntity.Res31Entity.Res31TalentCeilingEntity = _RulesGuildObligationRES31TalentCeilingRepo.GetSPData(new { @Pcontract_market_id = searchContext.ContractMarketId }, false, message).EntityList;
                    break;
                default: break;
            }
        }

        public void Add(RulesGuildObligationModelEntity entity, ExceptionMessage message)
        {
            MainViewModel<RulesGuildObligationDetailEntity> SetupTalentDetailEntity = _RulesGuildObligationDetailAUDRepo.GetSPData(SetSaveUpdateParams(entity, BusinessUtilities.Add), message);
        }

        public RulesGuildObligationModelEntity Delete(RulesGuildObligationModelEntity deleteEntity, ExceptionMessage message)
        {
            RulesGuildObligationModelEntity ModelData = new RulesGuildObligationModelEntity();
            MainViewModel<RulesGuildObligationDetailEntity> SetupTalentDetailEntity = _RulesGuildObligationDetailAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message);
            return ModelData;
        }

        public RulesGuildObligationModelEntity Update(RulesGuildObligationModelEntity entity, ExceptionMessage message)
        {
            RulesGuildObligationModelEntity ModelData = new RulesGuildObligationModelEntity();
            switch (entity.Mode)
            {
                case "Detail":
                    MainViewModel<RulesGuildObligationDetailEntity> DetailEntity = _RulesGuildObligationDetailAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "Copy":
                    MainViewModel<RulesGuildObligationCopyEntity> CopyEntity = _RulesGuildObligationCopyRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES02":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES02DtlEntity> objOutDataRES02 = _RulesGuildObligationRES02AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateBase")
                    {
                        MainViewModel<RulesGuildObligationRES02BaseDetailEntity> objOutDataRES02Base = _RulesGuildObligationRES02BaseAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES03":
                    MainViewModel<RulesGuildObligationRES03Entity> objOutDataRES03 = _RulesGuildObligationRES03AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES04":
                    MainViewModel<RulesGuildObligationRES04Entity> objOutDataRES04Exclusive = _RulesGuildObligationRES04ExclusiveAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES05":
                    MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES05Exclusive = _RulesGuildObligationRES05ExclusiveAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES06":
                    MainViewModel<RulesGuildObligationRES06Entity> objOutDataRES06 = _RulesGuildObligationRES06AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES07":
                    MainViewModel<RulesGuildObligationRES07Entity> objOutDataRES07 = _RulesGuildObligationRES07AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES08":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES08DetailEntity> objOutDataRES08 = _RulesGuildObligationRES08AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateCeiling")
                    {
                        MainViewModel<RulesGuildObligationRES08DetailTalentCellingEntity> objOutDataRES08TalCeil = _RulesGuildObligationRES08TalCeilAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES10":
                    MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES10 = _RulesGuildObligationRES05AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES11":
                    MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES11 = _RulesGuildObligationRES05AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES12":
                    MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES12 = _RulesGuildObligationRES05AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES13":
                    MainViewModel<RulesGuildObligationRES13Entity> objOutDataRES13 = _RulesGuildObligationRES13AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES15":
                    MainViewModel<RulesGuildObligationRES15Entity> objOutDataRES15 = _RulesGuildObligationRES15AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES16":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES04Entity> objOutDataRES04 = _RulesGuildObligationRES04AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateRuns")
                    {
                        MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES05 = _RulesGuildObligationRES05AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES17":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES08DetailEntity> objOutDataRES17 = _RulesGuildObligationRES08AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdatePlateau")
                    {
                        MainViewModel<RulesGuildObligationRES17Entity> objOutDataRES17Plateau = _RulesGuildObligationRES17PlateauAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES18":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES08DetailEntity> objOutDataRES18 = _RulesGuildObligationRES08AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateRuns")
                    {
                        MainViewModel<RulesGuildObligationRES17Entity> objOutDataRES18Plateau = _RulesGuildObligationRES17PlateauAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES19":
                    MainViewModel<RulesGuildObligationRES17Entity> objOutDataRES19 = _RulesGuildObligationRES17PlateauAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES22":
                    MainViewModel<RulesGuildObligationRES22Entity> objOutDataRES22 = _RulesGuildObligationRES22AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES23":
                    MainViewModel<RulesGuildObligationRES05Entity> objOutDataRES23 = _RulesGuildObligationRES05AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES24":
                    MainViewModel<RulesGuildObligationRES24Entity> objOutDataRES24 = _RulesGuildObligationRES24AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES25":
                    MainViewModel<RulesGuildObligationRES25Entity> objOutDataRES25 = _RulesGuildObligationRES25AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES26":
                    MainViewModel<RulesGuildObligationRES26Entity> objOutDataRES26 = _RulesGuildObligationRES26AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES27":
                    MainViewModel<RulesGuildObligationRES27Entity> objOutDataRES27 = _RulesGuildObligationRES27AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    break;
                case "RES28":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES28Entity> objOutDataRES28 = _RulesGuildObligationRES28AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateContractType")
                    {
                        MainViewModel<RulesGuildObligationRES28ContractTypeEntity> objOutDataRES28ContractTypeDetail = _RulesGuildObligationRES28ContractTypeDetailAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES29":
                    if (entity.UpdateTableMode == "UpdateTable")
                    {
                        MainViewModel<RulesGuildObligationRES29Entity> objOutDataRES29 = _RulesGuildObligationRES29AUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    else if (entity.UpdateTableMode == "UpdateFreeWindow")
                    {
                        MainViewModel<RulesGuildObligationRES29DetailFreeWinEntity> objOutDataRES29FreeWin = _RulesGuildObligationRES29FreeWinAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity, BusinessUtilities.Edit), message);
                    }
                    break;
                case "RES30":
                    DataTable dtRES30StreamRevPCT = new DataTable();
                    dtRES30StreamRevPCT.Columns.Add("contract_stream_rev_pct_id", typeof(System.Int64));
                    dtRES30StreamRevPCT.Columns.Add("contract_market_id", typeof(int));
                    dtRES30StreamRevPCT.Columns.Add("pct", typeof(decimal));
                    dtRES30StreamRevPCT.Columns.Add("delete", typeof(bool));
                    foreach (RulesGuildObligationRES30Entity item in entity.DependentDetailEntity.Res30DtlEntity)
                        dtRES30StreamRevPCT.Rows.Add(item.ContractStreamRevPCTId, entity.ContractMarketId, (item.ExhibitionMinPCT / 100), item.DeleteInd == true ? 1 : 0);
                    MainViewModel<RulesGuildObligationRES30Entity> objOutDataRES30 = _RulesGuildObligationRES30AUDRepo.SaveUpdateDeleteSPData(new { @dt = dtRES30StreamRevPCT }, true, SPParamType.Structured, message);
                    break;
                case "RES31":
                    #region RES31                                       
                    DataTable dtExhibition = new DataTable();
                    dtExhibition.Columns.Add("exhibition_year_id", typeof(int));
                    dtExhibition.Columns.Add("contract_market_id", typeof(int));
                    dtExhibition.Columns.Add("exhibition_year_from", typeof(string));
                    dtExhibition.Columns.Add("exhibition_year_to", typeof(string));
                    dtExhibition.Columns.Add("exhibition_min_pct", typeof(string));
                    dtExhibition.Columns.Add("addl_days_due", typeof(string));
                    dtExhibition.Columns.Add("isDelete", typeof(int));

                    DataTable dtExhibitionDelete = new DataTable();
                    dtExhibitionDelete.Columns.Add("exhibition_year_id", typeof(int));
                    dtExhibitionDelete.Columns.Add("contract_market_id", typeof(string));
                    dtExhibitionDelete.Columns.Add("exhibition_year_from", typeof(string));
                    dtExhibitionDelete.Columns.Add("exhibition_year_to", typeof(string));
                    dtExhibitionDelete.Columns.Add("exhibition_min_pct", typeof(string));
                    dtExhibitionDelete.Columns.Add("addl_days_due", typeof(string));
                    dtExhibitionDelete.Columns.Add("isDelete", typeof(int));

                    DataTable dtSubscribe = new DataTable();
                    dtSubscribe.Columns.Add("subscriber_factor_id", typeof(int));
                    dtSubscribe.Columns.Add("contract_market_id", typeof(int));
                    dtSubscribe.Columns.Add("dom_subscribers_from", typeof(string));
                    dtSubscribe.Columns.Add("dom_subscribers_to", typeof(string));
                    dtSubscribe.Columns.Add("factor", typeof(string));
                    dtSubscribe.Columns.Add("isDelete", typeof(int));

                    DataTable dtSubscribeDelete = new DataTable();
                    dtSubscribeDelete.Columns.Add("subscriber_factor_id", typeof(int));
                    dtSubscribeDelete.Columns.Add("contract_market_id", typeof(string));
                    dtSubscribeDelete.Columns.Add("dom_subscribers_from", typeof(string));
                    dtSubscribeDelete.Columns.Add("dom_subscribers_to", typeof(string));
                    dtSubscribeDelete.Columns.Add("factor", typeof(string));
                    dtSubscribeDelete.Columns.Add("isDelete", typeof(int));

                    DataTable dtTalCeiling = new DataTable();
                    dtTalCeiling.Columns.Add("contract_talent_ceiling_id", typeof(int));
                    dtTalCeiling.Columns.Add("contract_market_id", typeof(int));
                    dtTalCeiling.Columns.Add("product_length_cd", typeof(string));
                    dtTalCeiling.Columns.Add("ceiling_amt", typeof(string));
                    dtTalCeiling.Columns.Add("isDelete", typeof(int));

                    DataTable dtTalCeilingDelete = new DataTable();
                    dtTalCeilingDelete.Columns.Add("contract_talent_ceiling_id", typeof(int));
                    dtTalCeilingDelete.Columns.Add("contract_market_id", typeof(string));
                    dtTalCeilingDelete.Columns.Add("product_length_cd", typeof(string));
                    dtTalCeilingDelete.Columns.Add("ceiling_amt", typeof(string));
                    dtTalCeilingDelete.Columns.Add("isDelete", typeof(int));

                    foreach (RulesGuildObligationRES31DetailEntity item in entity.DependentDetailEntity.Res31Entity.Res31DtlEntity)
                    {
                        if (item.DeleteInd == true)
                            dtExhibitionDelete.Rows.Add(item.ExhibitiOnYearId.GetValueOrDefault(), entity.ContractMarketId.GetValueOrDefault(), item.ExhibitionYearFrom.ToString(), item.ExhibitionYearTo.ToString(), item.ExhibitionMinPCT.ToString(), item.AddlDaysDue.ToString(), 1);
                        else
                            dtExhibition.Rows.Add(item.ExhibitiOnYearId.GetValueOrDefault(), entity.ContractMarketId.GetValueOrDefault(), item.ExhibitionYearFrom.ToString(), item.ExhibitionYearTo.ToString(), (item.ExhibitionMinPCT / 100).ToString(), item.AddlDaysDue.ToString(), 0);
                    }

                    foreach (RulesGuildObligationRES31SubscriberFactorEntity item in entity.DependentDetailEntity.Res31Entity.Res31SubscriberFactorEntity)
                    {
                        if (item.DeleteInd == true)
                            dtSubscribeDelete.Rows.Add(item.SubscriberFactorId, entity.ContractMarketId.GetValueOrDefault(), item.DomSubscribersFrom.ToString(), item.DomSubscribersTo.ToString(), item.Factor.ToString(), 1);
                        else
                            dtSubscribe.Rows.Add(item.SubscriberFactorId, entity.ContractMarketId.GetValueOrDefault(), item.DomSubscribersFrom.ToString(), item.DomSubscribersTo.ToString(), (item.Factor / 100).ToString(), 0);
                    }

                    foreach (RulesGuildObligationRES31TalentCeilingEntity item in entity.DependentDetailEntity.Res31Entity.Res31TalentCeilingEntity)
                    {
                        if (item.DeleteInd == true)
                            dtTalCeilingDelete.Rows.Add(item.ContractTalentCeilingId.GetValueOrDefault(), entity.ContractMarketId.ToString(), item.ProductLengthCode.ToString(), item.CeilingAmount.ToString(), 1);
                        else
                            dtTalCeiling.Rows.Add(item.ContractTalentCeilingId.GetValueOrDefault(), entity.ContractMarketId.ToString(), item.ProductLengthCode.ToString(), item.CeilingAmount.ToString(), 0);
                    }

                    List<RulesGuildObligationRES31DetailEntity> lstExhibitionYearDeleteError = _RulesGuildObligationRES31ExhibitionYearAUDRepo.GetSPData(new { @mode = BusinessUtilities.Delete, @dt = dtExhibitionDelete }, false, message).EntityList;
                    List<RulesGuildObligationRES31DetailEntity> lstExhibitionYearADDError = _RulesGuildObligationRES31ExhibitionYearAUDRepo.GetSPData(new { @mode = BusinessUtilities.Add, @dt = dtExhibition }, false, message).EntityList;
                    List<RulesGuildObligationRES31DetailEntity> lstExhibitionYearEditError = _RulesGuildObligationRES31ExhibitionYearAUDRepo.GetSPData(new { @mode = BusinessUtilities.Edit, @dt = dtExhibition }, false, message).EntityList;

                    List<RulesGuildObligationRES31SubscriberFactorEntity> lstSubscriberFactorDeleteError = _RulesGuildObligationRES31SubscriberFactorAUDRepo.GetSPData(new { @mode = BusinessUtilities.Delete, @dt = dtSubscribeDelete }, false, message).EntityList;
                    List<RulesGuildObligationRES31SubscriberFactorEntity> lstSubscriberFactorAddError = _RulesGuildObligationRES31SubscriberFactorAUDRepo.GetSPData(new { @mode = BusinessUtilities.Add, @dt = dtSubscribe }, false, message).EntityList;
                    List<RulesGuildObligationRES31SubscriberFactorEntity> lstSubscriberFactorEditError = _RulesGuildObligationRES31SubscriberFactorAUDRepo.GetSPData(new { @mode = BusinessUtilities.Edit, @dt = dtSubscribe }, false, message).EntityList;

                    List<RulesGuildObligationRES31TalentCeilingEntity> lstTalentCeilingDeleteError = _RulesGuildObligationRES31TalentCeilingAUDRepo.GetSPData(new { @mode = BusinessUtilities.Delete, @dt = dtTalCeilingDelete }, false, message).EntityList;
                    List<RulesGuildObligationRES31TalentCeilingEntity> lstTalentCeilingAddError = _RulesGuildObligationRES31TalentCeilingAUDRepo.GetSPData(new { @mode = BusinessUtilities.Add, @dt = dtTalCeiling }, false, message).EntityList;
                    List<RulesGuildObligationRES31TalentCeilingEntity> lstTalentCeilingEditError = _RulesGuildObligationRES31TalentCeilingAUDRepo.SaveUpdateDeleteSPData(new { @mode = BusinessUtilities.Edit, @dt = dtTalCeiling }, false, message).EntityList;

                    DataTable dtError = new DataTable();
                    List<GridModel> lstGridModel = new List<GridModel>();
                    lstGridModel.Add(new GridModel { field = "showTypeCode", title = "Show Type", width = 200, filterable = true });
                    dtError.Columns.Add("Message", typeof(string));
                    if (lstExhibitionYearDeleteError != null && lstExhibitionYearDeleteError.Count > 0 || lstExhibitionYearADDError != null && lstExhibitionYearADDError.Count > 0 || lstExhibitionYearEditError != null && lstExhibitionYearEditError.Count > 0)
                    {
                        dtError.Columns.Add("ExhibitionYearFrom", typeof(int?));
                        dtError.Columns.Add("ExhibitionYearTo", typeof(int?));
                        lstGridModel.Add(new GridModel { field = "exhibitionYearFrom", title = "Exhibition Year From", width = 100, filterable = true, format = "{0:d}", filter = "numeric" });
                        lstGridModel.Add(new GridModel { field = "exhibitionYearTo", title = "Exhibition Year To", width = 150, filterable = true, format = "{0:d}", filter = "numeric" });
                        if (lstExhibitionYearDeleteError != null)
                            lstExhibitionYearDeleteError.ForEach(d => { dtError.Rows.Add(d.Message, d.ExhibitionYearFrom, d.ExhibitionYearTo); });
                        if (lstExhibitionYearADDError != null)
                            lstExhibitionYearADDError.ForEach(d => { dtError.Rows.Add(d.Message, d.ExhibitionYearFrom, d.ExhibitionYearTo); });
                        if (lstExhibitionYearEditError != null)
                            lstExhibitionYearEditError.ForEach(d => { dtError.Rows.Add(d.Message, d.ExhibitionYearFrom, d.ExhibitionYearTo); });
                    }
                    if (lstSubscriberFactorDeleteError != null && lstSubscriberFactorDeleteError.Count > 0 || lstSubscriberFactorAddError != null && lstSubscriberFactorAddError.Count > 0 || lstSubscriberFactorEditError != null && lstSubscriberFactorEditError.Count > 0)
                    {
                        dtError.Columns.Add("DomSubscribersFrom", typeof(int?));
                        dtError.Columns.Add("DomSubscribersTo", typeof(int?));
                        lstGridModel.Add(new GridModel { field = "domSubscribersFrom", title = "Dom Subscribers From", width = 200, filterable = true, format = "{0:d}", filter = "numeric" });
                        lstGridModel.Add(new GridModel { field = "domSubscribersTo", title = "Dom Subscribers To", width = 200, filterable = true, format = "{0:d}", filter = "numeric" });
                        if (lstSubscriberFactorDeleteError != null)
                            lstSubscriberFactorDeleteError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["DomSubscribersFrom"] = d.DomSubscribersFrom; dr["DomSubscribersTo"] = d.DomSubscribersTo; dtError.Rows.Add(dr); });
                        if (lstSubscriberFactorAddError != null)
                            lstSubscriberFactorAddError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["DomSubscribersFrom"] = d.DomSubscribersFrom; dr["DomSubscribersTo"] = d.DomSubscribersTo; dtError.Rows.Add(dr); });
                        if (lstSubscriberFactorEditError != null)
                            lstSubscriberFactorEditError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["DomSubscribersFrom"] = d.DomSubscribersFrom; dr["DomSubscribersTo"] = d.DomSubscribersTo; dtError.Rows.Add(dr); });
                    }
                    if (lstTalentCeilingDeleteError != null && lstTalentCeilingDeleteError.Count > 0 || lstTalentCeilingAddError != null && lstTalentCeilingAddError.Count > 0 || lstTalentCeilingEditError != null && lstTalentCeilingEditError.Count > 0)
                    {
                        dtError.Columns.Add("ProductLength", typeof(string));
                        dtError.Columns.Add("CeilingAmount", typeof(decimal?));
                        lstGridModel.Add(new GridModel { field = "productLength", title = "Product Length", width = 100, filterable = true });
                        lstGridModel.Add(new GridModel { field = "ceilingAmount", title = "Ceiling Amount", width = 150, filterable = true, format = "{0:n2}", filter = "numeric", alignment = "text-right" });
                        if (lstTalentCeilingDeleteError != null)
                            lstTalentCeilingDeleteError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["ProductLength"] = d.ProductLength; dr["CeilingAmount"] = d.CeilingAmount; dtError.Rows.Add(dr); });
                        if (lstTalentCeilingAddError != null)
                            lstTalentCeilingAddError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["ProductLength"] = d.ProductLength; dr["CeilingAmount"] = d.CeilingAmount; dtError.Rows.Add(dr); });
                        if (lstTalentCeilingEditError != null)
                            lstTalentCeilingEditError.ForEach(d => { DataRow dr = dtError.NewRow(); dr["Message"] = d.Message; dr["ProductLength"] = d.ProductLength; dr["CeilingAmount"] = d.CeilingAmount; dtError.Rows.Add(dr); });
                    }
                    if (dtError.Rows.Count > 0)
                        message.OutParam = new { GridModel = lstGridModel, Data = dtError };
                    #endregion
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(RulesGuildObligationModelEntity entity, char action)
        {
            object objparams = new object();
            if (entity.Mode == "Detail" || action == BusinessUtilities.Delete)
            {
                objparams = new
                {
                    @Pcontract_market_id = entity.ContractMarketId,
                    @Pcontract_version_id = entity.ContractVersionId,
                    @Pmedia_type_cd = entity.MediaTypeCode,
                    @Pmarket_matrix_id = entity.DependentDetailEntity.DetailEntity.MarketMatrixId,
                    @Pcalc_type_cd = entity.DependentDetailEntity.DetailEntity.CalcTypeCode.ToDatabaseValue(),
                    @Pformula_cd = entity.DependentDetailEntity.DetailEntity.FormulaCode.Split('~')[0].ToDatabaseValue(),
                    @Pproduct_item_id = entity.DependentDetailEntity.DetailEntity.ProductItemId,
                    @Ppension_ind = entity.DependentDetailEntity.DetailEntity.PensionIndicator == true ? 1 : 0,
                    @Pinclusive_ind = entity.DependentDetailEntity.DetailEntity.InclusiveIndicator == true ? 1 : 0,
                    @Pagg_mkt_ind = entity.DependentDetailEntity.DetailEntity.AggMktIndicator == true ? 1 : 0,
                    @Pshow_type_cd = entity.ShowTypeCode,
                    @Pdramatic_ind = entity.DependentDetailEntity.DetailEntity.DramaticIndicator == true ? 1 : 0,
                    @Pdefault_ind = entity.DependentDetailEntity.DetailEntity.DefaultIndicator == true ? 1 : 0,
                    @Pmarket_comment = entity.DependentDetailEntity.DetailEntity.MarketComment.ToDatabaseValue(),
                    @PAction = action,
                    @Pgross_receipts_outright_pct = entity.DependentDetailEntity.DetailEntity.GrossReceiptsOutRightPCT,
                    @Ppct_appl_to_overage = entity.DependentDetailEntity.DetailEntity.PCTApplToOverage,
                    @Ponehour_ceiling_pct = entity.DependentDetailEntity.DetailEntity.OneHourCeilingPCT,
                    @Ponehour_floor_pct = entity.DependentDetailEntity.DetailEntity.OneHourFloorPCT,
                    @Ponehour_denominator_amt = entity.DependentDetailEntity.DetailEntity.OneHourDenominatorAmt,
                    @Plongform_ceiling_pct = entity.DependentDetailEntity.DetailEntity.LongformCeilingPCT,
                    @Plongform_floor_pct = entity.DependentDetailEntity.DetailEntity.LongformFloorPCT,
                    @Plongform_denominator_amt = entity.DependentDetailEntity.DetailEntity.LongformDenominatorAmt,
                    @Ple30_denominator = entity.DependentDetailEntity.DetailEntity.Le30Denominator,
                    @Pgt30_denominator = entity.DependentDetailEntity.DetailEntity.Gt30Denominator,
                    @Prun_plateau = entity.DependentDetailEntity.DetailEntity.RunPlateau,
                    @Pyears_after_air_dt = entity.DependentDetailEntity.DetailEntity.YearsAfterAirDate,
                    @Pdeductible_unit_nbr = entity.DependentDetailEntity.DetailEntity.DeductibleUnitNumber,
                    @Pdeductible_run_nbr = entity.DependentDetailEntity.DetailEntity.DeductibleRunNumber,
                    @Poff_camera_announcer_pct = entity.DependentDetailEntity.DetailEntity.OffCameraAnnouncerPCT,
                    @Punit_plateau = entity.DependentDetailEntity.DetailEntity.UnitPlateau,
                    @Pobligation_pct = entity.DependentDetailEntity.DetailEntity.ObligationPCT,
                    @Phitchcock_pct_of_appl_min = entity.DependentDetailEntity.DetailEntity.HitchcockPCTOfApplMin,
                    @Psubscriber_rate_1 = entity.DependentDetailEntity.DetailEntity.SubscriberRate1,
                    @Psubscriber_rate_2 = entity.DependentDetailEntity.DetailEntity.SubscriberRate2,
                    @Psubscriber_rate_3 = entity.DependentDetailEntity.DetailEntity.SubscriberRate3,
                    @Psubscriber_rate_4 = entity.DependentDetailEntity.DetailEntity.SubscriberRate4,
                    @Pplateau_pct_high = entity.DependentDetailEntity.DetailEntity.PlateauPCThigh,
                    @Pplateau_pct_low = entity.DependentDetailEntity.DetailEntity.PlateauPCTlow,
                    @Pterr_template_id = entity.DependentDetailEntity.DetailEntity.TerrTemplateId,
                    @Prevenue_item_id = entity.DependentDetailEntity.DetailEntity.RevenueItemId,
                    @Pdramatic_pct = entity.DependentDetailEntity.DetailEntity.DramaticPCT,
                    @Pnon_dramatic_pct = entity.DependentDetailEntity.DetailEntity.NondramaticPCT,
                    @Pthreshold_run_nbr = entity.DependentDetailEntity.DetailEntity.ThresholdRunNumber,
                    @Pthreshold_episode_nbr = entity.DependentDetailEntity.DetailEntity.ThresholdEpisodeNumber,
                    @Poff_camera_talent_role_id = entity.DependentDetailEntity.DetailEntity.OffCameraTalentRoleId,
                    @Psubscriber_count = entity.DependentDetailEntity.DetailEntity.SubscriberCount,
                    @Pdiscount_over_sub_cnt = entity.DependentDetailEntity.DetailEntity.DiscountOverSubcnt,
                    @Pdiscount_under_sub_cnt = entity.DependentDetailEntity.DetailEntity.DiscountUnderSubcnt,
                    @Prevenue_pct = entity.DependentDetailEntity.DetailEntity.RevenuePCT,
                    @Phigh_budget_amt = entity.DependentDetailEntity.DetailEntity.HighBudgetAmt,
                    @Pproduct_length_threshold = entity.DependentDetailEntity.DetailEntity.ProductLengthThreshold,
                    @Pdeductible_bf_item_id = entity.DependentDetailEntity.DetailEntity.DeductiblEBFItemId,
                    @Papproved_ind = entity.DependentDetailEntity.DetailEntity.ApprovedIndicator == true ? 1 : 0
                };
            }
            else if (entity.Mode == "Copy")
            {
                objparams = new
                {
                    @pcontract_version_id = entity.ContractVersionId,
                    @pfrom_mfm_cd = entity.CopyEntity.MFMCodeFrom.ToDatabaseValue(),
                    @pfrom_media_type_cd = entity.CopyEntity.MediaTypeCodeFrom,
                    @pfrom_r2m_group_cd = entity.CopyEntity.R2MGroupCodeFrom.ToDatabaseValue(),
                    @pto_mfm_cd = entity.CopyEntity.MFMCodeTo.ToDatabaseValue(),
                    @pto_media_type_cd = entity.CopyEntity.MediaTypeCodeTo,
                    @pto_r2m_group_cd = entity.CopyEntity.R2MGroupCodeTo.ToDatabaseValue()
                };
            }
            else
            {
                if (entity.Mode == "RES26")
                    objparams = new { @pcontract_market_id = entity.ContractMarketId, @pterr_template_id = entity.TerrTemplateId, @pmin_rows_str = entity.RowString.ToDatabaseValue() };
                else
                    objparams = new { @pcontract_market_id = entity.ContractMarketId, @pmin_rows_str = entity.RowString.ToDatabaseValue() };
            }
            return objparams;
        }
    }
}