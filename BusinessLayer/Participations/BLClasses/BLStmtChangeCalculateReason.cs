using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLStmtChangeCalculateReason : IBLStmtChangeCalculateReason
    {
        private readonly IStmtChangeCalculateReasonListRepository _StmtChangeCalculateReasonListRepo;
        private readonly IStmtChangeCalculateReasonAUDRepository _StmtChangeCalculateReasonAUDRepo;
        private readonly IStmtChangeCalculateReasonValidateContractGroupRepository _StmtChangeCalculateReasonValidateContractGroupRepository;
        private readonly IStmtChangeCalculateReasonRollbackContractGroupRepository _StmtChangeCalculateReasonRollbackContractGroupRepository;

        public BLStmtChangeCalculateReason(IStmtChangeCalculateReasonListRepository StmtChangeCalculateReasonListRepo, IStmtChangeCalculateReasonAUDRepository StmtChangeCalculateReasonAUDRepo, IStmtChangeCalculateReasonValidateContractGroupRepository StmtChangeCalculateReasonValidateContractGroupRepository, IStmtChangeCalculateReasonRollbackContractGroupRepository StmtChangeCalculateReasonRollbackContractGroupRepository)
        {
            _StmtChangeCalculateReasonListRepo = StmtChangeCalculateReasonListRepo;
            _StmtChangeCalculateReasonAUDRepo = StmtChangeCalculateReasonAUDRepo;
            _StmtChangeCalculateReasonValidateContractGroupRepository = StmtChangeCalculateReasonValidateContractGroupRepository;
            _StmtChangeCalculateReasonRollbackContractGroupRepository = StmtChangeCalculateReasonRollbackContractGroupRepository;
        }

        public List<StmtChangeCalculateReasonEntity> GetRecordList(StmtChangeCalculateReasonEntity searchContext, ExceptionMessage message)
        {
            return _StmtChangeCalculateReasonListRepo.GetSPData(new
            {
                @pcont_Grp_id = searchContext.GroupId,
                @from_day = searchContext.PeriodEndDateFormatted,
                @to_day = searchContext.PeriodEndDateFormatted
            }, true, message, true).EntityList;
        }

        public StmtChangeCalculateReasonEntity Update(StmtChangeCalculateReasonEntity updateEntity, ExceptionMessage message)
        {
            return _StmtChangeCalculateReasonAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(StmtChangeCalculateReasonEntity newEntity, char v)
        {
            return new
            {
                @PStr_Seq = newEntity.UpdateString,
                @Pday_dt = newEntity.PeriodEndDateFormatted,
                @Pcalc_reason_cd = newEntity.ReasonCodeValue,
                @Punfinalize_ind = newEntity.UnfinalizeIndicator
            };
        }

        public StmtChangeCalculateReasonValidateContractGroupEntity ValidateContractGroup(StmtChangeCalculateReasonValidateContractGroupEntity searchContext, ExceptionMessage message)
        {
            List<StmtChangeCalculateReasonValidateContractGroupEntity> entity = _StmtChangeCalculateReasonValidateContractGroupRepository.GetSPData(new
            {
                @group_id = searchContext.GroupId,
                @day_id = searchContext.PeriodEndDate,
            }, true, message, true).EntityList;

            return entity.FirstOrDefault();
        }

        public void RollbackContractGroup(StmtChangeCalculateReasonValidateContractGroupEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<StmtChangeCalculateReasonValidateContractGroupEntity> asrException = _StmtChangeCalculateReasonRollbackContractGroupRepository.SaveUpdateDeleteSPData(
            new
            {
                @group_id = updateEntity.GroupId,
                @day_id = updateEntity.PeriodEndDate,
                @rollback_comment = updateEntity.RollbackComment
            }
            , message);
        }

    }
}