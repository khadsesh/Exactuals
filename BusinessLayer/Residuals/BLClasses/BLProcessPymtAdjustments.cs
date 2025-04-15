using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLProcessPymtAdjustments : IBLProcessPymtAdjustments
    {
        private readonly IProcessPymtAdjustmentsListRepository _ProcessPymtAdjustmentsListRepo;
        private readonly IProcessPymtAdjustmentsDetailRepository _ProcessPymtAdjustmentsDetailRepo;
        private readonly IProcessPymtAdjustmentsR2MGrpVerificationRepository _ProcessPymtAdjustmentsR2MGroupVerificationRepo;
        private readonly IProcessPymtAdjustmentsAUDRepository _ProcessPymtAdjustmentsAUDRepo;
        private readonly IProcessPymtAdjustmentsPeriodRepository _ProcessPymtAdjustmentsPeriodRepo;
        public BLProcessPymtAdjustments(IProcessPymtAdjustmentsListRepository ProcessPymtAdjustmentsListRepo, IProcessPymtAdjustmentsDetailRepository ProcessPymtAdjustmentsDetailRepo,
            IProcessPymtAdjustmentsR2MGrpVerificationRepository ProcessPymtAdjustmentsR2MGrpVerificationRepo, IProcessPymtAdjustmentsAUDRepository ProcessPymtAdjustmentsAUDRepo,
            IProcessPymtAdjustmentsPeriodRepository ProcessPymtAdjustmentsPeriodRepo
            )
        {
            _ProcessPymtAdjustmentsListRepo = ProcessPymtAdjustmentsListRepo;
            _ProcessPymtAdjustmentsDetailRepo = ProcessPymtAdjustmentsDetailRepo;
            _ProcessPymtAdjustmentsR2MGroupVerificationRepo = ProcessPymtAdjustmentsR2MGrpVerificationRepo;
            _ProcessPymtAdjustmentsAUDRepo = ProcessPymtAdjustmentsAUDRepo;
            _ProcessPymtAdjustmentsPeriodRepo = ProcessPymtAdjustmentsPeriodRepo;
        }

        public List<ProcessPymtAdjustmentsGridModel> GetRecordList(ProcessPymtAdjustmentsEntity searchContext, ExceptionMessage message)
        {
            return _ProcessPymtAdjustmentsListRepo.GetSPData(new
            {
                @Preason_str = searchContext.ReasonString,
                @Pdate_type = searchContext.DateTypeValue = searchContext.DateTypeValue == "A" ? null : searchContext.DateTypeValue,
                @Pdate_from = searchContext.FromDateFormatted,
                @Pdate_to = searchContext.ToDateFormatted,
                @Pguild_str = searchContext.GuildString,
                @pr2m_str = searchContext.R2MString,
                @Pstk_id = searchContext.StakeholderId,
                @Pstk_role_id = searchContext.StakeholderRoleId,
                @Pepisode_nbr = searchContext.EpisodeNumber,
                @Pproduct_id = searchContext.ProductId,
                @Pstatus_str = searchContext.StatusString,
                @Prpt_group_str = searchContext.ReportGroupString,
                @Prun_nbr = searchContext.RunNumber,
                @Pversion_id = searchContext.VersionId
            }, false, message).EntityList;
        }

        public ProcessPymtAdjustmentsEntity GetRecordDetail(ProcessPymtAdjustmentsEntity searchContext, ExceptionMessage message)
        {
            ProcessPymtAdjustmentsEntity ModelData = new ProcessPymtAdjustmentsEntity();
            switch (searchContext.Mode)
            {
                case "Detail":
                    MainViewModel<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsDetailEntity = _ProcessPymtAdjustmentsDetailRepo.GetSPData(new
                    {
                        @Padj_id = searchContext.AdjustmentId,
                        @pth_mode = 0
                    }, false, message, true);
                    ModelData.ProcessPymtAdjustmentsDetailList = ProcessPymtAdjustmentsDetailEntity.EntityList;
                    break;
                case "GroupVerification":
                    MainViewModel<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsR2MGrpEntity = _ProcessPymtAdjustmentsR2MGroupVerificationRepo.GetSPData(new { @pmin_rows_str = searchContext.MinRowsString }, message);
                    ModelData.ProcessPymtAdjustmentsDetailList = ProcessPymtAdjustmentsR2MGrpEntity.EntityList;
                    break;
                case "GetPeriodEnd":
                    MainViewModel<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsPeriodEntity = _ProcessPymtAdjustmentsPeriodRepo.GetSPData(new { @pproduct_id = searchContext.ProductId, @ppic_nbr = DBNull.Value }, message);
                    ModelData.ProcessPymtAdjustmentsDetailList = ProcessPymtAdjustmentsPeriodEntity.EntityList;
                    break;
                default: break;
            }
            return ModelData;
        }

        public void Add(ProcessPymtAdjustmentsEntity addEntity, ExceptionMessage message)
        {
            _ProcessPymtAdjustmentsAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), false, message);
        }

        public ProcessPymtAdjustmentsEntity Delete(ProcessPymtAdjustmentsEntity deleteEntity, ExceptionMessage message)
        {
            ProcessPymtAdjustmentsEntity ModelData = new ProcessPymtAdjustmentsEntity();
            MainViewModel<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsPeriodAUDEntity = _ProcessPymtAdjustmentsAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), false, message);
            ModelData.ProcessPymtAdjustmentsDetailList = ProcessPymtAdjustmentsPeriodAUDEntity.EntityList;
            return ModelData;
        }

        public ProcessPymtAdjustmentsEntity Update(ProcessPymtAdjustmentsEntity updatedEntity, ExceptionMessage message)
        {
            ProcessPymtAdjustmentsEntity ModelData = new ProcessPymtAdjustmentsEntity();
            MainViewModel<ProcessPymtAdjustmentsDetailEntity> ProcessPymtAdjustmentsPeriodAUDEntity = _ProcessPymtAdjustmentsAUDRepo.SaveUpdateDeleteSPData(SetParams(updatedEntity, BusinessUtilities.Edit), false, message);
            ModelData.ProcessPymtAdjustmentsDetailList = ProcessPymtAdjustmentsPeriodAUDEntity.EntityList;
            return ModelData;
        }

        private object SetParams(ProcessPymtAdjustmentsEntity entity, char action)
        {
            return new
            {
                @padj_ids = entity.ProcessPymtAdjustmentsDetailEntity.AdjustmentId.ToString(),
                @pproduct_id = entity.ProcessPymtAdjustmentsDetailEntity.ProductIdDetail,
                @ptalent_mfm_id = entity.ProcessPymtAdjustmentsDetailEntity.TalentMfmId.ToDatabaseValue(),
                @ppayee_id = entity.ProcessPymtAdjustmentsDetailEntity.PayeeId,
                @preason_cd = entity.ProcessPymtAdjustmentsDetailEntity.ReasonCode,
                @pcomment = entity.ProcessPymtAdjustmentsDetailEntity.Comment.ToDatabaseValue(),
                @pday_id = entity.ProcessPymtAdjustmentsDetailEntity.DayId.ToDatabaseValue(),
                @prun_nbr = entity.ProcessPymtAdjustmentsDetailEntity.RunNumber,
                @pcreate_pymt_ind = entity.ProcessPymtAdjustmentsDetailEntity.CreatePymtInd == true ? 1:0,
                @papply_towards_pension_ind = entity.ProcessPymtAdjustmentsDetailEntity.ApplyTowardsPensionInd == true ? 1 : 0,
                @pinclude_in_paid_itd_ind = entity.ProcessPymtAdjustmentsDetailEntity.IncludeinPaidITDInd == true ? 1 : 0,
                @pmin_rows_str = entity.ProcessPymtAdjustmentsDetailEntity.MinRowsString.ToDatabaseValue(),
                @pall_in_cast = entity.ProcessPymtAdjustmentsDetailEntity.AllInCast == true ? 1 : 0,
                @pcontract_version_id = entity.ProcessPymtAdjustmentsDetailEntity.ContractVersionId,
                @pver_no = entity.ProcessPymtAdjustmentsDetailEntity.VersionId,
                @pth_mode = 0,
                @pno_tax_ind = entity.ProcessPymtAdjustmentsDetailEntity.NoTaxInd == true ? 1 : 0,
                @preporting_date = entity.ProcessPymtAdjustmentsDetailEntity.ReportDateFormatted.ToDatabaseValue(),
                @pext_case_no = entity.ProcessPymtAdjustmentsDetailEntity.ExtCaseNo,
                @paction = action
            };
        }
    }
}