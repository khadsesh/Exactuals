using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

#region Pymt Holds
public class BLSetupTalentLookupPymtHolds : IBLSetupTalentLookupPymtHolds
{
    private readonly ISetupTalentLookupPymtHoldsListRepository _SetupTalentLookupPymtHoldsListRepo;
    private readonly ISetupTalentLookupPymtHoldsHeaderRepository _SetupTalentLookupPymtHoldsHeaderRepo;

    public BLSetupTalentLookupPymtHolds(ISetupTalentLookupPymtHoldsListRepository SetupTalentLookupPymtHoldsListRepo, ISetupTalentLookupPymtHoldsHeaderRepository SetupTalentLookupPymtHoldsHeaderRepo)
    {
        _SetupTalentLookupPymtHoldsListRepo = SetupTalentLookupPymtHoldsListRepo;
        _SetupTalentLookupPymtHoldsHeaderRepo = SetupTalentLookupPymtHoldsHeaderRepo;
    }

    public List<SetupTalentLookupPymtHoldsEntity> GetRecordList(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message)
    {
        return _SetupTalentLookupPymtHoldsListRepo.GetSPData(new { @Pstk_id = searchContext.StakeholderId }, false, message, true).EntityList;
    }

    public SetupTalentLookupPymtHoldsEntity GetRecordDetail(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message)
    {
        MainViewModel<SetupTalentLookupPymtHoldsEntity> SetupTalentLookupPymtHoldsListHeaderEntity = _SetupTalentLookupPymtHoldsHeaderRepo.GetSPData(new { @Pstk_id = searchContext.StakeholderId }, false, message, true);
        return SetupTalentLookupPymtHoldsListHeaderEntity.EntityList != null ? SetupTalentLookupPymtHoldsListHeaderEntity.EntityList.FirstOrDefault() : null;
    }
}
#endregion

#region Product List
public class BLSetupTalentLookupProductList : IBLSetupTalentLookupProductList
{
    private readonly ISetupTalentLookupProductListRepository _SetupTalentLookupProductListRepo;
    public BLSetupTalentLookupProductList(ISetupTalentLookupProductListRepository SetupTalentLookupProductListRepo)
    {
        _SetupTalentLookupProductListRepo = SetupTalentLookupProductListRepo;
    }

    public List<SetupTalentLookupProductListEntity> GetRecordList(SetupTalentLookupProductListEntity searchContext, ExceptionMessage message)
    {
        return _SetupTalentLookupProductListRepo.GetSPData(new { @papp_ind = "R", @pstk_roleid = searchContext.StakeholderRoleId, @pstk_id = searchContext.StakeholderId }, true, message, false).EntityList;
    }
}
#endregion

#region Product List Payee Update
public class BLSetupTalentLookupProductListPayeeUpdate : IBLSetupTalentLookupProductListPayeeUpdate
{
    private readonly ISetupTalentLookupProductPayeeDetailRepository _SetupTalentLookupProductPayeeDetailRepo;
    private readonly ISetupTalentLookupProductPayeeAddRepository _SetupTalentLookupProductPayeeAddRepo;
    private readonly ISetupTalentLookupProductPayeeUpdateRepository _SetupTalentLookupProductPayeeUpdateRepo;
    private readonly ISetupTalentLookupProductPayeeListRepository _SetupTalentLookupProductPayeeListRepo;

    public BLSetupTalentLookupProductListPayeeUpdate(ISetupTalentLookupProductPayeeDetailRepository SetupTalentLookupProductPayeeDetailRepo, ISetupTalentLookupProductPayeeAddRepository SetupTalentLookupProductPayeeAddRepo, ISetupTalentLookupProductPayeeUpdateRepository SetupTalentLookupProductPayeeUpdateRepo, ISetupTalentLookupProductPayeeListRepository SetupTalentLookupProductPayeeListRepo)
    {
        _SetupTalentLookupProductPayeeDetailRepo = SetupTalentLookupProductPayeeDetailRepo;
        _SetupTalentLookupProductPayeeAddRepo = SetupTalentLookupProductPayeeAddRepo;
        _SetupTalentLookupProductPayeeUpdateRepo = SetupTalentLookupProductPayeeUpdateRepo;
        _SetupTalentLookupProductPayeeListRepo = SetupTalentLookupProductPayeeListRepo;
    }

    public List<SetupTalentLookupProductListPayeeEntity> GetRecordList(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message)
    {
        return _SetupTalentLookupProductPayeeListRepo.GetSPData(new { @PStkRoleId = searchContext.StakeholderRoleId, @PStkId = searchContext.StakeholderId, @PProductIdStr = searchContext.ProductString }, true, message, false).EntityList;
    }

    public SetupTalentLookupProductListPayeeEntity GetRecordDetail(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message)
    {
        MainViewModel<SetupTalentLookupProductListPayeeEntity> SetupTalentLookupProductListPayeeEntity = _SetupTalentLookupProductPayeeDetailRepo.GetSPData(new { @PPayee_id = searchContext.PayeeId, @pproduct_Str = searchContext.ProductString }, true, message);
        return SetupTalentLookupProductListPayeeEntity.EntityList != null ? SetupTalentLookupProductListPayeeEntity.EntityList.FirstOrDefault() : null;
    }

    public void Add(SetupTalentLookupProductListPayeeEntity addEntity, ExceptionMessage message)
    {
        message.OutParam = _SetupTalentLookupProductPayeeAddRepo.GetSPData(new
        {
            @PPct = addEntity.AllocationPercent,
            @PAction = BusinessUtilities.Add,
            @PProductid_str = addEntity.ProductString.ToDatabaseValue(),
            @PTalent_stk_role_id = addEntity.StakeholderRoleId,
            @PTalent_stk_id = addEntity.StakeholderId,
            @PPayee_stk_role_id_and_legacy_id = addEntity.PayeeCode.ToDatabaseValue(),
            @eff_dt = addEntity.EffectiveDateFormatted.ToDatabaseValue(),
            @exp_dt = addEntity.ExpirationDateFormatted.ToDatabaseValue(),
            @PPaymentMethod = addEntity.PymtMethodCode,
            @PPaymentDelivery = addEntity.PymtDeliveryCode,
            @PDescription = addEntity.Description.ToDatabaseValue()
        }, true, message).EntityList;
    }

    public SetupTalentLookupProductListPayeeEntity Update(SetupTalentLookupProductListPayeeEntity updateEntity, ExceptionMessage message)
    {
        message.OutParam = _SetupTalentLookupProductPayeeUpdateRepo.GetSPData(new
        {
            @PPayeeid_str = updateEntity.PayeeString.ToDatabaseValue(),
            @PPct = updateEntity.AllocationPercent,
            @PAction = BusinessUtilities.Edit,
            @PProductid_str = updateEntity.ProductString.ToDatabaseValue()
        }, true, message).EntityList;
        return updateEntity;
    }
}
#endregion
