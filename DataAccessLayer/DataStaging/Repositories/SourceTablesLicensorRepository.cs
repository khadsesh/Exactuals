using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SourceTablesLicensorRepository : GenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_getsrctab_licsrclst_Result>, ISourceTablesLicensorRepository
    {
        public SourceTablesLicensorRepository() : base(DataStagingProcNames.SourceTableLicensorRepository)
        {
        }

        protected override List<SourceTablesLicensorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_licsrclst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesLicensorEntity
                    {
                        LicenseSourceCode = a.license_source_cd,
                        LicenseSourceDescription = a.license_source_desc
                    }).ToList();
        }
    }

    public class SourceTablesLicensorDetailRepository : GenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_getsrctab_licsrcdetail_Result>, ISourceTablesLicensorDetailRepository
    {
        public SourceTablesLicensorDetailRepository() : base(DataStagingProcNames.SourceTableLicensorDetailRepository)
        {
        }
        protected override List<SourceTablesLicensorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_licsrcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesLicensorEntity
                    {
                        LicenseSourceCode = a.license_source_cd,
                        LicenseSourceDescription = a.license_source_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_Dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.Revised_dt
                    }).ToList();
        }
    }

    public class SourceTablesLicensorAUDRepository : GenericSPRepository<SourceTablesLicensorEntity, npc_sp_stg_updsrctab_licsrcdetail_Result>, ISourceTablesLicensorAUDRepository
    {
        public SourceTablesLicensorAUDRepository() : base(DataStagingProcNames.SourceTableLicensorAUDRepository)
        {
        }
    }

    public class SourceTablesLicenseRepository : GenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_getsrctab_liclst_Result>, ISourceTablesLicenseRepository
    {
        public SourceTablesLicenseRepository() : base(DataStagingProcNames.SourceTableLicenseRepository)
        {
        }

        protected override List<SourceTablesLicenseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_liclst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesLicenseEntity
                    {
                        LicenseSourceCode = a.license_source_cd,
                        LicenseId = a.license_id,
                        LicenseCode = a.license_cd,
                        LicenseName = a.license_name,
                        FormatedEffectiveDate = a.eff_Dt,
                        FormatedExpireDate = a.exp_dt
                    }).ToList();
        }
    }

    public class SourceTablesLicenseDetailRepository : GenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_getsrctab_licdetail_Result>, ISourceTablesLicenseDetailRepository
    {
        public SourceTablesLicenseDetailRepository() : base(DataStagingProcNames.SourceTableLicenseDetailRepository)
        {

        }
        protected override List<SourceTablesLicenseEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_licdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesLicenseEntity
                    {
                        LicenseSourceCode = a.license_source_cd,
                        LicenseCode = a.license_cd,
                        LicenseName = a.license_name,
                        LicenseId = Convert.ToString(a.license_id),
                        FormatedEffectiveDate = a.eff_Dt,
                        FormatedExpireDate = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_Dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.Revised_dt,
                        MaxEffectiveDate = a.max_effdate
                    }).ToList();
        }
    }

    public class SourceTablesLicenseAUDRepository : GenericSPRepository<SourceTablesLicenseEntity, npc_sp_stg_updsrctab_licdetail_Result>, ISourceTablesLicenseAUDRepository
    {
        public SourceTablesLicenseAUDRepository() : base(DataStagingProcNames.SourceTableLicenseAUDRepository)
        {
        }
    }
}