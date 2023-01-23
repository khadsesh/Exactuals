using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLSetupTalentLookupPymtHolds
    {
        List<SetupTalentLookupPymtHoldsEntity> GetRecordList(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message);
        SetupTalentLookupPymtHoldsEntity GetRecordDetail(SetupTalentLookupPymtHoldsEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupTalentLookupProductList
    {
        List<SetupTalentLookupProductListEntity> GetRecordList(SetupTalentLookupProductListEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupTalentLookupProductListPayeeUpdate
    {
        List<SetupTalentLookupProductListPayeeEntity> GetRecordList(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message);
        SetupTalentLookupProductListPayeeEntity GetRecordDetail(SetupTalentLookupProductListPayeeEntity searchContext, ExceptionMessage message);
        void Add(SetupTalentLookupProductListPayeeEntity addEntity, ExceptionMessage message);
        SetupTalentLookupProductListPayeeEntity Update(SetupTalentLookupProductListPayeeEntity updateEntity, ExceptionMessage message);
    }
}