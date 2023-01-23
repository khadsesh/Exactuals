using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSourceTablesLicenseeContract : IBLSourceTablesLicenseeContract
    {
        private readonly ISourceTablesLicenseeContractRepository _SourceTablesLicenseeContractRepo;
        public BLSourceTablesLicenseeContract(ISourceTablesLicenseeContractRepository SourceTablesLicenseeContractRepo)
        {
            _SourceTablesLicenseeContractRepo = SourceTablesLicenseeContractRepo;
        }
        public List<SourceTablesLicenseeContractEntity> GetRecordList(SourceTablesLicenseeContractEntity entity, ExceptionMessage message)
        {
            return _SourceTablesLicenseeContractRepo.GetSPData(new
            {
                @Plicense_source_Cd = entity.LicenseeSourceCode,
                @Plicense_Cd = entity.LicenseeCode,
                @Plicense_desc = entity.LicenseeDesc,
                @PContract_source_Cd = entity.ContractSourceCode,
                @Pcontract_Cd = entity.ContractCode,
                @Pcontract_Desc = entity.ContractDesc,
                @PAsofdate = entity.FormatedAsOfDate,
                @PSortType = entity.SortType,
                @Pshow_all_ind = entity.ShowAllIndicator,
                @PDir = entity.Direction,
                @POld_lic_source_cd = entity.OldLicenceSourceCode,
                @POld_license_cd = entity.OldLicenseCode,
                @POld_lic_contract_id = entity.OldLicenseContractId,
                @PDebug = DBNull.Value
            }, true, message).EntityList;
        }
    }
}
