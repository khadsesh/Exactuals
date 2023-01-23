using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLProcessPymt : IBLProcessPymt
    {
        private readonly IProcessPymtListRepository _ProcessPymtListRepo;
        private readonly IProcessPymtDetailRepository _ProcessPymtDetailListRepo;
        private readonly IProcessPymtStatusRepository _ProcessPymtStatusRepo;
        private readonly IProcessPymtRereleaseRepository _ProcessPymtRereleaseRepo;
        private readonly IProcessPymtAdjReleaseRepository _ProcessPymtAdjReleaseRepo;
        private readonly IProcessPymtHoldUnholdStatusRepository _ProcessPymtHoldUnholdStatusRepo;
        private readonly IProcessPymtHoldRepository _ProcessPymtHoldRepo;
        private readonly IProcessPymtUnholdRepository _ProcessPymtUnholdRepo;
        private readonly ISetupTalentLookUpHoldRepository _SetupTalentLookUpHoldRepo;
        private readonly ISetupTalentLookUpUnholdRepository _SetupTalentLookUpUnholdRepo;

        public BLProcessPymt(IProcessPymtListRepository ProcessPymtListRepo, IProcessPymtDetailRepository ProcessPymtDetailListRepo, IProcessPymtStatusRepository ProcessPymtStatusRepo,
            IProcessPymtRereleaseRepository ProcessPymtRereleaseRepo, IProcessPymtAdjReleaseRepository ProcessPymtAdjReleaseRepo, IProcessPymtHoldUnholdStatusRepository ProcessPymtHoldUnholdStatusRepo,
            IProcessPymtHoldRepository ProcessPymtHoldRepo, IProcessPymtUnholdRepository ProcessPymtUnholdRepo, ISetupTalentLookUpHoldRepository SetupTalentLookUpHoldRepo, ISetupTalentLookUpUnholdRepository SetupTalentLookUpUnholdRepo)
        {
            _ProcessPymtListRepo = ProcessPymtListRepo;
            _ProcessPymtDetailListRepo = ProcessPymtDetailListRepo;
            _ProcessPymtStatusRepo = ProcessPymtStatusRepo;
            _ProcessPymtRereleaseRepo = ProcessPymtRereleaseRepo;
            _ProcessPymtAdjReleaseRepo = ProcessPymtAdjReleaseRepo;
            _ProcessPymtHoldUnholdStatusRepo = ProcessPymtHoldUnholdStatusRepo;
            _ProcessPymtHoldRepo = ProcessPymtHoldRepo;
            _ProcessPymtUnholdRepo = ProcessPymtUnholdRepo;
            _SetupTalentLookUpHoldRepo = SetupTalentLookUpHoldRepo;
            _SetupTalentLookUpUnholdRepo = SetupTalentLookUpUnholdRepo;
        }

        public List<ProcessPymtGridModel> GetRecordList(ProcessPymtEntity searchContext, ExceptionMessage message)
        {
            List<ProcessPymtGridModel> ModelData = _ProcessPymtListRepo.GetSPData(new
            {
                @Pcall_mode = "G",
                @Ppreparer_str = searchContext.Analyst,
                @Pstatus_str = searchContext.Status,
                @Pguild_str = searchContext.Guild,
                @Pr2m_group_cd_str = searchContext.R2MGroup,
                @Pdate_type = searchContext.DateType,
                @Pcalc_type_str = searchContext.CalcType,
                @Prpt_group_str = searchContext.ReportGroup,
                @Pdate_from = searchContext.FromDate,
                @Pdate_to = searchContext.ToDate,
                @Pproduct_id = DBNull.Value,
                @Pepisode_nbr = searchContext.EpisodeNumber,
                @Psearch_product_id = searchContext.ProductId,
                @Pstk_id = searchContext.StakeHolderId,
                @Pstk_role_id = searchContext.StakeHolderRoleId,
                @check_number = searchContext.CheckNumber,
                @Padjustments_only = searchContext.AdjustmentIndicator ? 1 : 0,
                @Pversion_id = searchContext.VersionId
            }, false, message).EntityList;
            ModelData.Where(rec => rec.TransactionId.ToString() != "" && (rec.PymtStatus.ToString() == BusinessUtilities.PymtWasHeld || rec.PymtStatus.ToString() == BusinessUtilities.BatchPickedPymtSent)).ToList().AsParallel().ForAll(item =>
            {
                _ProcessPymtStatusRepo.GetSPData(new { @tran_id = item.TransactionId }, new { @flag = item.PymtStatusFlag }, message);
                List<object> outParamList = (List<object>)message.OutParam;
                if (outParamList != null && outParamList.Count > 0 && outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString() == "Y")
                    item.PymtStatusFlag = "Y";
            });
            return ModelData;
        }

        public ProcessPymtEntity GetRecordDetail(ProcessPymtEntity searchContext, ExceptionMessage message)
        {
            ProcessPymtEntity ModelData = new ProcessPymtEntity();
            ModelData.ProcessPymtDetailGridModel = _ProcessPymtDetailListRepo.GetSPData(new { @Ptran_id = searchContext.TransactionId }, false, message, true).EntityList;
            return ModelData;
        }

        public ProcessPymtEntity UpdatePymtStatus(ProcessPymtEntity entity, ExceptionMessage message)
        {
            ProcessPymtEntity ModelData = new ProcessPymtEntity();
            MainViewModel<ProcessPymtRereleaseEntity> ProcessPymtRereleaseList = null;
            switch (entity.CalledFrom)
            {
                case "Rerelease":
                    ProcessPymtRereleaseList = _ProcessPymtRereleaseRepo.GetSPData(new { @Ptran_id = Convert.ToInt64(entity.TransactionIds), @Prelease_dt = entity.ReleaseDate }, message);
                    ModelData.ProcessPymtRereleaseList = ProcessPymtRereleaseList.EntityList;
                    break;
                case "Hold":
                    _ProcessPymtHoldUnholdStatusRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity), message);
                    if (message.Status)
                        ProcessPymtRereleaseList = _ProcessPymtHoldRepo.GetSPData(SetSaveUpdateParams(entity), message);
                    ModelData.ProcessPymtRereleaseList = ProcessPymtRereleaseList.EntityList;
                    break;
                case "Unhold":
                    _ProcessPymtHoldUnholdStatusRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(entity), message);
                    if (message.Status)
                        ProcessPymtRereleaseList = _ProcessPymtUnholdRepo.GetSPData(SetSaveUpdateParams(entity, "|"), message);
                    ModelData.ProcessPymtRereleaseList = ProcessPymtRereleaseList.EntityList;
                    break;
                case "AdjRelease":
                    ProcessPymtRereleaseList = _ProcessPymtAdjReleaseRepo.GetSPData(new { @padj_ids = entity.TransactionIds, @prelease_dt = entity.ReleaseDate, @pth_mode = "0" }, message);
                    ModelData.ProcessPymtRereleaseList = ProcessPymtRereleaseList.EntityList;
                    break;
                case "TalentLookupHold":
                    ProcessPymtRereleaseList = _SetupTalentLookUpHoldRepo.GetSPData(new { @Pstk_id = entity.StakeHolderId, @Ppayee_stk_id = entity.PayeeStakeHolderId, @Plegacy_id = DBNull.Value }, message);
                    break;
                case "TalentLookupUnhold":
                    ProcessPymtRereleaseList = _SetupTalentLookUpUnholdRepo.GetSPData(new { @Pstk_id = entity.StakeHolderId, @Ppayee_stk_id = entity.PayeeStakeHolderId, @Plegacy_id = DBNull.Value, @Prelease_dt = entity.ReleaseDate }, message);
                    ModelData.ProcessPymtRereleaseList = ProcessPymtRereleaseList.EntityList;
                    break;
                default:
                    return ModelData;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(ProcessPymtEntity entity, string seprator = "~")
        {
            string[] transactionIdLst = BusinessUtilities.SplitString(entity.TransactionIds, 8000, 25, "~");
            transactionIdLst = transactionIdLst.Select(Item => Item = Item.ToDatabaseValue()).ToArray();
            if (seprator == "|")
            {
                transactionIdLst = transactionIdLst.Select(Item => Item != null ? Item.Replace("~", "|") : Item).ToArray();
                return new
                {
                    @Prelease_dt = entity.ReleaseDate.ToDatabaseValue(),
                    @tran_str1 = transactionIdLst[0],
                    @tran_str2 = transactionIdLst[1],
                    @tran_str3 = transactionIdLst[2],
                    @tran_str4 = transactionIdLst[3],
                    @tran_str5 = transactionIdLst[4],
                    @tran_str6 = transactionIdLst[5],
                    @tran_str7 = transactionIdLst[6],
                    @tran_str8 = transactionIdLst[7],
                    @tran_str9 = transactionIdLst[8],
                    @tran_str10 = transactionIdLst[9],
                    @tran_str11 = transactionIdLst[10],
                    @tran_str12 = transactionIdLst[11],
                    @tran_str13 = transactionIdLst[12],
                    @tran_str14 = transactionIdLst[13],
                    @tran_str15 = transactionIdLst[14],
                    @tran_str16 = transactionIdLst[15],
                    @tran_str17 = transactionIdLst[16],
                    @tran_str18 = transactionIdLst[17],
                    @tran_str19 = transactionIdLst[18],
                    @tran_str20 = transactionIdLst[19],
                    @tran_str21 = transactionIdLst[20],
                    @tran_str22 = transactionIdLst[21],
                    @tran_str23 = transactionIdLst[22],
                    @tran_str24 = transactionIdLst[23],
                    @tran_str25 = transactionIdLst[24]
                };
            }
            else
                return new
                {
                    @tran_str1 = transactionIdLst[0],
                    @tran_str2 = transactionIdLst[1],
                    @tran_str3 = transactionIdLst[2],
                    @tran_str4 = transactionIdLst[3],
                    @tran_str5 = transactionIdLst[4],
                    @tran_str6 = transactionIdLst[5],
                    @tran_str7 = transactionIdLst[6],
                    @tran_str8 = transactionIdLst[7],
                    @tran_str9 = transactionIdLst[8],
                    @tran_str10 = transactionIdLst[9],
                    @tran_str11 = transactionIdLst[10],
                    @tran_str12 = transactionIdLst[11],
                    @tran_str13 = transactionIdLst[12],
                    @tran_str14 = transactionIdLst[13],
                    @tran_str15 = transactionIdLst[14],
                    @tran_str16 = transactionIdLst[15],
                    @tran_str17 = transactionIdLst[16],
                    @tran_str18 = transactionIdLst[17],
                    @tran_str19 = transactionIdLst[18],
                    @tran_str20 = transactionIdLst[19],
                    @tran_str21 = transactionIdLst[20],
                    @tran_str22 = transactionIdLst[21],
                    @tran_str23 = transactionIdLst[22],
                    @tran_str24 = transactionIdLst[23],
                    @tran_str25 = transactionIdLst[24]
                };
        }
    }
}