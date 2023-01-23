using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    [Route("api/[controller]")]
    public class StmtWizardAssignTemplatesController : PageController<StmtWizardAssignTemplatesEntity>
    {
        private readonly IBLStmtWizardAssignTemplates _BLLogicClass;

        public StmtWizardAssignTemplatesController(IBLStmtWizardAssignTemplates blLogicClass)
        {
            _BLLogicClass = blLogicClass;
        }

        protected override StmtWizardAssignTemplatesEntity GetRecordDetail(StmtWizardAssignTemplatesEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<StmtWizardAssignTemplatesEntity> GridSearch(StmtWizardAssignTemplatesEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override StmtWizardAssignTemplatesEntity InternalUpdateExistingDetails(StmtWizardAssignTemplatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StmtWizardAssignTemplatesEntity> GetCloneWizardId(StmtWizardAssignTemplatesEntity entity)
        {
            StmtWizardAssignTemplatesEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetCloneWizardId(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<StmtWizardAssignTemplatesEntity>(result, message);
        }

        [HttpPost("[action]")]
        public MainViewModel<StmtWizardAssignTemplatesEntity> UpdateStmtWizard([FromBody]StmtWizardAssignTemplatesEntity stmtWizardEntity)
        {
            StmtWizardAssignTemplatesEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.Update(stmtWizardEntity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<StmtWizardAssignTemplatesEntity>(result, message);
        }
    }

    public class StmtWizardGrossStmtTermsController : PageController<StmtWizardGrossStmtTermsEntity>
    {
        private readonly IBLStmtWizardGrossStmtTerms _BLLogicClass;
        private readonly IBLStmtWizardTVStmts _BLLogicClassStmtWizardTVStmts;

        public StmtWizardGrossStmtTermsController(IBLStmtWizardGrossStmtTerms blGrossStatementTerms, IBLStmtWizardTVStmts blStmtWizardTVStmts)
        {
            _BLLogicClass = blGrossStatementTerms;
            _BLLogicClassStmtWizardTVStmts = blStmtWizardTVStmts;
        }

        protected override List<StmtWizardGrossStmtTermsEntity> GridSearch(StmtWizardGrossStmtTermsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardGrossStmtTermsEntity GetRecordDetail(StmtWizardGrossStmtTermsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override StmtWizardGrossStmtTermsEntity InternalUpdateExistingDetails(StmtWizardGrossStmtTermsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StmtWizardTVStmtEntity> GetStmtWizardTVStmts(StmtWizardTVStmtEntity entity)
        {
            List<StmtWizardTVStmtEntity> result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClassStmtWizardTVStmts.GetStmtWizardTVStmts(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<StmtWizardTVStmtEntity>(result, message);
        }
    }

    [Route("api/[controller]")]
    public class StmtWizardNetStmtTermsController : PageController<StmtWizardNetStmtTermsEntity>
    {
        private readonly IBLStmtWizardNetStmtTerms _BLLogicClass;

        public StmtWizardNetStmtTermsController(IBLStmtWizardNetStmtTerms blNetStatementTerms, IBLStmtWizardAssignTemplates blStmtWizardAssignTemplates)
        {
            _BLLogicClass = blNetStatementTerms;
        }

        protected override StmtWizardNetStmtTermsEntity GetRecordDetail(StmtWizardNetStmtTermsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<StmtWizardNetStmtTermsEntity> GridSearch(StmtWizardNetStmtTermsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardNetStmtTermsEntity InternalUpdateExistingDetails(StmtWizardNetStmtTermsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    [Route("api/[controller]")]
    public class StmtWizardRoyaltyRateOverrideController : GridController<StmtWizardRoyaltyRateOverrideEntity, StmtWizardRoyaltyRateOverrideGridModel>
    {
        private readonly IBLStmtWizardRoyaltyRateOverride _BLLogicClass;

        public StmtWizardRoyaltyRateOverrideController(IBLStmtWizardRoyaltyRateOverride blRoyaltyRateOverride)
        {
            _BLLogicClass = blRoyaltyRateOverride;
        }
        protected override StmtWizardRoyaltyRateOverrideEntity GetRecordDetail(StmtWizardRoyaltyRateOverrideEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<StmtWizardRoyaltyRateOverrideGridModel> GridSearch(StmtWizardRoyaltyRateOverrideEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(StmtWizardRoyaltyRateOverrideEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override StmtWizardRoyaltyRateOverrideEntity InternalUpdateExistingDetails(StmtWizardRoyaltyRateOverrideEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(StmtWizardRoyaltyRateOverrideEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<RoyaltyRateWizardEntity> GetRoyaltyOverride(StmtWizardRoyaltyRateOverrideEntity entity)
        {
            RoyaltyRateWizardEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetRoyaltyOverride(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<RoyaltyRateWizardEntity>(result, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateRoyaltyOverride([FromBody]RoyaltyRateWizardEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateRoyaltyOverride(entity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StmtWizardRoyaltyRateOverrideEntity> GetTVRoyaltyOverrideTemplateId(StmtWizardRoyaltyRateOverrideEntity entity)
        {
            StmtWizardRoyaltyRateOverrideEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetTVRoyaltyOverrideTemplateId(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<StmtWizardRoyaltyRateOverrideEntity>(result, message);
        }
    }

    public class StmtWizardContractStmtController : PageController<StmtWizardContractStmtEntity>
    {
        private readonly IBLStmtWizardContractStmt _BLLogicClass;

        public StmtWizardContractStmtController(IBLStmtWizardContractStmt blBreakeven)
        {
            _BLLogicClass = blBreakeven;
        }

        protected override List<StmtWizardContractStmtEntity> GridSearch(StmtWizardContractStmtEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardContractStmtEntity GetRecordDetail(StmtWizardContractStmtEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override StmtWizardContractStmtEntity InternalUpdateExistingDetails(StmtWizardContractStmtEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    [Route("api/[controller]")]
    public class StmtWizardPartShareController : GridController<StmtWizardPartShareEntity, StmtWizardPartShareGridModel>
    {
        private readonly IBLStmtWizardPartShare _BLLogicClass;

        public StmtWizardPartShareController(IBLStmtWizardPartShare blBreakPartShare)
        {
            _BLLogicClass = blBreakPartShare;
        }

        protected override List<StmtWizardPartShareGridModel> GridSearch(StmtWizardPartShareEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardPartShareEntity GetRecordDetail(StmtWizardPartShareEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(StmtWizardPartShareEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override StmtWizardPartShareEntity InternalUpdateExistingDetails(StmtWizardPartShareEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(StmtWizardPartShareEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StmtWizardPartShareEntity> GetPresentationTemplate(StmtWizardPartShareEntity entity)
        {
            StmtWizardPartShareEntity result = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetPresentationTemplate(entity, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new MainViewModel<StmtWizardPartShareEntity>(result, message);
        }
    }

    public class StmtWizardBonusController : PageController<StmtWizardBonusEntity>
    {
        private readonly IBLStmtWizardBonus _BLLogicClass;

        public StmtWizardBonusController(IBLStmtWizardBonus blStmtWizardBreakBonus)
        {
            _BLLogicClass = blStmtWizardBreakBonus;
        }

        protected override List<StmtWizardBonusEntity> GridSearch(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
        protected override void InternalUpdateNewDetails(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(SearchContext, message);
        }
        protected override StmtWizardBonusEntity InternalUpdateExistingDetails(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }
        protected override void InternalDeleteDetailsById(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    public class StmtWizardBreakBonusController : PageController<StmtWizardBonusEntity>
    {
        private readonly IBLStmtWizardBreakBonus _BLLogicClass;

        public StmtWizardBreakBonusController(IBLStmtWizardBreakBonus blStmtWizardBreakBonus)
        {
            _BLLogicClass = blStmtWizardBreakBonus;
        }

        protected override List<StmtWizardBonusEntity> GridSearch(StmtWizardBonusEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override StmtWizardBonusEntity GetRecordDetail(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
        protected override void InternalUpdateNewDetails(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(SearchContext, message);
        }
        protected override StmtWizardBonusEntity InternalUpdateExistingDetails(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }
        protected override void InternalDeleteDetailsById(StmtWizardBonusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(SearchContext, message);
        }
    }

    [Route("api/[controller]")]
    public class StmtWizardFinalizeController : PageController<StmtWizardFinalizeEntity>
    {
        private readonly IBLStmtWizardFinalize _BLLogicClass;

        public StmtWizardFinalizeController(IBLStmtWizardFinalize blStmtWizardFinalize)
        {
            _BLLogicClass = blStmtWizardFinalize;
        }

        protected override List<StmtWizardFinalizeEntity> GridSearch(StmtWizardFinalizeEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardFinalizeEntity InternalUpdateExistingDetails(StmtWizardFinalizeEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Finalize(updatedEntity, message);
        }

        protected override StmtWizardFinalizeEntity GetRecordDetail(StmtWizardFinalizeEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }

    public class StmtWizardTVProductAssignController : PageController<StmtWizardTVProductAssignEntity>
    {
        private readonly IBLStmtWizardTVProductAssign _BLLogicClass;

        public StmtWizardTVProductAssignController(IBLStmtWizardTVProductAssign blStmtWizardTVProductAssign)
        {
            _BLLogicClass = blStmtWizardTVProductAssign;
        }

        protected override StmtWizardTVProductAssignEntity GetRecordDetail(StmtWizardTVProductAssignEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<StmtWizardTVProductAssignEntity> GridSearch(StmtWizardTVProductAssignEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetAssignUnassignList(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(StmtWizardTVProductAssignEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.UpdateAssignUnassignList(updatedEntity, message);
        }
    }

    public class StmtWizardContractStmtTvController : PageController<StmtWizardContractStmtEntityTV>
    {
        private readonly IBLStmtWizardTV _BLLogicClass;

        public StmtWizardContractStmtTvController(IBLStmtWizardTV bLStmtWizardTV)
        {
            _BLLogicClass = bLStmtWizardTV;
        }

        protected override List<StmtWizardContractStmtEntityTV> GridSearch(StmtWizardContractStmtEntityTV searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardContractStmtEntityTV GetRecordDetail(StmtWizardContractStmtEntityTV SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
        protected override StmtWizardContractStmtEntityTV InternalUpdateExistingDetails(StmtWizardContractStmtEntityTV updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

    }

    public class StmtWizardTvUpdatePercentController : PageController<StmtWizardTVUpdatePercentEntity>
    {
        private readonly IBLStmtWizardTVUpdatePercent _BLLogicClass;

        public StmtWizardTvUpdatePercentController(IBLStmtWizardTVUpdatePercent bLStmtWizardTVUpdatePercent)
        {
            _BLLogicClass = bLStmtWizardTVUpdatePercent;
        }

        protected override List<StmtWizardTVUpdatePercentEntity> GridSearch(StmtWizardTVUpdatePercentEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override StmtWizardTVUpdatePercentEntity GetRecordDetail(StmtWizardTVUpdatePercentEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override StmtWizardTVUpdatePercentEntity InternalUpdateExistingDetails(StmtWizardTVUpdatePercentEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

    }

    public class StmtWizardTVUpdateInterestController : PageController<StmtWizardTVUpdateInterestEntity>
    {
        private readonly IBLStmtWizardTVUpdateInterest _BLLogicClass;

        public StmtWizardTVUpdateInterestController(IBLStmtWizardTVUpdateInterest blStmtWizardTVUpdateInterest)
        {
            _BLLogicClass = blStmtWizardTVUpdateInterest;
        }

        protected override List<StmtWizardTVUpdateInterestEntity> GridSearch(StmtWizardTVUpdateInterestEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override StmtWizardTVUpdateInterestEntity GetRecordDetail(StmtWizardTVUpdateInterestEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }
       
        protected override StmtWizardTVUpdateInterestEntity InternalUpdateExistingDetails(StmtWizardTVUpdateInterestEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(SearchContext, message);
        }
    }
}