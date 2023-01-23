using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLDeliveryManager : IBLDeliveryManager
    {
        private readonly IDeliveryManagerListRepository _DeliveryManagerListRepo;
        private readonly IDeliveryManagerPymtAutocompleteRepository _DeliveryManagerPymtAutocompleteRepo;
        private readonly IPayeeSearchRepository _PayeeSearchRepo;
        private readonly IDeliveryManagerViewRepository _DeliveryManagerViewRepo;
        private readonly IDeliveryManagerHoldStmtRepository _DeliveryManagerHoldStmtRepo;
        private readonly IDeliveryManagerCancelStmtRepository _DeliveryManagerCancelStmtRepo;
        private readonly IDeliveryManagerReleaseStmtRepository _DeliveryManagerReleaseStmtRepo;
        private readonly IDeliveryManagerHoldPymtRepository _DeliveryManagerHoldPymtRepo;
        private readonly IDeliveryManagerUpdateDateRepository _DeliveryManagerUpdateDateRepo;

        public BLDeliveryManager(IDeliveryManagerListRepository DeliveryManagerListRepo, IDeliveryManagerPymtAutocompleteRepository DeliveryManagerPymtAutocompleteRepo,
            IPayeeSearchRepository PayeeSearchRepo, IDeliveryManagerViewRepository DeliveryManagerViewRepo,
            IDeliveryManagerHoldStmtRepository DeliveryManagerHoldStmtRepo, IDeliveryManagerCancelStmtRepository DeliveryManagerCancelStmtRepo, IDeliveryManagerReleaseStmtRepository DeliveryManagerReleaseStmtRepo,
            IDeliveryManagerHoldPymtRepository DeliveryManagerHoldPymtRepo, IDeliveryManagerUpdateDateRepository DeliveryManagerUpdateDateRepo)
        {
            _DeliveryManagerListRepo = DeliveryManagerListRepo;
            _DeliveryManagerPymtAutocompleteRepo = DeliveryManagerPymtAutocompleteRepo;
            _PayeeSearchRepo = PayeeSearchRepo;
            _DeliveryManagerViewRepo = DeliveryManagerViewRepo;
            _DeliveryManagerHoldStmtRepo = DeliveryManagerHoldStmtRepo;
            _DeliveryManagerReleaseStmtRepo = DeliveryManagerReleaseStmtRepo;
            _DeliveryManagerCancelStmtRepo = DeliveryManagerCancelStmtRepo;
            _DeliveryManagerHoldPymtRepo = DeliveryManagerHoldPymtRepo;
            _DeliveryManagerUpdateDateRepo = DeliveryManagerUpdateDateRepo;
        }

        public List<DeliveryManagerGridModel> GetRecordList(DeliveryManagerEntity searchContext, ExceptionMessage message)
        {
            List<DeliveryManagerGridModel> ModelData = new List<DeliveryManagerGridModel>();
            int countnbr = 0;
            switch (searchContext.ActionType)
            {
                case "PymtAutocomplete":
                    var dsData = _DeliveryManagerPymtAutocompleteRepo.GetSPDataSet(new { }, false, message);
                    DeliveryManagerGridModel objData = new DeliveryManagerGridModel();
                    objData.FormatDynamicData = new List<object>();
                    for (int i = 0; i < dsData.Entity.Tables.Count; i++)
                    {
                        objData.FormatDynamicData.Add(dsData.Entity.Tables[i]);
                    }
                    ModelData.Add(objData);
                    break;
                case "GridData":
                    { 
                    ModelData = _DeliveryManagerListRepo.GetSPData(new
                    {
                        @pcontract_group_id = searchContext.ContractGroupId,
                        @pday_id_start = searchContext.DayIdStart,
                        @pday_id_end = searchContext.DayIdEnd,
                        @pdue_dt_start = searchContext.DueDateStart,
                        @pdue_dt_end = searchContext.DueDateEnd,
                        @pemail_status_cd = searchContext.EmailStatusCode,
                        @payee_id = searchContext.PayeeId,
                        @pymt_dt_start = searchContext.PaymentDateStart,
                        @pymt_dt_ent = searchContext.PaymentDateEnd,
                        @amt_grt = searchContext.AmountGreat,
                        @amt_smll = searchContext.AmountSmall,
                        @pymt_status_cd = searchContext.PaymentStatusCode,
                        @Contact_Type_cd = searchContext.ContactTypeCode,
                        @Stmt_Delivery_Type_cd = searchContext.StmtDeliveryTypeCode,
                        @prow_count_limit = searchContext.RowCountLimit,
                        @pstmt_dt_start = searchContext.StmtDateStart,
                        @pstmt_dt_end = searchContext.StmtDateEnd
                    }, new { @count_nbr = 0 }, message).EntityList;
                    List<object> outParamList = (List<object>)message.OutParam;
                    if (outParamList != null && outParamList.Count > 0)
                       countnbr = Convert.ToInt32(outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]));
                    if (countnbr > searchContext.RowCountLimit)
                        {
                            message.Fail();
                            message.LastUserMessage = "The returned data is too large to display. Please try to narrow down the search criteria and try again.";
                        }
                    break;
                    }
                case "View":
                    ModelData.Add(new DeliveryManagerGridModel());
                    ModelData[0].DeliveryManagerViewEntity = _DeliveryManagerViewRepo.GetSPData(new { @esd_delivery_request_id = searchContext.ESDDeliveryRequestId, }, message).EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public List<PayeeSearchEntity> GetPayeeList(PayeeSearchEntity searchContext, ExceptionMessage message)
        {
            return _PayeeSearchRepo.GetSPData(new { }, message).EntityList.Where(m => m.PayeeName.ToString().ToLower().Contains((searchContext.PayeeName.Trim() ?? "").ToLower())).ToList();
        }

        public DeliveryManagerEntity Update(DeliveryManagerEntity updateEntity, ExceptionMessage message)
        {
            int errorCount = 0;
            DeliveryManagerEntity ModelData = new DeliveryManagerEntity();
            switch (updateEntity.ActionType)
            {
                case "HoldStmt":
                    for (int i = 0; i < updateEntity.DeliveryManagerUpdateEntity.Count; i++)
                    {
                        ModelData = _DeliveryManagerHoldStmtRepo.SaveUpdateDeleteSPData(new
                        {
                            @group_id = updateEntity.DeliveryManagerUpdateEntity[i].GroupId,
                            @payee_id = updateEntity.DeliveryManagerUpdateEntity[i].PayeeId,
                            @pday_id_end = updateEntity.DeliveryManagerUpdateEntity[i].DayIdEnd,
                            @pcomments = updateEntity.Comments
                        }, message).Entity;
                        if (message.Status == false)
                            errorCount++;
                    }
                    if (errorCount > 0)
                    {
                        message.UserMessages.Add("");
                        message.LastUserMessage = errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Statements failed to Hold";
                    }
                    break;
                case "ReleaseStmt":
                    for (int i = 0; i < updateEntity.DeliveryManagerUpdateEntity.Count; i++)
                    {
                        ModelData = _DeliveryManagerReleaseStmtRepo.SaveUpdateDeleteSPData(new
                        {
                            @group_id = updateEntity.DeliveryManagerUpdateEntity[i].GroupId,
                            @payee_id = updateEntity.DeliveryManagerUpdateEntity[i].PayeeId,
                            @pday_id_end = updateEntity.DeliveryManagerUpdateEntity[i].DayIdEnd,
                        }, message).Entity;
                        if (message.Status == false)
                            errorCount++;
                    }
                    if (errorCount > 0)
                    {
                        message.UserMessages.Add("");
                        message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Statements failed to Release");
                    }
                    break;
                case "CancelStmt":
                    for (int i = 0; i < updateEntity.DeliveryManagerUpdateEntity.Count; i++)
                    {
                        ModelData = _DeliveryManagerCancelStmtRepo.SaveUpdateDeleteSPData(new
                        {
                            @group_id = updateEntity.DeliveryManagerUpdateEntity[i].GroupId,
                            @payee_id = updateEntity.DeliveryManagerUpdateEntity[i].PayeeId,
                            @pday_id_end = updateEntity.DeliveryManagerUpdateEntity[i].DayIdEnd,
                            @pcomments = updateEntity.Comments
                        }, message).Entity;
                        if (message.Status == false)
                            errorCount++;
                    }
                    if (errorCount > 0)
                    {
                        message.UserMessages.Add("");
                        message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Statements failed to Cancel");

                    }
                    break;
                case "HoldPymt":
                    for (int i = 0; i < updateEntity.DeliveryManagerUpdateEntity.Count; i++)
                    {
                        ModelData = _DeliveryManagerHoldPymtRepo.SaveUpdateDeleteSPData(new
                        {
                            @TranID = updateEntity.DeliveryManagerUpdateEntity[i].TranId,
                            @PymtStatusCode = updateEntity.PaymentStatusCode,
                            @multi_product_ind = updateEntity.DeliveryManagerUpdateEntity[i].MultiProductIndicator,
                            @stmt_id = updateEntity.DeliveryManagerUpdateEntity[i].StmtId,
                            @dayid = updateEntity.DeliveryManagerUpdateEntity[i].DayId,
                            @payee_id = updateEntity.DeliveryManagerUpdateEntity[i].PayeeId
                        }, message).Entity;
                        if (message.Status == false)
                            errorCount++;
                    }
                    if (errorCount > 0)
                    {
                        message.UserMessages.Add("");
                        if (updateEntity.PaymentStatus == "PYMT HELD")
                            message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Payment failed to Hold");
                        if (updateEntity.PaymentStatus == "PYMT RELEASED")
                            message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Payment failed to Release");
                        if (updateEntity.PaymentStatus == "PYMT CANCELED")
                            message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Payment failed to Cancel");
                    }
                    break;
                case "UpdateDate":
                    for (int i = 0; i < updateEntity.DeliveryManagerUpdateEntity.Count; i++)
                    {
                        ModelData = _DeliveryManagerUpdateDateRepo.SaveUpdateDeleteSPData(new
                        {
                            @group_id = updateEntity.DeliveryManagerUpdateEntity[i].GroupId,
                            @day_id = updateEntity.DeliveryManagerUpdateEntity[i].DayId,
                            @payee_id = updateEntity.DeliveryManagerUpdateEntity[i].PayeeId,
                            @pemaildate = Convert.ToDateTime(updateEntity.DeliveryManagerUpdateEntity[i].EmailDate, CultureInfo.GetCultureInfo("en-US")).ToString("yyyy-MM-dd") + " 00:00:00",
                            @tran_id = updateEntity.DeliveryManagerUpdateEntity[i].TranId,
                            @pymtdate = updateEntity.DeliveryManagerUpdateEntity[i].PaymentDate,
                            @esd_delivery_request_id = updateEntity.DeliveryManagerUpdateEntity[i].ESDDeliveryRequestId,
                            @stmt_id = updateEntity.DeliveryManagerUpdateEntity[i].StmtId,
                            @pymt_status = updateEntity.DeliveryManagerUpdateEntity[i].PaymentStatus
                        }, message).Entity;
                        if (message.Status == false)
                            errorCount++;
                    }
                    if (errorCount > 0)
                    {
                        message.UserMessages.Add("");
                        message.LastUserMessage = (errorCount.ToString() + " out of " + updateEntity.DeliveryManagerUpdateEntity.Count().ToString() + " Delivery Date failed to be updated");
                    }
                    break;
                default:
                    break;
            }
            return ModelData;
        }
    }
}