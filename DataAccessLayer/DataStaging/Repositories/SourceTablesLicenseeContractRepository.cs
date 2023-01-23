using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SourceTablesLicenseeContractRepository : GenericSPRepository<SourceTablesLicenseeContractEntity, npc_sp_stg_getsrctab_liccontlst_Result>, ISourceTablesLicenseeContractRepository
    {
        public SourceTablesLicenseeContractRepository() : base(DataStagingProcNames.SourceTablesLicenseeContractRepository)
        {
        }

        protected override List<SourceTablesLicenseeContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_liccontlst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesLicenseeContractEntity
                    {
                        LicenseeContractId = a.licensee_contract_id,
                        LicenseId = a.license_id,
                        LicenseeSourceCode = a.license_source_cd,
                        LicenseeCode = a.license_cd,
                        LicenseeName = a.license_name,
                        ContractSourceCode = a.contract_source_cd,
                        ContractCode = a.contract_cd,
                        ContractDesc = a.contract_desc,
                        ContractId = a.contract_id,
                    }).ToList();
        }
    }
}
