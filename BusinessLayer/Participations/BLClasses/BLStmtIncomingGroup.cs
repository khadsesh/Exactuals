using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLStmtIncomingGroup : IBLStmtIncomingGroup
    {
        private readonly IStmtIncomingGroupRepository _StmtIncomingGroupRepo;
        private readonly IStmtIncomingGroupDetailRepository _StmtIncomingGroupDetailRepo;
        private readonly IStmtIncomingGroupAUDRepository _StmtIncomingGroupAUDRepo;

        public BLStmtIncomingGroup(IStmtIncomingGroupRepository StmtIncomingGroupRepo, IStmtIncomingGroupDetailRepository StmtIncomingGroupDetailRepo, IStmtIncomingGroupAUDRepository StmtIncomingGroupAUDRepo)
        {
            _StmtIncomingGroupRepo = StmtIncomingGroupRepo;
            _StmtIncomingGroupDetailRepo = StmtIncomingGroupDetailRepo;
            _StmtIncomingGroupAUDRepo = StmtIncomingGroupAUDRepo;
        }

        public List<StmtIncomingGroupGridModel> GetRecordList(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message)
        {
            return _StmtIncomingGroupRepo.GetSPData(new
            {
                @Ppart_group_type_cd = searchContext.GroupTypeSearchCd,
                @Pgroup_id = searchContext.GroupSearchId,
                @Pissuer_stk_role_id = searchContext.IssuerStkRoleSearchId,
                @Pfinancial_status_cd = searchContext.FinancialStatusSearchCd,
                @Pparticipant_stk_role_id = searchContext.ParticipantStkRoleSearchId
            }, message).EntityList;
        }

        public StmtIncomingGroupDetailEntity GetRecordDetail(StmtIncomingGroupDetailEntity searchContext, ExceptionMessage message)
        {
            StmtIncomingGroupDetailEntity ModelData = new StmtIncomingGroupDetailEntity();
            MainViewModel<StmtIncomingGroupDetailEntity> StmtIncomingGroupDetailEntity = _StmtIncomingGroupDetailRepo.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId
            }, message);
            ModelData = StmtIncomingGroupDetailEntity.EntityList != null ? StmtIncomingGroupDetailEntity.EntityList.FirstOrDefault() : null;
            return ModelData;
        }

        public void Add(StmtIncomingGroupDetailEntity newEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(newEntity, BusinessUtilities.Add);
            _StmtIncomingGroupAUDRepo.SaveUpdateDeleteSPData(objparams, message);
        }

        public StmtIncomingGroupDetailEntity Update(StmtIncomingGroupDetailEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _StmtIncomingGroupAUDRepo.SaveUpdateDeleteSPData(objparams, message).Entity;
        }

        public StmtIncomingGroupDetailEntity Delete(StmtIncomingGroupDetailEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _StmtIncomingGroupAUDRepo.SaveUpdateDeleteSPData(objparams, message).Entity;
        }

        private object SetSaveUpdateParams(StmtIncomingGroupDetailEntity newEntity, char v)
        {
            object objparams = new
            {
                @Pcontract_id = newEntity.ContractId,
                @Pgroup_id = newEntity.GroupId,
                @Pcontract_desc = newEntity.ContractDesc,
                @Peff_dt = newEntity.EffectiveDate,
                @Pexp_dt = newEntity.ExpirationDate,
                @Ppart_group_type_cd = newEntity.GroupTypeCd,
                @Pissuer_stk_role_id = newEntity.IssuerStkRoleId,
                @Pproduct_id = newEntity.ProductId,
                @Ppart_dept_cd = newEntity.PartDeptCd,
                @Pabstract_url = newEntity.AbstractUrl,
                @Pshare_pct = newEntity.SharePct,
                @Panalyst_userid = newEntity.AnalystUserid,
                @Previewer_userid = newEntity.ReviewerUserid,
                @Pfinancial_status_cd = newEntity.FinancialStatusCd,
                @Pfirst_pymt_day_dt = newEntity.FirstPymtDate,
                @Pstmt_freq_cd = newEntity.StmtFreqCd,
                @Pdays_before_penalty = newEntity.DaysBeforePenalty,
                @Pparticipant_stk_role_id = newEntity.ParticipantStkRoleId,
                @Paction = v
            };
            return objparams;
        }

    }

    public class BLStmtIncomingGroupPymt : IBLStmtIncomingGroupPymt
    {
        private readonly IStmtIncomingGroupPymtListRepository _StmtIncomingGroupPymtListRepository;
        private readonly IStmtIncomingGroupPymtDetailRepository _StmtIncomingGroupPymtDetailRepository;
        private readonly IStmtIncomingGroupPymtAUDRepository _StmtIncomingGroupPymtAUDRepository;

        public BLStmtIncomingGroupPymt(IStmtIncomingGroupPymtListRepository StmtIncomingGroupPymtListRepository, IStmtIncomingGroupPymtDetailRepository StmtIncomingGroupPymtDetailRepository, IStmtIncomingGroupPymtAUDRepository StmtIncomingGroupPymtAUDRepository)
        {
            _StmtIncomingGroupPymtListRepository = StmtIncomingGroupPymtListRepository;
            _StmtIncomingGroupPymtDetailRepository = StmtIncomingGroupPymtDetailRepository;
            _StmtIncomingGroupPymtAUDRepository = StmtIncomingGroupPymtAUDRepository;
        }

        public List<StmtIncomingGroupPymtGridModel> GetRecordList(StmtIncomingGroupPymtDetailEntity searchContext, ExceptionMessage message)
        {
            return _StmtIncomingGroupPymtListRepository.GetSPData(new
            {
                @Pcontract_id = searchContext.ContractId,
                @Ppart_group_type_cd = searchContext.GroupTypeCd,
                @Pgroup_id = searchContext.GroupId,
                @Pissuer_stk_role_id = searchContext.IssuerStkRoleId,
                @Pfinancial_status_cd = searchContext.FinancialStatusCd,
                @Pparticipant_stk_role_id = searchContext.ParticipantStkRoleId,
                @Pperiod_end_dt = searchContext.PeriodEndDate,
                @Preceived_dt_from = searchContext.ReceivedDateFrom,
                @Preceived_dt_to = searchContext.ReceivedDateTo
            }, message).EntityList;
        }

        public StmtIncomingGroupPymtDetailEntity GetRecordDetail(StmtIncomingGroupPymtDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<StmtIncomingGroupPymtDetailEntity> ModelData = _StmtIncomingGroupPymtDetailRepository.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Pday_id = searchContext.DayId }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public StmtIncomingGroupPymtDetailEntity Update(StmtIncomingGroupPymtDetailEntity entity, ExceptionMessage message)
        {
            return _StmtIncomingGroupPymtAUDRepository.SaveUpdateDeleteSPData(new
            {
                @Pcontract_id = entity.ContractId,
                @Pday_id = entity.DayId,
                @Pcalled_from = entity.CalledFrom,
                @Ppage_opened_by = entity.PageOpenedBy,
                @Ppymt_amt = entity.PymtAmount,
                @Pdelivery_method_cd = entity.DeliveryMethodCode,
                @Preceived_dt = entity.ReceivedDate,
                @Pcheck_nbr = entity.CheckNumber,
                @Pcredit_ind = entity.CreditInd ? 1 : 0,
                @Paction = BusinessUtilities.Edit
            }, false, message).Entity;
        }
    }

    public class BLStmtIncomingGroupFreq : IBLStmtIncomingGroupFreq
    {
        private readonly IStmtIncomingGroupFreqListRepository _StmtIncomingFreqListRepo;
        private readonly IStmtIncomingGroupFreqDetailRepository _StmtIncomingFreqDetailRepo;
        private readonly IStmtIncomingGroupFreqAUDRepository _StmtIncomingFreqAUDRepo;

        public BLStmtIncomingGroupFreq(IStmtIncomingGroupFreqListRepository StmtIncomingFreqListRepo, IStmtIncomingGroupFreqDetailRepository StmtIncomingFreqDetailRepo, IStmtIncomingGroupFreqAUDRepository StmtIncomingFreqAUDRepo)
        {
            _StmtIncomingFreqListRepo = StmtIncomingFreqListRepo;
            _StmtIncomingFreqDetailRepo = StmtIncomingFreqDetailRepo;
            _StmtIncomingFreqAUDRepo = StmtIncomingFreqAUDRepo;
        }

        public List<StmtIncomingGroupFreqGridModel> GetRecordList(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message)
        {
            return _StmtIncomingFreqListRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId }, message).EntityList;
        }

        public StmtIncomingGroupFreqDetailEntity GetRecordDetail(StmtIncomingGroupFreqDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<StmtIncomingGroupFreqDetailEntity> ModelData = _StmtIncomingFreqDetailRepo.GetSPData(new { @Pcontract_id = searchContext.ContractId, @Pday_id = searchContext.DayId }, false, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public StmtIncomingGroupFreqDetailEntity Update(StmtIncomingGroupFreqDetailEntity entity, ExceptionMessage message)
        {
            return _StmtIncomingFreqAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Pcontract_nbr = entity.ContractId,
                @Pfreq_cd = entity.StmtFrequencyCode,
                @Pday_dt = entity.PeriodEndDate,
                @Pnbr = entity.NbrOfPeriods,
                @Pfreq_cd_old = entity.StmtFrequencyOld,
                @Paction = BusinessUtilities.Edit
            }, false, message).Entity;
        }
    }
}