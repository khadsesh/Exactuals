using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.Interfaces;
using DataAccessLayer.Residuals.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;

namespace BusinessLayer.Common
{
    public class BLSharedServices : IBLSharedServices
    {
        private readonly ISharedServicesRepository _SharedServicesRepo;
        private readonly IContractGroupHeaderRepository _ContractHeaderRepo;
        private readonly IUserDetailRepository _UserDetailRepository;
        private readonly IParticipantPDFRepository _ParticipantPDFRepo;
        private readonly IBatchProcessErrorLogRepository _BatchProcessErrorLogRepo;
        private readonly IGuildUserDetailRepository _GuildUserDetailRepo;
        private readonly IProductInfoRepository _ProductInfoRepo;
        private readonly ICheckScreenAccessRepository _CheckScreenAccessRepo;
        private readonly IResidualContractHeaderRepository _ResContractHeaderRepo;
        private readonly IProductLowestLevelDetailRepository _ProductLowestLevelDetailRepo;
        public readonly ITerritorySearchRepository _TerritorySearchRepo;
        public BLSharedServices()
        {
            _SharedServicesRepo = new SharedServicesRepository();
            _ContractHeaderRepo = new ContractGroupHeaderRepository();
            _UserDetailRepository = new UserDetailRepository();
            _ParticipantPDFRepo = new ParticipantPDFRepository();
            _BatchProcessErrorLogRepo = new BatchProcessErrorLogRepository();
            _GuildUserDetailRepo = new GuildUserDetailRepository();
            _ProductInfoRepo = new ProductInfoRepository();
            _CheckScreenAccessRepo = new CheckScreenAccessRepository();
            _ProductLowestLevelDetailRepo = new ProductLowestLevelDetailRepository();
            _TerritorySearchRepo = new TerritorySearchRepository();
            _ResContractHeaderRepo = new ResidualContractHeaderRepository();
        }

        public DateValidationEntity GetDateValidationResult(DateValidationEntity seartchContext, ExceptionMessage message)
        {
            if (seartchContext.IsValidDate == null) return (new DateValidationEntity());
            MainViewModel<DateValidationEntity> ModelData = _SharedServicesRepo.GetSPData(new { @Pdayid = seartchContext.IsValidDate }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ContractGroupHeaderEntity GetContractGroupHeder(ContractGroupHeaderEntity seartchContext, ExceptionMessage message)
        {
            MainViewModel<ContractGroupHeaderEntity> ModelData = _ContractHeaderRepo.GetSPData(new { @Pid = seartchContext.ContractId, @Pflag = seartchContext.CGFlag }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public UserDetailEntity GetUserDetail(UserDetailEntity seartchContext, ExceptionMessage message)
        {
            MainViewModel<UserDetailEntity> ModelData = _UserDetailRepository.GetSPData(new { @user_id = seartchContext.UserId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ParticipantPDFEntity GetParticipantPDF(ParticipantPDFEntity searchContext, ExceptionMessage message)
        {
            ParticipantPDFEntity ModelData = new ParticipantPDFEntity();
            string ContractPackagePath = ConfigurationManager.AppSettings["ContractPackagePath"];
            MainViewModel<ParticipantPDFEntity> ParticipantPDFEntity = _ParticipantPDFRepo.GetSPData(new
            {
                @payee_id = searchContext.PayeeId,
                @group_id = searchContext.GroupId,
                @day_id = searchContext.DayId
            }, message);
            if (ParticipantPDFEntity.EntityList != null)
            {
                if (ParticipantPDFEntity.EntityList.Count > 0)
                {
                    var FilePath = ContractPackagePath + ParticipantPDFEntity.EntityList.FirstOrDefault().FinalPackageFileName;
                    if (File.Exists(FilePath))
                    {
                        ModelData = ParticipantPDFEntity.EntityList != null ? ParticipantPDFEntity.EntityList.FirstOrDefault() : null;
                    }
                    else
                    {
                        message.Fail();
                        message.LastUserMessage = "The PDF statement package is not available!";
                    }
                }
                else
                {
                    message.Fail();
                    message.LastUserMessage = "The PDF statement package is not available!";
                }
            }
            else
            {
                message.Fail();
                message.LastUserMessage = "The PDF statement package is not available!";
            }
            return ModelData;
        }

        public List<ParticipantPDFEntity> GetParticipantPDFList(ParticipantPDFEntity searchContext, ExceptionMessage message)
        {
            List<ParticipantPDFEntity> ModelData = new List<ParticipantPDFEntity>();
            string ContractPackagePath = ConfigurationManager.AppSettings["ContractPackagePath"];
            MainViewModel<ParticipantPDFEntity> ParticipantPDFEntity = _ParticipantPDFRepo.GetSPData(new
            {
                @payee_id = searchContext.PayeeId,
                @group_id = searchContext.GroupId,
                @day_id = searchContext.DayId
            }, message);
            if (ParticipantPDFEntity.EntityList != null)
                return ParticipantPDFEntity.EntityList;
            else
            {
                message.Fail();
                message.LastUserMessage = "The PDF statement package is not available!";
            }
            return ModelData;
        }

        public void LogBatchProcessError(BatchErrorLogEntity entity, ExceptionMessage message)
        {
            _BatchProcessErrorLogRepo.SaveUpdateDeleteSPData(new { @batch_id = entity.BatchId, @contract_id = entity.ContractId, @stmt_id = entity.StmtId, @comments = entity.Comments, @error_cd = entity.ErrorCode }, message);
        }

        public UserDetailEntity GetGuildUserDetail(UserDetailEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<UserDetailEntity> ModelData = _GuildUserDetailRepo.GetSPData(new { @user_id = searchContext.UserId }, false, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ProductInfoEntity GetProductInfo(ProductInfoEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProductInfoEntity> ModelData = _ProductInfoRepo.GetSPData(new { @Ppicnbr = searchContext.PictureNumber }, false, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public CheckScreenAccessEntity CheckScreenAccess(CheckScreenAccessEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<CheckScreenAccessEntity> ModelData = _CheckScreenAccessRepo.GetSPData(new { @system_userid = searchContext.CurrentUser, @window_tag = searchContext.WinTagId }, new { @status = searchContext.Status }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ResidualContractHeaderEntity GetResidualContractHeader(ResidualContractHeaderEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ResidualContractHeaderEntity> ModelData = _ResContractHeaderRepo.GetSPData(new
            {
                @Pguild_stk_role_id = searchContext.GuildStkRoleId,
                @Pcontract_version_id = searchContext.ContractVersionId,
                @Pmode = searchContext.Mode
            }, false, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ProductLowestLevelEntity GetProductLowestLevelDetail(ProductLowestLevelEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProductLowestLevelEntity> ModelData = _ProductLowestLevelDetailRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<FinancialTblsTerritoryCodesEntity> TerritorySearchRes(FinancialTblsTerritoryCodesEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pterr_template_id = searchContext.TerritoryId,
                @root_terr_cd = searchContext.RootTerritory
            };
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _TerritorySearchRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

    }
}