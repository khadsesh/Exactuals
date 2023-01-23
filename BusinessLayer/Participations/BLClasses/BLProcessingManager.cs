using Aspose.Pdf;
using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    #region Processing Manager Queue  
    public class BLProMgrProcessingQueue : IBLProMgrProcessingQueue
    {
        private readonly IProMgrActionRepository _ProcessingManagerActionRepo;
        private readonly IProMgrUpdateProcessingOrderRepository _ProcessingManagerUpdateProcessingOrderRepo;
        private readonly IProMgrMaxProcessingOrderRepository _ProcessingManagerMaxProcessingOrderRepo;
        private readonly IProMgrQueueUpdateHoldStatusRepository _ProcessingManagerUpdateHoldStatusRepo;
        private readonly IProMgrQueueFilteredListRepository _ProcessingManagerFilteredQueueListRepo;
        private readonly IProMgrQueueBatchSubmissionRepository _ProcessingManagerBatchSubmissionRepo;
        private readonly IProMgrQueueListRepository _ProcessingManagerQueueListRepo;

        public BLProMgrProcessingQueue(IProMgrActionRepository ProcessingManagerActionRepo,
            IProMgrUpdateProcessingOrderRepository ProcessingManagerUpdateProcessingOrderRepo,
            IProMgrMaxProcessingOrderRepository ProcessingManagerMaxProcessingOrderRepo,
            IProMgrQueueUpdateHoldStatusRepository ProcessingManagerUpdateHoldStatusRepo,
            IProMgrQueueFilteredListRepository ProcessingManagerFilteredQueueListRepo,
            IProMgrQueueBatchSubmissionRepository ProcessingManagerBatchSubmissionRepo,
            IProMgrQueueListRepository ProcessingManagerQueueListRepo)
        {
            _ProcessingManagerActionRepo = ProcessingManagerActionRepo;
            _ProcessingManagerUpdateProcessingOrderRepo = ProcessingManagerUpdateProcessingOrderRepo;
            _ProcessingManagerMaxProcessingOrderRepo = ProcessingManagerMaxProcessingOrderRepo;
            _ProcessingManagerUpdateHoldStatusRepo = ProcessingManagerUpdateHoldStatusRepo;
            _ProcessingManagerFilteredQueueListRepo = ProcessingManagerFilteredQueueListRepo;
            _ProcessingManagerBatchSubmissionRepo = ProcessingManagerBatchSubmissionRepo;
            _ProcessingManagerQueueListRepo = ProcessingManagerQueueListRepo;
        }

        public List<ProMgrProcessingQueueEntity> GetRecordList(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.ContractGroup == null && searchContext.Period == null && searchContext.Status == null && searchContext.Manager == null)
            {
                return _ProcessingManagerQueueListRepo.GetSPData(new
                {
                }, message).EntityList;
            }
            else
            {

                return _ProcessingManagerFilteredQueueListRepo.GetSPData(new
                {
                    @ContractGroup = searchContext.ContractGroup,
                    @Status = searchContext.Status,
                    @Manager = searchContext.Manager,
                    @period = searchContext.Period?.ConvertStringToYYYYMMDD()
                }, message).EntityList;
            }
        }

        public ProMgrProcessingQueueEntity GetRecordDetail(ProMgrProcessingQueueEntity searchContext, ExceptionMessage message)
        {
            ProMgrProcessingQueueEntity ModelData = new ProMgrProcessingQueueEntity();
            switch (searchContext.ActionType)
            {
                case "Action":
                    MainViewModel<ProMgrProcessingQueueEntity> ActionEntity = _ProcessingManagerActionRepo.GetSPData(new { @queue_id = searchContext.QueueId, @queue_order = searchContext.QueueOrder, @action = searchContext.UpdateAction.Replace(" ", "") }, new { @dependant = searchContext.Dependant, @parent_con_grp = searchContext.ParentConGroup, @parent_proc_order = searchContext.ParentProcessingOrder }, message);
                    ModelData.ActionEntity = ActionEntity.EntityList != null ? ActionEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "StartStop":
                    MainViewModel<ProMgrProcessingQueueEntity> StartStopEntity = _ProcessingManagerBatchSubmissionRepo.GetSPData(new { @Status = searchContext.Status }, new { @current_status = searchContext.CurrentStatus }, message);
                    ModelData.StartStopEntity = StartStopEntity.EntityList != null ? StartStopEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "MaxOrder":
                    MainViewModel<ProMgrProcessingQueueEntity> MaxOrderEntity = _ProcessingManagerMaxProcessingOrderRepo.GetSPData(new { @queue_id = searchContext.QueueId }, false, message, true);
                    ModelData.MaxOrderEntity = MaxOrderEntity.EntityList != null ? MaxOrderEntity.EntityList.FirstOrDefault() : null;
                    break;
            }
            return ModelData;
        }

        public ProMgrProcessingQueueEntity Update(ProMgrProcessingQueueEntity updateEntity, ExceptionMessage message)
        {
            ProMgrProcessingQueueEntity ModelData = new ProMgrProcessingQueueEntity();
            switch (updateEntity.ActionType)
            {
                case "HoldStatus":
                    _ProcessingManagerUpdateHoldStatusRepo.GetSPData(new { @queue_id = updateEntity.QueueId, @Status = updateEntity.UpdateAction.Replace(" ", "") }, message);
                    if (message.Status)
                    {
                        if (updateEntity.UpdateAction.ToLower() == "hold")
                            message.LastUserMessage = "Contract Group Successfully set to HOLD";
                        else if (updateEntity.UpdateAction.ToLower() == "unhold")
                            message.LastUserMessage = "Contract Group Successfully set to UNHOLD";
                    }
                    break;
                case "ProcessingOrder":
                    _ProcessingManagerUpdateProcessingOrderRepo.GetSPData(new { @processing_order = updateEntity.ProcessingOrder, @queue_id = updateEntity.QueueId, @queue_order = updateEntity.QueueOrder, @action = updateEntity.UpdateAction.Replace(" ", "") }, message);
                    break;
                default:
                    break;
            }
            return ModelData;
        }
    }
    #endregion

    #region Processing Manager Queue History  
    public class BLProMgrProcessingQueueHist : IBLProMgrProcessingQueueHist
    {
        private readonly IProMgrQueueHistListRepository _QueueHistListRepo;
        private readonly IProMgrQueueFilteredHistListRepository _FilteredQueueHistListRepo;

        public BLProMgrProcessingQueueHist(IProMgrQueueHistListRepository QueueHistListRepo,
            IProMgrQueueFilteredHistListRepository FilteredQueueHistListRepo)
        {
            _QueueHistListRepo = QueueHistListRepo;
            _FilteredQueueHistListRepo = FilteredQueueHistListRepo;
        }


        public List<ProMgrProcessingQueueHistoryEntity> GetRecordList(ProMgrProcessingQueueHistoryEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.ContractGroup == null && searchContext.Period == null && searchContext.Status == null)
            {
                return _QueueHistListRepo.GetSPData(new
                {
                }, message).EntityList.Take(300).ToList();
            }
            else
            {
                return _FilteredQueueHistListRepo.GetSPData(new
                {
                    @ContractGroup = searchContext.ContractGroup,
                    @Status = searchContext.Status,
                    @period = searchContext.Period?.ConvertStringToYYYYMMDD()
                }, message).EntityList;
            }
        }
    }
    #endregion

    #region Contract Group Priority

    public class BLProMgrContractGroupPriority : IBLProMgrContractGroupPriority
    {
        private readonly IContractGroupPriorityListRepository _ContractGroupPriorityListRepo;
        private readonly IContractGroupPriorityFilteredListRepository _ContractGroupPriorityFilteredListRepo;
        private readonly IContractGroupPriorityUpdateRepository _ContractGroupPriorityUpdateRepo;

        public BLProMgrContractGroupPriority(IContractGroupPriorityListRepository ContractGroupPriorityListRepo,
                IContractGroupPriorityFilteredListRepository ContractGroupPriorityFilteredListRepo, IContractGroupPriorityUpdateRepository ContractGroupPriorityUpdateRepo)
        {
            _ContractGroupPriorityListRepo = ContractGroupPriorityListRepo;
            _ContractGroupPriorityFilteredListRepo = ContractGroupPriorityFilteredListRepo;
            _ContractGroupPriorityUpdateRepo = ContractGroupPriorityUpdateRepo;
        }

        public List<ContractGroupPriorityEntity> GetRecordList(ContractGroupPriorityEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Isfiltered)
                return _ContractGroupPriorityFilteredListRepo.GetSPData(new { @ContractGroup = searchContext.ContractGroup, @priority = searchContext.PriorityCodeSearch }, message).EntityList;
            else
                return _ContractGroupPriorityListRepo.GetSPData(new { }, message).EntityList;
        }


        public ContractGroupPriorityEntity Update(ContractGroupPriorityEntity updateEntity, ExceptionMessage message)
        {
            return _ContractGroupPriorityUpdateRepo.SaveUpdateDeleteSPData(new { @priority = updateEntity.PriorityCode, @group_priority_id = updateEntity.GroupPriorityId }, message).Entity;
        }
    }
    #endregion

    #region Blackout Windows    
    public class BLBlackoutWindows : IBLBlackoutWindows
    {
        private readonly IBlackoutListRepository _GetBlackoutListRepo;
        private readonly IBlackoutFilterListRepository _GetFilteredBlackoutListRepo;
        private readonly IBlackoutDetailRepository _BlackoutDetailRepo;
        private readonly IBlackoutDeleteRepository _DeleteBlackoutRecords;
        private readonly IBlackoutAddEditRepository _AddEditBlackoutRecords;

        public BLBlackoutWindows(IBlackoutListRepository GetBlackoutListRepo, IBlackoutFilterListRepository GetFilteredBlackoutListRepo, IBlackoutDetailRepository BlackoutDetailRepo,
            IBlackoutDeleteRepository DeleteBlackoutRecords, IBlackoutAddEditRepository AddEditBlackoutRecords)
        {
            _GetBlackoutListRepo = GetBlackoutListRepo;
            _GetFilteredBlackoutListRepo = GetFilteredBlackoutListRepo;
            _BlackoutDetailRepo = BlackoutDetailRepo;
            _DeleteBlackoutRecords = DeleteBlackoutRecords;
            _AddEditBlackoutRecords = AddEditBlackoutRecords;
        }

        public List<BlackoutWindowsGridModelEntity> GetRecordList(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message)
        {
            List<BlackoutWindowsGridModelEntity> ModelData;
            if (searchContext.Description == null && searchContext.RecurrType == null)
            {
                ModelData = _GetBlackoutListRepo.GetSPData(new { }, message).EntityList;
            }
            else
            {
                ModelData = _GetFilteredBlackoutListRepo.GetSPData(new
                {
                    @description = searchContext.Description,
                    @recurr_Type = searchContext.SelectedRecurrTypeData
                }, message).EntityList;
            }
            for (int i = 0; i < ModelData.Count; i++)
            {
                if (ModelData[i].RecurrType == "Daily" || ModelData[i].RecurrType == "Weekly" || ModelData[i].RecurrType == "Monthly" || ModelData[i].RecurrType == "Yearly")
                {
                    ModelData[i].StartWindow = (Convert.ToDateTime(ModelData[i].RecurRangeStartDateFormatted.ToString()).ToShortDateString()).ToString() + " " + ModelData[i].RecurStartTimeFormatted.ToString();
                    if (ModelData[i].RecurEndAfter || ModelData[i].RecurNoEndDate)
                        ModelData[i].EndWindow = "";
                    else
                        ModelData[i].EndWindow = (Convert.ToDateTime(ModelData[i].RecurRangeEndDateFormatted.ToString()).ToShortDateString()).ToString() + " " + ModelData[i].RecurEndTimeFormatted.ToString();
                }
                else
                {
                    ModelData[i].StartWindow = (Convert.ToDateTime(ModelData[i].StartWindow.ToString()).ToShortDateString()).ToString() + " " + (Convert.ToDateTime(ModelData[i].StartWindow).ToString("t")).ToString();
                    ModelData[i].EndWindow = (Convert.ToDateTime(ModelData[i].EndWindow.ToString()).ToShortDateString()).ToString() + " " + (Convert.ToDateTime(ModelData[i].EndWindow).ToString("t")).ToString();
                }
            }
            return ModelData;
        }

        public BlackoutWindowsDetailEntity Delete(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message)
        {
            return _DeleteBlackoutRecords.SaveUpdateDeleteSPData(new { @blackout_Id = searchContext.BlackoutId }, message).Entity;
        }

        public BlackoutWindowsDetailEntity GetRecordDetail(BlackoutWindowsDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<BlackoutWindowsDetailEntity> ModelData = _BlackoutDetailRepo.GetSPData(new { @blackout_id = searchContext.BlackoutId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(BlackoutWindowsDetailEntity addEntity, ExceptionMessage message)
        {
            _AddEditBlackoutRecords.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Insert), message);
        }

        public BlackoutWindowsDetailEntity Update(BlackoutWindowsDetailEntity updateEntity, ExceptionMessage message)
        {
            return _AddEditBlackoutRecords.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Update), message).Entity;
        }

        private object SetSaveUpdateParams(BlackoutWindowsDetailEntity searchContext, char action)
        {
            return new
            {
                @command = action,
                @description = searchContext.Description,
                @start_window = searchContext.StartWindow,
                @end_window = searchContext.EndWindow,
                @is_recur = searchContext.IsRecur ? "True" : "",
                @recurr_type = searchContext.RecurrType,
                @recur_range_start_date = searchContext.IsRecur ? searchContext.RecurRangeStartDateFormatted : "",
                @recur_range_end_date = searchContext.IsRecur ? searchContext.RecurRangeEndDateFormatted : "",
                @recur_start_time = searchContext.IsRecur ? searchContext.RecurStartTimeFormatted : "",
                @recur_end_time = searchContext.IsRecur ? searchContext.RecurEndTimeFormatted : "",
                @recur_with_end_date = searchContext.IsRecur ? (searchContext.RecurWithEndDate ? "1" : "0") : "",
                @recur_no_end_date = searchContext.IsRecur ? (searchContext.RecurNoEndDate ? "1" : "0") : "",
                @recur_end_after = searchContext.IsRecur ? (searchContext.RecurEndAfter ? "1" : "0") : "",
                @recur_end_after_occurences = searchContext.RecurEndAfter ? searchContext.RecurEndAfterOccurences == null ? "" : searchContext.RecurEndAfterOccurences.ToString() : "",
                @daily_recur_day = searchContext.RecurrType == "Daily" ? (searchContext.DailyRecurDay ? "1" : "0") : "",
                @daily_recur_every_number_of_days = searchContext.RecurrType == "Daily" ? (searchContext.DailyRecurDay ? (searchContext.DailyRecurEveryNumberOfDays == null ? "" : searchContext.DailyRecurEveryNumberOfDays.ToString()) : "") : "",
                @daily_every_weekday = searchContext.RecurrType == "Daily" ? (searchContext.DailyEveryWeekday ? "1" : "") : "",
                @daily_number_of_occurences = searchContext.DailyNumberOfOccurences == null ? "" : searchContext.DailyNumberOfOccurences,
                @weekly_recur_every_number_of_weeks = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurEveryNumberOfWeeks == null ? "" : searchContext.WeeklyRecurEveryNumberOfWeeks.ToString()) : "",
                @weekly_recur_sunday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurSunday ? "1" : "") : "",
                @weekly_recur_monday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurMonday ? "1" : "") : "",
                @weekly_recur_tuesday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurTuesday ? "1" : "") : "",
                @weekly_recur_wednesday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurWednesday ? "1" : "") : "",
                @weekly_recur_thursday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurThursday ? "1" : "") : "",
                @weekly_recur_friday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurFriday ? "1" : "") : "",
                @weekly_recur_saturday = searchContext.RecurrType == "Weekly" ? (searchContext.WeeklyRecurSaturday ? "1" : "") : "",
                @weekly_number_of_occurrences = searchContext.WeeklyNumberOfOccurrences == null ? "" : searchContext.WeeklyNumberOfOccurrences,
                @monthly_recur_day_of_every_month = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurThe ? "1" : "") : "",
                @monthly_recur_day_of_month = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurDay == "1" ? (searchContext.MonthlyRecurDayOfEvery == null ? "" : searchContext.MonthlyRecurDayOfEvery.ToString()) : "") : "",
                @monthly_recur_every_number_of_months = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurDay == "1" ? (searchContext.MonthlyRecurDayMonths == null ? "" : searchContext.MonthlyRecurDayMonths.ToString()) : "") : "",
                @monthly_recur_freq_day_of_month = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurDay == null ? "" : searchContext.MonthlyRecurDay) : "",
                @monthly_recur_frequency_day_of_week = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurThe ? (searchContext.MonthlyRecurTheOrdinals == null ? "" : searchContext.MonthlyRecurTheOrdinals.ToString()) : "") : "",
                @monthly_recur_day_of_week = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurThe ? (searchContext.MonthlyRecurTheWeek == null ? "" : searchContext.MonthlyRecurTheWeek.ToString()) : "") : "",
                @monthly_recur_dow_every_number_of_months = searchContext.RecurrType == "Monthly" ? (searchContext.MonthlyRecurThe ? (searchContext.MonthlyRecurTheofEveryMonths == null ? "" : searchContext.MonthlyRecurTheofEveryMonths.ToString()) : "") : "",
                @monthly_number_of_occurrences = searchContext.MonthlyNumberOfOccurrences == null ? "" : searchContext.MonthlyNumberOfOccurrences,
                @yearly_recur_every_day_of_month = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurEvery ? "1" : "") : "",
                @yearly_recur_month = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurEvery ? (searchContext.YearlyRecurEveryMonth == null ? "" : searchContext.YearlyRecurEveryMonth.ToString()) : "") : "",
                @yearly_recur_day_of_month = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurEvery ? (searchContext.YearlyRecurDayOfMonth == null ? "" : searchContext.YearlyRecurDayOfMonth.ToString()) : "") : "",
                @yearly_recur_freq_day_of_month = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurThe ? "1" : "") : "",
                @yearly_recur_frequency_day_of_week = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurThe ? (searchContext.YearlyRecurTheOrdinals == null ? "" : searchContext.YearlyRecurTheOrdinals.ToString()) : "") : "",
                @yearly_recur_day_of_week = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurThe ? (searchContext.YearlyRecurTheWeek == null ? "" : searchContext.YearlyRecurTheWeek.ToString()) : "") : "",
                @yearly_recur_month_of_year = searchContext.RecurrType == "Yearly" ? (searchContext.YearlyRecurThe ? (searchContext.YearlyRecurTheMonth == null ? "" : searchContext.YearlyRecurTheMonth.ToString()) : "") : "",
                @number_of_yearly_occurrences = searchContext.NumberOfYearlyOccurrences == null ? "" : searchContext.NumberOfYearlyOccurrences,
                @comments = searchContext.Comments == null ? "" : searchContext.Comments,
                @blackout_id = searchContext.BlackoutId
            };
        }
    }
    #endregion

    #region Route/Approval
    public class BLRouteApproval : IBLRouteApproval
    {
        private readonly IRouteApprovalContractSummaryDetailRepository _RouteApprovalContractSummaryDetailRepo;
        private readonly IRouteApprovalStmtDetailRepository _RouteApprovalStmtDetailRepo;
        private readonly IRouteApprovalContractStatusRepository _RouteApprovalContractStatusRepo;
        private readonly IRouteApprovalContractApproveRepository _RouteApprovalContractApproveRepo;
        private readonly IRouteApprovalContractApproveUltimatesRepository _RouteApprovalContractApproveUltimatesRepo;
        private readonly IRouteApprovalContractReworkRepository _RouteApprovalContractReworkRepo;
        private readonly IRouteApprovalCommentsRepository _RouteApprovalCommentsRepo;

        public BLRouteApproval(IRouteApprovalContractSummaryDetailRepository RouteApprovalContractSummaryDetailRepo, IRouteApprovalStmtDetailRepository RouteApprovalStmtDetailRepo, IRouteApprovalContractStatusRepository RouteApprovalContractStatusRepo,
            IRouteApprovalContractApproveRepository RouteApprovalQueueContractApproveRepo, IRouteApprovalContractReworkRepository RouteApprovalQueueContractReworkRepo, IRouteApprovalCommentsRepository RouteApprovalCommentsRepo,
            IRouteApprovalContractApproveUltimatesRepository RouteApprovalContractApproveUltimatesRepo)
        {
            _RouteApprovalContractSummaryDetailRepo = RouteApprovalContractSummaryDetailRepo;
            _RouteApprovalStmtDetailRepo = RouteApprovalStmtDetailRepo;
            _RouteApprovalContractApproveRepo = RouteApprovalQueueContractApproveRepo;
            _RouteApprovalContractStatusRepo = RouteApprovalContractStatusRepo;
            _RouteApprovalContractReworkRepo = RouteApprovalQueueContractReworkRepo;
            _RouteApprovalCommentsRepo = RouteApprovalCommentsRepo;
            _RouteApprovalContractApproveUltimatesRepo = RouteApprovalContractApproveUltimatesRepo;
        }

        public List<RouteApprovalEntity> GetRecordList(RouteApprovalEntity searchContext, ExceptionMessage message)
        {
            List<RouteApprovalEntity> ModelData = new List<RouteApprovalEntity>();
            switch (searchContext.Mode)
            {
                case "SummaryList":
                    List<RouteApprovalEntity> TempResult = _RouteApprovalContractSummaryDetailRepo.GetSPData(new { @userid = searchContext.CurrentUser }, message).EntityList;
                    List<RouteApprovalEntity> ContractGroupSummaryDetail = new List<RouteApprovalEntity>();
                    List<RouteApprovalStmtDetail> StmtDetail = _RouteApprovalStmtDetailRepo.GetSPData(new { @userid = searchContext.CurrentUser }, message).EntityList;
                    foreach (RouteApprovalEntity item in TempResult)
                    {
                        if (item.BoldInd == "1" && (item.ApprovalStatus.Trim() == "TO_APPROVE" || item.ApprovalStatus.Trim() == "APPROVAL_IN_PROGRESS"))
                            ContractGroupSummaryDetail.Add(item);
                        else if (item.ApprovalStatus.Trim() == "TO REVIEW" || item.ApprovalStatus.Trim() == "IN_REVIEW")
                            ContractGroupSummaryDetail.Add(item);
                    }
                    foreach (RouteApprovalEntity contractGroupDetail in ContractGroupSummaryDetail)
                    {
                        contractGroupDetail.SubGridData = StmtDetail.Where(o => o.ContractId == contractGroupDetail.ContractId).ToList();
                        GroupByStmtName(contractGroupDetail.SubGridData);
                    }
                    ModelData = ContractGroupSummaryDetail;
                    break;
                case "Comments":
                    ModelData = _RouteApprovalCommentsRepo.GetSPData(new { @Pgroup_id = searchContext.GroupId, @Pday_id_from = searchContext.DayId, @Pday_id_to = searchContext.DayId }, true, message, true).EntityList;
                    break;
                default: break;
            }
            return ModelData;
        }

        public RouteApprovalEntity Update(RouteApprovalEntity updateEntity, ExceptionMessage message)
        {
            RouteApprovalEntity ModelData = new RouteApprovalEntity();
            switch (updateEntity.Mode)
            {
                case "Approve":
                    try
                    {
                        MainViewModel<RouteApprovalEntity> RouteApprovalStatsEntity = _RouteApprovalContractStatusRepo.SaveUpdateDeleteSPData(new
                        {
                            @Proute_control_str = updateEntity.StatusRouteIds,
                            @Pbold_ind = "B",
                            @user = updateEntity.CurrentUser
                        }, true, message);
                    }
                    catch { }
                    finally
                    {
                        MainViewModel<RouteApprovalEntity> RouteApprovalEntity = _RouteApprovalContractApproveRepo.SaveUpdateDeleteSPData(new
                        {
                            @Proute_control_str = updateEntity.ApprovalRouteIds,
                            @Puser_id = updateEntity.CurrentUser
                        }, true, message);
                        ModelData = RouteApprovalEntity.EntityList != null ? RouteApprovalEntity.EntityList.FirstOrDefault() : null;
                        if (RouteApprovalEntity.SPMessage == "Successfull")
                            message.LastUserMessage = "Selected Records are approved Successfully";
                    }
                    break;
                case "Rework":
                    MainViewModel<RouteApprovalEntity> RouteApprovalReworkEntity = _RouteApprovalContractReworkRepo.SaveUpdateDeleteSPData(new
                    {
                        @Proute_control_str = updateEntity.RejectRouteIds,
                        @user = updateEntity.CurrentUser,
                        @Preason_type_cd = updateEntity.ReasonCode,
                        @Prework_desc = updateEntity.ReworkDescription
                    }, true, message);
                    ModelData = RouteApprovalReworkEntity.EntityList != null ? RouteApprovalReworkEntity.EntityList.FirstOrDefault() : null;
                    if (RouteApprovalReworkEntity.SPMessage == "Successfull")
                        message.LastUserMessage = "The selected records are Rejected successfully";
                    break;
                case "ApproveUltimates":
                    try
                    {
                        MainViewModel<RouteApprovalEntity> RouteApprovalStatusEntity = _RouteApprovalContractStatusRepo.SaveUpdateDeleteSPData(new
                        {
                            @Proute_control_str = updateEntity.StatusRouteIds,
                            @Pbold_ind = "B",
                            @user = updateEntity.CurrentUser
                        }, true, message);
                    }
                    catch { }
                    finally
                    {
                        try
                        {
                            if (updateEntity.ApproveUltExcRouteIds != "")
                            {
                                MainViewModel<RouteApprovalEntity> RouteApprovalUltEntity = _RouteApprovalContractApproveUltimatesRepo.SaveUpdateDeleteSPData(new
                                {
                                    @Proute_control_str = updateEntity.ApproveUltExcRouteIds,
                                    @Preason_type_cd = updateEntity.ReasonCode,
                                    @Prework_desc = updateEntity.ApproveComments,
                                    @Puser_id = updateEntity.CurrentUser
                                }, true, message);
                                ModelData = RouteApprovalUltEntity.EntityList != null ? RouteApprovalUltEntity.EntityList.FirstOrDefault() : null;
                                if (RouteApprovalUltEntity.SPMessage == "Successfull" && updateEntity.ApproveUltRouteIds == "")
                                    message.LastUserMessage = "The selected records are Approved successfully";
                            }
                        }
                        catch { }
                        finally
                        {
                            if (updateEntity.ApproveUltRouteIds != "")
                            {
                                MainViewModel<RouteApprovalEntity> RouteApprovalEntity = _RouteApprovalContractApproveRepo.SaveUpdateDeleteSPData(new
                                {
                                    @Proute_control_str = updateEntity.ApproveUltRouteIds,
                                    @Puser_id = updateEntity.CurrentUser
                                }, true, message);
                                ModelData = RouteApprovalEntity.EntityList != null ? RouteApprovalEntity.EntityList.FirstOrDefault() : null;
                                if (RouteApprovalEntity.SPMessage == "Successfull")
                                    message.LastUserMessage = "The selected records are Approved successfully";
                            }
                        }
                    }
                    break;
                default: break;
            }
            return ModelData;
        }

        private void GroupByStmtName(List<RouteApprovalStmtDetail> stmtDetail)
        {
            for (int rowIndex = 0; rowIndex < stmtDetail.Count; rowIndex++)
            {
                if (stmtDetail[rowIndex].StmtDesc.ToLower().Contains("summary") && stmtDetail[rowIndex].stmtCount > 1)
                    stmtDetail[rowIndex].ProductTitle = string.Empty;

                if (rowIndex != 0)
                {
                    if (stmtDetail[0].StmtDesc == stmtDetail[rowIndex].StmtDesc)
                        stmtDetail[rowIndex].StmtDesc = string.Empty;
                }
            }
        }
    }
    #endregion

    #region Print E-Statements
    public class BLPrintStatements : IBLPrintStatements
    {
        private readonly IPrintStmtListRepository _PrintStmtListRepo;
        private readonly IPrintStmtGetStmtDeliveryTypeRepository _PrintStmtGetStmtDeliveryTypeRepo;
        private readonly IPrintStmtGetContractGrpPackageDetailsRepository _PrintStmtGetContractGrpPackageDetailsRepo;
        private readonly IPrintStmtGetESDDeliveryDocExistsRepository _PrintStmtGetESDDeliveryDocExistsRepo;
        private readonly IPrintStmtUpdateESDDeliveryRequestDocRepository _PrintStmtUpdateESDDeliveryRequestDocRepo;
        private string licensePDF = ConfigurationManager.AppSettings["LicensePDF"];
        private int stmtCount = 0;
        private bool stmtCreated = false;
        private int coverLetterCount = 0;
        private bool coverLetterCreated = false;
        private string stmtMissing = string.Empty;
        private string coverLetterMissing = string.Empty;
        private string contact = string.Empty;

        public BLPrintStatements(IPrintStmtListRepository PrintStmtListRepo, IPrintStmtGetStmtDeliveryTypeRepository PrintStmtGetStmtDeliveryTypeRepo,
           IPrintStmtGetContractGrpPackageDetailsRepository PrintStmtGetContractGrpPackageDetailsRepo, IPrintStmtGetESDDeliveryDocExistsRepository PrintStmtGetESDDeliveryDocExistsRepo, IPrintStmtUpdateESDDeliveryRequestDocRepository PrintStmtUpdateESDDeliveryRequestDocRepo)
        {
            _PrintStmtListRepo = PrintStmtListRepo;
            _PrintStmtGetStmtDeliveryTypeRepo = PrintStmtGetStmtDeliveryTypeRepo;
            _PrintStmtGetESDDeliveryDocExistsRepo = PrintStmtGetESDDeliveryDocExistsRepo;
            _PrintStmtUpdateESDDeliveryRequestDocRepo = PrintStmtUpdateESDDeliveryRequestDocRepo;
            _PrintStmtGetContractGrpPackageDetailsRepo = PrintStmtGetContractGrpPackageDetailsRepo;
        }

        public List<PrintStatementEntity> GetRecordList(PrintStatementEntity searchContext, ExceptionMessage message)
        {
            PrintStatementEntity printStmtEntity = new PrintStatementEntity();
            List<PrintStatementEntity> PrintStmtEntityList = new List<PrintStatementEntity>();
            var dsResult = _PrintStmtListRepo.GetSPDataSet(new { @Pgroup_id = searchContext.GroupId, @Pcol_ind = searchContext.ColIndicator, @Pday_id = searchContext.DayId }, false, message);
            printStmtEntity.formatDynamicData = new List<object>();
            for (int i = 0; i < dsResult.Entity.Tables.Count; i++)
                printStmtEntity.formatDynamicData.Add(dsResult.Entity.Tables[i]);
            PrintStmtEntityList.Add(printStmtEntity);
            return PrintStmtEntityList;
        }

        public PrintStatementEntity GetRecordDetail(PrintStatementEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PrintStatementEntity> ESDDeliveryExistsEntity = _PrintStmtGetESDDeliveryDocExistsRepo.GetSPData(new { @groupid = searchContext.GroupId, @dayid = searchContext.DayId }, new { @count = searchContext.Count }, message);
            return ESDDeliveryExistsEntity.EntityList != null ? ESDDeliveryExistsEntity.EntityList.FirstOrDefault() : null;
        }

        public PrintStatementEntity Update(PrintStatementEntity updateEntity, ExceptionMessage message)
        {
            PrintStatementEntity ModelData = new PrintStatementEntity();
            switch (updateEntity.ActionName)
            {
                case "PrintStatement":
                    PrintStatement(updateEntity, message);
                    break;
                case "ESDDeliveryRequest":
                    foreach (PrintStatementCommonEntity entity in updateEntity.SelectedStatement)
                        ModelData = _PrintStmtUpdateESDDeliveryRequestDocRepo.SaveUpdateDeleteSPData(new { @group_id = entity.GroupId, @day_id = entity.DayId, @file_name = entity.ReportName, @status = entity.Status }, false, message).Entity;
                    CreateStmtDeliveryPackage(updateEntity, message);
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        private void PrintStatement(PrintStatementEntity searchContext, ExceptionMessage message)
        {
            var dsResult = _PrintStmtListRepo.GetSPDataSet(new { @Pgroup_id = searchContext.GroupId, @Pcol_ind = searchContext.ColIndicator, @Pday_id = searchContext.DayId }, false, message);
            DataTable dtContractsNo = dsResult.Entity.Tables[0];
            DataTable dtContractCoverLetter = dsResult.Entity.Tables[1];
            DataTable dtContractsCCInfo = dsResult.Entity.Tables[3];
            string WBPathName = ConfigurationManager.AppSettings["WBPtcpntPathName"];
            string CLTemplatePath = ConfigurationManager.AppSettings["CLTemplatePath"];
            string emailDelivery = ConfigurationManager.AppSettings["EmailDelivery"];
            string postalDelivery = ConfigurationManager.AppSettings["PostalDelivery"];
            string CC1 = ConfigurationManager.AppSettings["CC1"];
            string CC2 = ConfigurationManager.AppSettings["CC2"];
            string currentContractNumber = "";
            string contractNumber = "";

            foreach (PrintStatementCommonEntity selectedStatement in searchContext.SelectedStatement)
            {
                contractNumber = selectedStatement.ContractNumber;
                List<string> attachmentList = new List<string>();
                foreach (DataRow drContracts in dtContractsNo.Rows)
                {
                    if (drContracts["ContractNumber"].ToString() == contractNumber)
                    {
                        if (currentContractNumber.ToString() != contractNumber.ToString())
                        {
                            foreach (DataRow drCoverLetter in dtContractCoverLetter.Rows)
                            {
                                string curCLContactName = drCoverLetter["StatementContact"].ToString().Trim().ToUpper();
                                if (drCoverLetter["ContractNumber"].ToString() == contractNumber)
                                {
                                    if (searchContext.TransmitStatus == "No")
                                    {
                                        attachmentList.Add(CLTemplatePath + "PDF\\" + drCoverLetter["CoverLetter"].ToString().Replace(".docx", ".pdf"));
                                        foreach (PrintStatementCommonEntity statement in searchContext.SelectedStatement)
                                            attachmentList.Add(WBPathName + "PDF\\" + statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                    }
                                    else
                                    {
                                        if (!string.IsNullOrEmpty(drCoverLetter["stmt_delivery_method_cd"].ToString()))
                                        {
                                            MainViewModel<PrintStatementEntity> StmtDeliveryTypeEntity = _PrintStmtGetStmtDeliveryTypeRepo.GetSPData(new { @system_cd = Convert.ToInt32(drCoverLetter["stmt_delivery_method_cd"].ToString()) }, new { @delivery_Desc = searchContext.DeliveryDescription }, message);
                                            string deliveryDesc = "";
                                            List<object> outParamList = (List<object>)StmtDeliveryTypeEntity.Message.OutParam;
                                            if (outParamList != null && outParamList.Count > 0)
                                                deliveryDesc = outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString();
                                            if (deliveryDesc.Trim() == postalDelivery.Trim())
                                            {
                                                attachmentList.Add(CLTemplatePath + "PDF\\" + drCoverLetter["CoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                foreach (PrintStatementCommonEntity Statement in searchContext.SelectedStatement)
                                                    attachmentList.Add(WBPathName + "PDF\\" + Statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                            }
                                        }
                                        else
                                        {
                                            attachmentList.Add(CLTemplatePath + "PDF\\" + drCoverLetter["CoverLetter"].ToString().Replace(".docx", ".pdf"));
                                            foreach (PrintStatementCommonEntity Statement in searchContext.SelectedStatement)
                                                attachmentList.Add(WBPathName + "PDF\\" + Statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                        }
                                    }
                                    foreach (DataRow drCC in dtContractsCCInfo.Rows)
                                    {
                                        if ((drCC["ContractNumber"].ToString() == contractNumber) && (drCC["StatementContact"].ToString().Trim().ToUpper() == curCLContactName) && (drCC["payee_id"].ToString().Trim() == drCoverLetter["payee_id"].ToString().Trim()))
                                        {
                                            if (searchContext.TransmitStatus == "No")
                                            {
                                                if (drCC["CC"].ToString() == CC1 || drCC["CC"].ToString() == CC2)
                                                    attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                else
                                                {
                                                    attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                    attachmentList.Add(CLTemplatePath + "PDF\\" + drCoverLetter["CoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                    foreach (PrintStatementCommonEntity Statement in searchContext.SelectedStatement)
                                                        attachmentList.Add(WBPathName + "PDF\\" + Statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                                }
                                            }
                                            else
                                            {
                                                if (!string.IsNullOrEmpty(drCC["stmt_delivery_method_cd"].ToString()))
                                                {
                                                    MainViewModel<PrintStatementEntity> StmtDeliveryTypeEntity = _PrintStmtGetStmtDeliveryTypeRepo.GetSPData(new { @system_cd = Convert.ToInt32(drCoverLetter["stmt_delivery_method_cd"].ToString()) }, new { @delivery_Desc = searchContext.DeliveryDescription }, message);
                                                    string deliveryDesc = "";
                                                    List<object> outParamList = (List<object>)StmtDeliveryTypeEntity.Message.OutParam;
                                                    if (outParamList != null && outParamList.Count > 0)
                                                        deliveryDesc = outParamList[0].GetType().GetProperties().First(x => x.Name == "ParamValue").GetValue(outParamList[0]).ToString();
                                                    if (deliveryDesc.Trim() != emailDelivery.Trim())
                                                    {
                                                        if (drCC["CC"].ToString() == CC1 || drCC["CC"].ToString() == CC2)
                                                            attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                        else
                                                        {
                                                            attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                            attachmentList.Add(CLTemplatePath + "PDF\\" + drCoverLetter["CoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                            foreach (PrintStatementCommonEntity Statement in searchContext.SelectedStatement)
                                                                attachmentList.Add(WBPathName + "PDF\\" + Statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                                        }
                                                    }
                                                }
                                                else
                                                {
                                                    if (drCC["CC"].ToString() == CC1 || drCC["CC"].ToString() == CC2)
                                                        attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                    else
                                                    {
                                                        attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                        attachmentList.Add(CLTemplatePath + "PDF\\" + drCC["CcCoverLetter"].ToString().Replace(".docx", ".pdf"));
                                                        foreach (PrintStatementCommonEntity Statement in searchContext.SelectedStatement)
                                                            attachmentList.Add(WBPathName + "PDF\\" + Statement.ReportName.ToString().Replace(".xlsx", ".pdf"));
                                                    }
                                                }
                                            }
                                        }

                                    }
                                }
                            }
                            currentContractNumber = contractNumber;
                            CopyFileToPrintQueue(attachmentList, ConfigurationManager.AppSettings["PrintQueuePath"], searchContext.UserId, message);
                        }
                    }
                }
            }
            if (message.UserMessages.Count == 1)
                message.UserMessages.Add("No File(s) moved to PrintQueue folder");
        }

        private void CopyFileToPrintQueue(List<string> printFileList, string printQueueDir, string userId, ExceptionMessage message)
        {
            string newFileName = "";
            string targetFilePathName = "";
            string sourceFileName = "";
            string unmovedFiles = "";
            string movedFiles = "";
            if (!Directory.Exists(printQueueDir))
                Directory.CreateDirectory(printQueueDir);
            for (int i = 0; i < printFileList.Count; i++)
            {
                if ((printFileList[i] != "") && (File.Exists(printFileList[i])))
                {
                    sourceFileName = printFileList[i];
                    newFileName = Path.GetFileName(PrepareNewFileName(sourceFileName, userId, i, message));
                    targetFilePathName = printQueueDir + newFileName;
                    File.Copy(sourceFileName, targetFilePathName, true);
                    System.Threading.Thread.Sleep(2000);
                    movedFiles += newFileName + ", ";

                }
                if (!File.Exists(printFileList[i]))
                    unmovedFiles += Path.GetFileName(printFileList[i]) + ", ";
            }
            if (movedFiles.Length != 0)
            {
                movedFiles += " successfully moved to PrintQueue folder";
                message.UserMessages.Add(movedFiles);
            }
            if (unmovedFiles.Length != 0)
            {
                unmovedFiles += " could not be found";
                message.UserMessages.Add(unmovedFiles);
            }
        }

        private string PrepareNewFileName(string filePathName, string userId, int fileIndex, ExceptionMessage message)
        {
            string filePath = Path.GetDirectoryName(filePathName);
            string fileName = Path.GetFileNameWithoutExtension(filePathName);
            string fileExt = Path.GetExtension(filePathName);
            string datePrefix = DateTime.Now.ToString("yyyyMMddHHmmssfff");
            string newFileName = string.Empty;
            string userIndexPrefix = userId.Trim() + "_" + datePrefix.Trim() + "_" + fileIndex.ToString().Trim();
            newFileName = string.Format("{0}\\{1}_{2}{3}", filePath, userIndexPrefix, fileName, fileExt);
            return newFileName;
        }

        private void CreateStmtDeliveryPackage(PrintStatementEntity searchContext, ExceptionMessage message)
        {
            BLSharedServices BatchLog = new BLSharedServices();
            string filterExpression = string.Empty;
            string packageName = string.Empty;
            var ds = _PrintStmtGetContractGrpPackageDetailsRepo.GetSPDataSet(new { @Pgroup_id = searchContext.GroupId, @Pday_id = searchContext.DayId, @flag = 'E' }, false, message);
            if (ds != null && ds.Entity.Tables[0] != null && ds.Entity.Tables[1] != null && ds.Entity.Tables[4] != null && ds.Entity.Tables[0].Rows.Count > 0 && ds.Entity.Tables[1].Rows.Count > 0 && ds.Entity.Tables[4].Rows.Count > 0)
            {
                DataTable CGInforList = ds.Entity.Tables[0];
                DataTable ESDPackageList = ds.Entity.Tables[1];
                DataTable ESDPackageDocsList = ds.Entity.Tables[4];
                foreach (DataRow dr in ESDPackageList.Rows)
                {
                    packageName = dr["finalPackageFileName"].ToString();
                    filterExpression = "payee_id = " + dr["payee_id"].ToString();
                    DataRow[] ESDDocsToPackPerPayeeId;
                    ESDDocsToPackPerPayeeId = ESDPackageDocsList.Select(filterExpression);
                    if (CGInforList != null && CGInforList.Rows.Count > 0 && ESDDocsToPackPerPayeeId != null && ESDDocsToPackPerPayeeId.Count() > 0)
                    {
                        GenerateSignedDeliveryPackage(ESDDocsToPackPerPayeeId, packageName, message);
                        GenerateUnsignedDeliveryPackage(ESDDocsToPackPerPayeeId, packageName, message);
                    }
                }
            }
            else
            {
                BatchLog.LogBatchProcessError(setBatchErrorLogParams(0, "", 0, "No Packages found", ""), message);
                message.UserMessages.Add("No Data for creating the package");
            }
        }

        private void GenerateSignedDeliveryPackage(DataRow[] ESDDocsToPackPerPayeeId, string packageName, ExceptionMessage message)
        {
            string signedDeliveryPackage = CoverLetterAndStmtsMerge(ESDDocsToPackPerPayeeId, ConfigurationManager.AppSettings["ContractSignPackagePath"], ConfigurationManager.AppSettings["SignOutputCLPath"], ConfigurationManager.AppSettings["WBPtcpntPathName"], packageName, message);
            if (!string.IsNullOrEmpty(signedDeliveryPackage))
                message.UserMessages.Add("Signed package: " + packageName + " created: " + signedDeliveryPackage);
            else
            {
                if (coverLetterCount == 0)
                    message.UserMessages.Add("Signed package: " + packageName + " not created: " + "Sign Package Incomplete:Warning|Cover Letter for " + contact + " is not associated");
                else if (stmtCount == 0)
                    message.UserMessages.Add("Signed package: " + packageName + " not created: " + "Sign Package Incomplete:Warning|Statement for " + contact + " is not associated");
                else if (!coverLetterCreated)
                    message.UserMessages.Add("Signed package: " + packageName + " not created: " + "Sign Package Incomplete:Error|" + coverLetterMissing);
                else if (!stmtCreated)
                    message.UserMessages.Add("Signed package: " + packageName + " not created: " + "Sign Package Incomplete:Error|" + stmtMissing);
            }
        }

        private void GenerateUnsignedDeliveryPackage(DataRow[] ESDDocsToPackPerPayeeId, string packageName, ExceptionMessage message)
        {
            string unSignedDeliveryPackage = CoverLetterAndStmtsMerge(ESDDocsToPackPerPayeeId, ConfigurationManager.AppSettings["ContractPackagePath"], ConfigurationManager.AppSettings["WBPathName"], ConfigurationManager.AppSettings["WBPtcpntPathName"], packageName, message);
            if (!string.IsNullOrEmpty(unSignedDeliveryPackage))
                message.UserMessages.Add("Unsigned package: " + packageName + " created: " + unSignedDeliveryPackage);
            else
            {
                if (coverLetterCount == 0)
                    message.UserMessages.Add("Unsigned package: " + packageName + " not created: " + "Unsign Package Incomplete:Warning|Cover Letter for " + contact + " is not associated");
                else if (stmtCount == 0)
                    message.UserMessages.Add("Unsigned package: " + packageName + " not created: " + "Unsign Package Incomplete:Warning|Statement for " + contact + " is not associated");
                else if (!coverLetterCreated)
                    message.UserMessages.Add("Unsigned package: " + packageName + " not created: " + "Unsign Package Incomplete:Error|" + coverLetterMissing);
                else
                    message.UserMessages.Add("Unsigned package: " + packageName + " not created: " + "Unsign Package Incomplete:Error|" + stmtMissing);
            }
        }

        private string CoverLetterAndStmtsMerge(DataRow[] ESDDocsToPackPerPayeeId, string contractPackageDestination, string signedCLDestinationPath, string stmtPath, string finalPackageName, ExceptionMessage message)
        {
            stmtCount = 0;
            stmtCreated = false;
            coverLetterCount = 0;
            coverLetterCreated = false;
            stmtMissing = string.Empty;
            coverLetterMissing = string.Empty;
            contact = ESDDocsToPackPerPayeeId[0]["delivery_contact"].ToString().Trim();
            string filePath = string.Empty;
            string[] filePathList = new string[ESDDocsToPackPerPayeeId.Length];
            for (int i = 0; i < ESDDocsToPackPerPayeeId.Length; i++)
            {
                filePath = string.Empty;
                switch (ESDDocsToPackPerPayeeId[i]["file_type"].ToString().Trim())
                {
                    case "STATEMENT":
                        stmtCount++;
                        break;
                    case "CL":
                        coverLetterCount++;
                        break;
                    default:
                        break;
                }
                if (ESDDocsToPackPerPayeeId[i]["file_name"].ToString().Contains(".docx"))
                {
                    filePath = signedCLDestinationPath + "PDF\\" + ESDDocsToPackPerPayeeId[i]["file_name"].ToString().Replace(".docx", ".pdf");
                    if (File.Exists(filePath))
                    {
                        filePathList[i] = filePath;
                        coverLetterCreated = true;
                    }
                    if (!coverLetterCreated)
                        coverLetterMissing = ESDDocsToPackPerPayeeId[i]["file_name"].ToString() + " for " + ESDDocsToPackPerPayeeId[0]["delivery_contact"].ToString().Trim() + " could not be found in " + signedCLDestinationPath;
                }
                if (ESDDocsToPackPerPayeeId[i]["file_name"].ToString().Contains(".xlsx"))
                {
                    filePath = stmtPath + "PDF\\" + ESDDocsToPackPerPayeeId[i]["file_name"].ToString().Replace(".xlsx", ".pdf");
                    if (File.Exists(filePath))
                    {
                        filePathList[i] = filePath;
                        stmtCreated = true;
                    }
                    if (!stmtCreated)
                        stmtMissing = ESDDocsToPackPerPayeeId[i]["file_name"].ToString() + " for " + ESDDocsToPackPerPayeeId[0]["delivery_contact"].ToString().Trim() + " could not be found in " + stmtPath;
                }
            }
            if (File.Exists(contractPackageDestination + finalPackageName))
                File.Delete(contractPackageDestination + finalPackageName);
            if (stmtCount > 0 && coverLetterCount > 0 && coverLetterCreated == true && stmtCreated == true)
                return MergeCoverLetterAndStmtsPDF(filePathList, finalPackageName, contractPackageDestination, message);
            else
                return string.Empty;
        }

        private string MergeCoverLetterAndStmtsPDF(string[] filePathList, string finalFileName, string destinationPath, ExceptionMessage message)
        {
            License pdfLicense;
            Document pdfDocument;
            try
            {
                pdfLicense = new License();
                pdfLicense.SetLicense(licensePDF);
                pdfDocument = new Document(filePathList[0]);
                Document tempPdfDocument = null;
                for (int i = 1; i < filePathList.Count(); i++)
                {
                    tempPdfDocument = new Document(filePathList[i]);
                    pdfDocument.Pages.Add(tempPdfDocument.Pages);
                }
                pdfDocument.Save(destinationPath + finalFileName);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastUserMessage = ex.InnerException.ToString();
            }
            finally
            {
                pdfDocument = null;
                pdfLicense = null;
            }
            return destinationPath + finalFileName;
        }

        private BatchErrorLogEntity setBatchErrorLogParams(int batchId, string contractId, int stmtId, string comments, string errorCode)
        {
            BatchErrorLogEntity inputParams = new BatchErrorLogEntity();
            inputParams.BatchId = batchId;
            inputParams.ContractId = contractId;
            inputParams.StmtId = stmtId;
            inputParams.Comments = comments;
            inputParams.ErrorCode = errorCode;
            return inputParams;
        }
    }
    #endregion

    #region Payment Jobs
    public class BLProMgrPaymentJobs : IBLProMgrPaymentJobs
    {
        private readonly IPaymentJobsListRepository _PaymentJobsListRepo;

        public BLProMgrPaymentJobs(IPaymentJobsListRepository PaymentJobsListRepo)
        {
            _PaymentJobsListRepo = PaymentJobsListRepo;

        }

        public List<PaymentJobsEntity> GetRecordList(PaymentJobsEntity searchContext, ExceptionMessage message)
        {
            return _PaymentJobsListRepo.GetSPData(new
            {
                @Submitted_dt = searchContext.SubmittedDate != null ? searchContext.SubmittedDate : "",
                @Complete_dt = searchContext.CompletedDate != null ? searchContext.CompletedDate : "",
                @Status_cd = searchContext.Status != null ? searchContext.Status : "",
            }, message).EntityList;
        }
    }
    #endregion
}