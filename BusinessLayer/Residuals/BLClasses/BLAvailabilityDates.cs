using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Text;

public class BLAvailabilityDates : IBLAvailabilityDates
{
    private readonly IAvailabilityDatesEditListRepository _AvailabilityDatesEditListRepo;
    private readonly IAvailabilityDatesAddListRepository _AvailabilityDatesAddListRepo;
    private readonly IAvailabilityDatesAUDRepository _AvailabilityDatesAUDRepo;

    public BLAvailabilityDates(IAvailabilityDatesEditListRepository AvailabilityDatesEditListRepo, IAvailabilityDatesAddListRepository AvailabilityDatesAddListRepo, IAvailabilityDatesAUDRepository AvailabilityDatesAUDRepo)
    {
        _AvailabilityDatesEditListRepo = AvailabilityDatesEditListRepo;
        _AvailabilityDatesAddListRepo = AvailabilityDatesAddListRepo;
        _AvailabilityDatesAUDRepo = AvailabilityDatesAUDRepo;
    }

    public List<AvailabilityDatesGridModel> GetRecordList(AvailabilityDatesEntity searchContext, ExceptionMessage message)
    {
        List<AvailabilityDatesGridModel> gridResult = null;
        if (searchContext.Mode == "Add")
            gridResult = _AvailabilityDatesAddListRepo.GetSPData(new { @product_id = searchContext.ProductId }, false, message).EntityList;
        else
            gridResult = _AvailabilityDatesEditListRepo.GetSPData(new
            {
                @product_id = searchContext.ProductId,
                @r2m_group_cd = searchContext.FilterR2MGroupCode,
                @r2m_cd = searchContext.FilterR2MCode,
                @platform_id = searchContext.FilterPlatformCode,
                @availability_from = searchContext.FilterFromDate
            }, false, message).EntityList;
        return gridResult;
    }

    public AvailabilityDatesEntity Update(AvailabilityDatesEntity entity, ExceptionMessage message)
    {
        AvailabilityDatesEntity ModelData = new AvailabilityDatesEntity();
        message.OutParam = SaveRecords(entity, message);
        return ModelData;
    }

    private List<AvailabilityDatesGridModel> SaveRecords(AvailabilityDatesEntity entity, ExceptionMessage message)
    {
        List<AvailabilityDatesGridModel> errorList = new List<AvailabilityDatesGridModel>();
        ExceptionMessage exceptionMessage;
        StringBuilder errorMsg;
        DateTime maxDateTime = new DateTime(2079, 12, 31);

        foreach (AvailabilityDatesGridModel obj in entity.AvailabilityDatesEntityList)
        {
            errorMsg = new StringBuilder();
            exceptionMessage = new ExceptionMessage();
            if (obj.R2MGroupCode == null || obj.R2MGroupCode == "")
                errorMsg.Append("R2M Group is not selected. ");
            if (obj.R2MCode == null || obj.R2MCode == "")
                errorMsg.Append("R2M Code is not selected. ");
            if (obj.PlatformId == null)
                errorMsg.Append("Platform is not selected. ");
            if (obj.ProductId == null)
                errorMsg.Append("Product Id is blank");
            if (obj.FromDate != null)
                obj.FromDate = obj.FromDate.Value.Date;
            if (obj.ToDate != null)
                obj.ToDate = obj.ToDate.Value.Date;
            if (obj.FromDate == null && obj.AvailabilityId == null)
                errorMsg.Append("Availability From can't be blank. ");
            if (obj.FromDate != null && obj.ToDate != null && obj.FromDate > obj.ToDate)
                errorMsg.Append("Availability From date can not be later than Availability To date. ");
            if (obj.FromDate != null && DateTime.Compare(Convert.ToDateTime(obj.FromDate), maxDateTime) > 0)
                errorMsg.Append("Availability From date can not be later than maximum allowed date (12/31/2079). ");
            if (obj.ToDate != null && DateTime.Compare(Convert.ToDateTime(obj.ToDate), maxDateTime) > 0)
                errorMsg.Append("Availability To date can not be later than maximum allowed date (12/31/2079). ");

            exceptionMessage.UserIdentity = message.UserIdentity;
            try
            {
                if (!(errorMsg.Length > 0))
                {
                    MainViewModel<AvailabilityDatesGridModel> AvailabilityDatesResult = _AvailabilityDatesAUDRepo.GetSPData(SetParams(obj), false, exceptionMessage);
                    if (AvailabilityDatesResult.EntityList[0].Error != String.Empty)
                        errorMsg.Append(AvailabilityDatesResult.EntityList[0].Error);
                }
            }
            catch
            {
                for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                    errorMsg.Append(exceptionMessage.UserMessages[i]);
            }
            finally
            {
                if (errorMsg.ToString().Length > 0)
                {
                    obj.Error = errorMsg.ToString();
                    errorList.Add(obj);
                }
            }
        }
        return errorList.Count > 0 ? errorList : GetRecordList(entity, message);
    }

    private object SetParams(AvailabilityDatesGridModel entity)
    {
        return new
        {
            @product_id = entity.ProductId,
            @r2m_group_cd = entity.R2MGroupCode.ToDatabaseValue(),
            @r2m_cd = entity.R2MCode.ToDatabaseValue(),
            @platform_id = entity.PlatformId,
            @availability_from = entity.FromDate,
            @availability_to = entity.ToDate,
            @avail_id = entity.AvailabilityId
        };
    }
}