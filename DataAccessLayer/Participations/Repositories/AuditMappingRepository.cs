using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;


namespace DataAccessLayer.Participations.Repositories
{
    public class AuditMappingAccessRightsRepository : GenericSPRepository<AuditMappingEntity, u_Is_User_In_Role_Result>, IAuditMappingAccessRightsRepository
    {
        public AuditMappingAccessRightsRepository() : base(ParProcNames.AuditMappingAccessRights)
        {
        }

        protected override List<AuditMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<u_Is_User_In_Role_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingEntity
                    {
                        AllowAccess = a.No_column_name1
                    }).ToList();
        }
    }

    public class AuditMappingDownloadFileRepository : GenericSPRepository<AuditMappingEntity, U_GET_DS_MAPPING_DATA_Result>, IAuditMappingDownloadFileRepository
    {
        public AuditMappingDownloadFileRepository() : base(ParProcNames.AuditMappingDownloadFile)
        {
        }

        protected override List<AuditMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<U_GET_DS_MAPPING_DATA_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingEntity
                    {
                        Query = a.QUERY1,
                        TabName = a.TABNAME
                    }).ToList();
        }
    }

    public class AuditMappingFiscalCalendarRepository : GenericSPRepository<AuditMappingFiscalCalendarEntity, ams_fiscalcalendar_Result>, IAuditMappingFiscalCalendarRepository
    {
        public AuditMappingFiscalCalendarRepository() : base(null)
        {
        }

        protected override List<AuditMappingFiscalCalendarEntity> SetEntityResult(ExceptionMessage message, IEnumerable<ams_fiscalcalendar_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingFiscalCalendarEntity
                    {
                        ParisDayId = a.paris_day_id,
                        PpcFiscalPeriod = a.ppc_fiscal_period,
                        CalendarDate = a.CAL_DT
                    }).ToList();
        }
    }

    public class AuditMappingSAPParisFilterRepository : GenericSPRepository<AuditMappingSAPParisFilterEntity, SAP_ZTPARIS_ACC_FILT_Result>, IAuditMappingSAPParisFilterRepository
    {
        public AuditMappingSAPParisFilterRepository() : base(null)
        {
        }

        protected override List<AuditMappingSAPParisFilterEntity> SetEntityResult(ExceptionMessage message, IEnumerable<SAP_ZTPARIS_ACC_FILT_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingSAPParisFilterEntity
                    {
                        SapAccount = a.SAP_ACCOUNT,
                        AddedFp = a.ADDED_FP,
                        RemovedFp = a.REMOVED_FP
                    }).ToList();
        }
    }

    public class AuditMappingExcludedCompanyRepository : GenericSPRepository<AuditMappingExcludedCompanyEntity, SAP_EXCLUDED_COMPANY_CODES_Result>, IAuditMappingExcludedCompanyRepository
    {
        public AuditMappingExcludedCompanyRepository() : base(null)
        {
        }

        protected override List<AuditMappingExcludedCompanyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<SAP_EXCLUDED_COMPANY_CODES_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingExcludedCompanyEntity
                    {
                        CompanyCode = a.COMPANY_CODE,
                        AddedFp = a.ADDED_FP,
                        RemovedFp = a.REMOVED_FP,
                        MNotes = a.M_NOTES
                    }).ToList();
        }
    }

    public class AuditMappingExcludedChargeEntityRepository : GenericSPRepository<AuditMappingExcludedChargeEntity, FIS_EXCLUDED_CHARGE_ENTITY_Result>, IAuditMappingExcludedChargeEntityRepository
    {
        public AuditMappingExcludedChargeEntityRepository() : base(null)
        {
        }

        protected override List<AuditMappingExcludedChargeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<FIS_EXCLUDED_CHARGE_ENTITY_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingExcludedChargeEntity
                    {
                        ChargeEntity = a.CHARGE_ENTITY,
                        AddedDate = a.ADDED_DATE,
                        RemovedDate = a.REMOVED_DATE
                    }).ToList();
        }
    }

    public class AuditMappingSectionR2mRepository : GenericSPRepository<AuditMappingSectionR2mEntity, DS_SECTION_R2M_CD_Result>, IAuditMappingSectionR2mRepository
    {
        public AuditMappingSectionR2mRepository() : base(null)
        {
        }

        protected override List<AuditMappingSectionR2mEntity> SetEntityResult(ExceptionMessage message, IEnumerable<DS_SECTION_R2M_CD_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingSectionR2mEntity
                    {
                        SectionId = a.SECTION_ID,
                        SectionCode = a.SECTION_CODE,
                        R2mCode = a.R2M_CD
                    }).ToList();
        }
    }

    public class AuditMappingSectionItemsRepository : GenericSPRepository<AuditMappingSectionItemsEntity, DS_SECTION_ITEMS_Result>, IAuditMappingSectionItemsRepository
    {
        public AuditMappingSectionItemsRepository() : base(null)
        {
        }

        protected override List<AuditMappingSectionItemsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<DS_SECTION_ITEMS_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingSectionItemsEntity
                    {
                        SectionId = a.SECTION_ID,
                        SectionCode = a.SECTION_CODE,
                        ItemCode = a.ITEM_CD
                    }).ToList();
        }
    }

    public class AuditMappingFiscalToParisR2mRepository : GenericSPRepository<AuditMappingFiscalToParisR2mEntity, FIS_TO_PARIS_R2M_MAPPING_Result>, IAuditMappingFiscalToParisR2mRepository
    {
        public AuditMappingFiscalToParisR2mRepository() : base(null)
        {
        }

        protected override List<AuditMappingFiscalToParisR2mEntity> SetEntityResult(ExceptionMessage message, IEnumerable<FIS_TO_PARIS_R2M_MAPPING_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingFiscalToParisR2mEntity
                    {
                        R2mCode = a.r2m_cd,
                        R2mDescription = a.r2m_desc,
                        FiscalMediaDescription = a.fis_media_desc,
                        FiscalMediaId = a.FIS_media_id
                    }).ToList();
        }
    }

    public class AuditMappingGlHistoryRepository : GenericSPRepository<AuditMappingGlHistoryEntity, tc_gl_hist_Result>, IAuditMappingGlHistoryRepository
    {
        public AuditMappingGlHistoryRepository() : base(null)
        {
        }

        protected override List<AuditMappingGlHistoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<tc_gl_hist_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingGlHistoryEntity
                    {
                        GlSourceCode = a.gl_source_cd,
                        GlCode = a.gl_cd,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        GlDescription = a.gl_desc,
                        R2mCode = a.r2m_cd,
                        ReverseSignIndicator = a.reverse_sign_ind,
                        ExcludeItemMappingIndicator = a.exclude_item_mapping_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        TerritoryCode = a.terr_cd,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ExcludeLoadIndicator = a.exclude_load_ind,
                        R2mCodeOverrideIndicator = a.r2m_cd_override_ind,
                        TerritoryCodeOverrideIndicator = a.terr_cd_override_ind
                    }).ToList();
        }
    }

    public class AuditMappingParisDayIdToFiscalRepository : GenericSPRepository<AuditMappingParisDayIdToFiscalEntity, PARIS_DAY_ID_TO_FIS_YEARMONTH_Result>, IAuditMappingParisDayIdToFiscalRepository
    {
        public AuditMappingParisDayIdToFiscalRepository() : base(null)
        {
        }

        protected override List<AuditMappingParisDayIdToFiscalEntity> SetEntityResult(ExceptionMessage message, IEnumerable<PARIS_DAY_ID_TO_FIS_YEARMONTH_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingParisDayIdToFiscalEntity
                    {
                        YearMonth = a.YearMonth,
                        ParisDayId = a.PARIS_DAY_ID
                    }).ToList();
        }
    }

    public class AuditMappingUpdateMappingRepository : GenericSPRepository<AuditMappingEntity, U_UPDATE_DRILL_DOWN_MAPPING_Result>, IAuditMappingUpdateMappingRepository
    {
        public AuditMappingUpdateMappingRepository() : base(ParProcNames.AuditMappingUpdateMapping)
        {
        }
    }

    public class AuditMappingSectionStmtItemsRepository : GenericSPRepository<AuditMappingSectionStmtItemsEntity, DS_SECTION_STMT_ITEMS_Result>, IAuditMappingSectionStmtItemsRepository
    {
        public AuditMappingSectionStmtItemsRepository() : base(null)
        {
        }

        protected override List<AuditMappingSectionStmtItemsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<DS_SECTION_STMT_ITEMS_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingSectionStmtItemsEntity
                    {
                        SectionId = a.SECTION_ID,
                        SectionCode = a.SECTION_CODE,
                        StmtItemCode = a.STMT_ITEM_CD
                    }).ToList();
        }
    }

    public class AuditMappingR2mCodesRepository : GenericSPRepository<AuditMappingR2mCodesEntity, tc_r2m_Result>, IAuditMappingR2mCodesRepository
    {
        public AuditMappingR2mCodesRepository() : base(null)
        {
        }

        protected override List<AuditMappingR2mCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<tc_r2m_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingR2mCodesEntity
                    {
                        R2mCode = a.r2m_cd,
                        R2mDescription = a.r2m_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        DefaultR2mCode = a.default_r2m_ind
                    }).ToList();
        }
    }

    public class AuditMappingR2mGroupsRepository : GenericSPRepository<AuditMappingR2mGroupsEntity, tp_r2m_group_item_Result>, IAuditMappingR2mGroupsRepository
    {
        public AuditMappingR2mGroupsRepository() : base(null)
        {
        }

        protected override List<AuditMappingR2mGroupsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<tp_r2m_group_item_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingR2mGroupsEntity
                    {
                        R2mGroupCode = a.r2m_group_cd,
                        R2mCode = a.r2m_cd,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class AuditMappingSectionR2mCharmRepository : GenericSPRepository<AuditMappingSectionR2mCharmEntity, DS_SECTION_R2M_CD_CHARM_Result>, IAuditMappingSectionR2mCharmRepository
    {
        public AuditMappingSectionR2mCharmRepository() : base(null)
        {
        }

        protected override List<AuditMappingSectionR2mCharmEntity> SetEntityResult(ExceptionMessage message, IEnumerable<DS_SECTION_R2M_CD_CHARM_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingSectionR2mCharmEntity
                    {
                        SectionId = a.SECTION_ID,
                        SectionCode = a.SECTION_CODE,
                        R2mCode = a.R2M_CD
                    }).ToList();
        }
    }

    public class AuditMappingGLItemHierarchyRepository : GenericSPRepository<AuditMappingGLItemHierarchyEntity, tmp_tc_gl_item_hierarchy_Result>, IAuditMappingGLItemHierarchyRepository
    {
        public AuditMappingGLItemHierarchyRepository() : base(null)
        {
        }

        protected override List<AuditMappingGLItemHierarchyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<tmp_tc_gl_item_hierarchy_Result> spResult)
        {
            return (from a in spResult
                    select new AuditMappingGLItemHierarchyEntity
                    {
                        OverarchingParentItemCode = a.overarching_parent_item_cd,
                        ParentItemCode = a.parent_item_cd,
                        ChildItemCode = a.child_item_cd,
                        ParentLevelNumber = a.parent_level_nbr,
                        ItemLevel = a.itemlevel,
                        CategoryID = a.CategoryID,
                        ItemPath = a.ItemPath,
                        LowestItem = a.LOWEST_ITEM,
                        HighestItem = a.HIGHEST_ITEM,
                        MappedGLCodes = a.MAPPED_GL_CODES,
                        MappedSAPGLCodes = a.MAPPED_SAP_GL_CODES
                    }).ToList();
        }
    }
}