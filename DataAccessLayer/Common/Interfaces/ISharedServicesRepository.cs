using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface ISharedServicesRepository : IGenericSPRepository<DateValidationEntity, npc_sp_par_validate_dayid_Result> { }
    public interface IContractGroupHeaderRepository : IGenericSPRepository<ContractGroupHeaderEntity, npc_sp_par_getcont_header_Result> { }
    public interface IPayeeEmailRepository : IGenericSPRepository<PayeeEmailEntity, npc_sp_par_payee_email_Result> { }
    public interface IUserDetailRepository : IGenericSPRepository<UserDetailEntity, npc_sp_com_getset_currentuser_Result> { }
    public interface IParticipantPDFRepository : IGenericSPRepository<ParticipantPDFEntity, npc_sp_par_get_payee_package_details_Result> { }
    public interface IBatchProcessErrorLogRepository : IGenericSPRepository<BatchErrorLogEntity, npc_sp_com_log_BatchProcessError_Result> { }
    public interface IGuildUserDetailRepository : IGenericSPRepository<UserDetailEntity, npc_sp_res_getset_prodcontractguild_user_Result> { }
    public interface IProductInfoRepository : IGenericSPRepository<ProductInfoEntity, npc_sp_res_getTV_getproductid_Result> { }
    public interface ICheckScreenAccessRepository : IGenericSPRepository<CheckScreenAccessEntity, npc_sp_res_chk_screen_access_Result> { }
    public interface IProductLowestLevelDetailRepository : IGenericSPRepository<ProductLowestLevelEntity, npc_sp_res_getset_prodchecklowestlevel_Result> { }
    public interface ITerritorySearchRepository : IGenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_res_getflyoff_tempterrlst_Result> { }
}