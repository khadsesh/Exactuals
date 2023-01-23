using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
namespace BusinessLayer.Participations.BLClasses
{
    public class BLAuditDSDrillDown : IBLAuditDSDrillDown
    {
        private readonly IAuditDSDrillDownHistoricalDateRepository _AuditDSDrillDownHistoricalDateRepo;
        private readonly IAuditDSDrillDownSubmitRepository _AuditDSDrillDownSubmitRepo;
        private readonly IAuditDSDrillDownListRepository _AuditDSDrillDownListRepo;
        private readonly IAuditDSDrillDownObligatedStmtDateRepository _AuditDSDrillDownObligatedStmtDateRepo;
        private readonly IAuditDSDrillDownMPMValidationRepository _AuditDSDrillDownMPMValidationRepo;

        public BLAuditDSDrillDown
            (IAuditDSDrillDownHistoricalDateRepository AuditDSDrillDownHistoricalDateRepo, IAuditDSDrillDownSubmitRepository AuditDSDrillDownSubmitRepo, IAuditDSDrillDownListRepository AuditDSDrillDownListRepo, IAuditDSDrillDownObligatedStmtDateRepository AuditDSDrillDownObligatedStmtDateRepo,
            IAuditDSDrillDownMPMValidationRepository AuditDSDrillDownMPMValidationRepo)
        {
            _AuditDSDrillDownHistoricalDateRepo = AuditDSDrillDownHistoricalDateRepo;
            _AuditDSDrillDownSubmitRepo = AuditDSDrillDownSubmitRepo;
            _AuditDSDrillDownListRepo = AuditDSDrillDownListRepo;
            _AuditDSDrillDownObligatedStmtDateRepo = AuditDSDrillDownObligatedStmtDateRepo;
            _AuditDSDrillDownMPMValidationRepo = AuditDSDrillDownMPMValidationRepo;
        }

        public List<AuditDSDrillDownEntity> GetRecordList(AuditDSDrillDownEntity searchContext, ExceptionMessage message)
        {
            return _AuditDSDrillDownListRepo.GetSPData(new { @group_id = searchContext.GroupId }, false, message).EntityList;
        }

        public AuditDSDrillDownEntity GetRecordDetail(AuditDSDrillDownEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Mode == "ValidateMPMNumber")
            {
                MainViewModel<AuditDSDrillDownEntity> ModelData = _AuditDSDrillDownMPMValidationRepo.GetSPData(new { @mpm_nbr = searchContext.MPMNumber }, false, message);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else if (searchContext.Mode == "HistoricalDate")
            {
                MainViewModel<AuditDSDrillDownEntity> ModelData = _AuditDSDrillDownHistoricalDateRepo.GetSPData(new { }, false, message);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<AuditDSDrillDownEntity> ModelData = _AuditDSDrillDownObligatedStmtDateRepo.GetSPData(new { @stmt_id = searchContext.StmtId, @day_id = searchContext.EndDayId }, false, message);
                return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
            }
        }

        public void SubmitRequest(AuditDSDrillDownEntity entity, ExceptionMessage message)
        {
            _AuditDSDrillDownSubmitRepo.SaveUpdateDeleteSPData(new
            {
                @group_id = entity.MPMNumber == null ? entity.GroupId : null,
                @begin_day_id = entity.BeginDayId,
                @end_day_id = entity.EndDayId,
                @submitted_by = entity.SystemUserId,
                @stmt_id = entity.MPMNumber == null ? entity.StmtId : null,
                @MPM_NBR = entity.MPMNumber
            }, false, message);
        }
    }
}