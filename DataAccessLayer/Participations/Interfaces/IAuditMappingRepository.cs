using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IAuditMappingAccessRightsRepository : IGenericSPRepository<AuditMappingEntity, u_Is_User_In_Role_Result> { }
    public interface IAuditMappingDownloadFileRepository : IGenericSPRepository<AuditMappingEntity, U_GET_DS_MAPPING_DATA_Result> { }
    public interface IAuditMappingFiscalCalendarRepository : IGenericSPRepository<AuditMappingFiscalCalendarEntity, ams_fiscalcalendar_Result> { }
    public interface IAuditMappingSAPParisFilterRepository : IGenericSPRepository<AuditMappingSAPParisFilterEntity, SAP_ZTPARIS_ACC_FILT_Result> { }
    public interface IAuditMappingExcludedCompanyRepository : IGenericSPRepository<AuditMappingExcludedCompanyEntity, SAP_EXCLUDED_COMPANY_CODES_Result> { }
    public interface IAuditMappingExcludedChargeEntityRepository : IGenericSPRepository<AuditMappingExcludedChargeEntity, FIS_EXCLUDED_CHARGE_ENTITY_Result> { }
    public interface IAuditMappingSectionR2mRepository : IGenericSPRepository<AuditMappingSectionR2mEntity, DS_SECTION_R2M_CD_Result> { }
    public interface IAuditMappingSectionItemsRepository : IGenericSPRepository<AuditMappingSectionItemsEntity, DS_SECTION_ITEMS_Result> { }
    public interface IAuditMappingFiscalToParisR2mRepository : IGenericSPRepository<AuditMappingFiscalToParisR2mEntity, FIS_TO_PARIS_R2M_MAPPING_Result> { }
    public interface IAuditMappingGlHistoryRepository : IGenericSPRepository<AuditMappingGlHistoryEntity, tc_gl_hist_Result> { }
    public interface IAuditMappingParisDayIdToFiscalRepository : IGenericSPRepository<AuditMappingParisDayIdToFiscalEntity, PARIS_DAY_ID_TO_FIS_YEARMONTH_Result> { }
    public interface IAuditMappingUpdateMappingRepository : IGenericSPRepository<AuditMappingEntity, U_UPDATE_DRILL_DOWN_MAPPING_Result> { }
    public interface IAuditMappingSectionStmtItemsRepository : IGenericSPRepository<AuditMappingSectionStmtItemsEntity, DS_SECTION_STMT_ITEMS_Result> { }
    public interface IAuditMappingR2mCodesRepository : IGenericSPRepository<AuditMappingR2mCodesEntity, tc_r2m_Result> { }
    public interface IAuditMappingR2mGroupsRepository : IGenericSPRepository<AuditMappingR2mGroupsEntity, tp_r2m_group_item_Result> { }
    public interface IAuditMappingSectionR2mCharmRepository : IGenericSPRepository<AuditMappingSectionR2mCharmEntity, DS_SECTION_R2M_CD_CHARM_Result> { }
    public interface IAuditMappingGLItemHierarchyRepository : IGenericSPRepository<AuditMappingGLItemHierarchyEntity, tmp_tc_gl_item_hierarchy_Result> { }
}