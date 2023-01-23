using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLSharedServices
    {
        DateValidationEntity GetDateValidationResult(DateValidationEntity SearchContext, ExceptionMessage message);
        ContractGroupHeaderEntity GetContractGroupHeder(ContractGroupHeaderEntity SearchContext, ExceptionMessage message);
        UserDetailEntity GetUserDetail(UserDetailEntity SearchContext, ExceptionMessage message);
        ParticipantPDFEntity GetParticipantPDF(ParticipantPDFEntity SearchContext, ExceptionMessage message);
        List<ParticipantPDFEntity> GetParticipantPDFList(ParticipantPDFEntity SearchContext, ExceptionMessage message);
        void LogBatchProcessError(BatchErrorLogEntity SearchContext, ExceptionMessage message);
        UserDetailEntity GetGuildUserDetail(UserDetailEntity searchContext, ExceptionMessage message);
        ProductInfoEntity GetProductInfo(ProductInfoEntity searchContext, ExceptionMessage message);
        CheckScreenAccessEntity CheckScreenAccess(CheckScreenAccessEntity searchContext, ExceptionMessage message);
        ResidualContractHeaderEntity GetResidualContractHeader(ResidualContractHeaderEntity searchContext, ExceptionMessage message);
        ProductLowestLevelEntity GetProductLowestLevelDetail(ProductLowestLevelEntity searchContext, ExceptionMessage message);
        List<FinancialTblsTerritoryCodesEntity> TerritorySearchRes(FinancialTblsTerritoryCodesEntity searchContext, ExceptionMessage message);
    }
}