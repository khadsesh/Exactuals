using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Repositories;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Participations;
using DataAccessLayer.Participations.DBEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;

namespace DataAccessLayer.Common.Repositories
{
    public class AutocompleteRepository : AutocompleteGenericRepository, IAutocompleteRepository
    {
        public List<AutoCompleteItem> GetApplicationList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getsec_appl_Result> spResult = GetSPData<npc_sp_com_getsec_appl_Result>(CommonProcNames.AutocompleteRepositoryGetApplicationList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.application_desc, ItemValue = a.application_id, }).ToList();
        }

        public List<AutoCompleteItem> GetRoleList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getsec_role_Result> spResult = GetSPData<npc_sp_com_getsec_role_Result>(CommonProcNames.AutocompleteRepositoryGetRoleList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.role_desc,
                        ItemValue = a.role_id,
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemCodeList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGetSystemCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd == null ? a.system_code_desc : a.common_cd + " - " + a.system_code_desc,
                        ItemValue = a.system_cd,
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemCodeListDescription(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGetSystemCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.system_code_desc,
                        ItemValue = a.system_cd,
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemCodeListCommonCode(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGetSystemCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = a.system_cd,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetReportList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_res_getproc_reporting_group_Result> spResult = GetSPData<npc_sp_res_getproc_reporting_group_Result>(CommonProcNames.AutocompleteRepositoryGetReportList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.rpt_desc,
                        ItemValue = a.rpt_group_cd,
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemCodeNetList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_syscode_net_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_net_Result>(CommonProcNames.AutocompleteRepositoryGetSystemCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd + " - " + a.system_code_desc,
                        ItemValue = a.system_cd,
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemCodesList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getsys_code_Result> spResult = GetSPData<npc_sp_com_getsys_code_Result>(CommonProcNames.AutocompleteRepositoryGetProductLengthList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = a.system_cd,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMktR2MList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_r2m_Result> spResult = GetSPData<npc_sp_com_getmkt_r2m_Result>(CommonProcNames.AutocompleteRepositoryGetMktR2MList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.r2m_cd + " - " + a.r2m_desc,
                        ItemValue = a.r2m_cd,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMktR2MListDescription(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_r2m_Result> spResult = GetSPData<npc_sp_com_getmkt_r2m_Result>(CommonProcNames.AutocompleteRepositoryGetMktR2MList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.r2m_desc,
                        ItemValue = a.r2m_cd,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMktR2MListCode(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_r2m_Result> spResult = GetSPData<npc_sp_com_getmkt_r2m_Result>(CommonProcNames.AutocompleteRepositoryGetMktR2MList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.r2m_cd,
                        ItemValue = a.r2m_cd,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMktCodeList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getmkt_codelist_Result> spResult = GetSPData<npc_sp_com_getmkt_codelist_Result>(CommonProcNames.AutocompleteRepositoryGetMktCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.code + " - " + a.description,
                        ItemValue = a.code

                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetUserAssignList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters);
            List<npc_sp_com_getsec_userreassignlst_Result> spResult = GetSPData<npc_sp_com_getsec_userreassignlst_Result>(CommonProcNames.AutocompleteRepositoryGetUserAssignList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid

                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetUserAssignResidualList(ExceptionMessage message)
        {
            List<npc_sp_com_getsec_userreassignlst_Result> spResult = GetSPData<npc_sp_com_getsec_userreassignlst_Result>(CommonProcNames.AutocompleteRepositoryGetUserAssignResidualList, null, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid

                    }).ToList();
        }

        public List<AutoCompleteComplexItem> GetProductLocationTaxList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getprd_locdetail_taxdesc_Result> spResult = GetSPData<npc_sp_com_getprd_locdetail_taxdesc_Result>(CommonProcNames.AutocompleteRepositoryGetProductLocationTaxList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    {
                        ItemData = a.pay_tax_desc,
                        ItemValue = a.pay_tax_cd,
                        ItemAbbreviation = a.pay_tax_abbr
                    }).ToList();
        }

        public List<AutoCompleteItem> GetProductTitleList(object inputparameters, ExceptionMessage message)
        {
            ProductTitleRepository prodTitle = new ProductTitleRepository();
            MainViewModel<ProductDetail> ModelData = prodTitle.GetSPData(inputparameters, false, message);
            return (from a in ModelData.EntityList
                    select new AutoCompleteItem
                    {
                        ItemData = a.ProductTitle
                    }).Take(50).ToList();
        }

        public List<AutoCompleteItem> GetMktSystemCodeList(object inputParameters, ExceptionMessage message)
        {
            List<AutoCompleteItem> listItems = new List<AutoCompleteItem>();
            var paramArr = SetParams(inputParameters, true);
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGroupTypeReasonList, inputParameters, false, message);
            switch (((System.Data.SqlClient.SqlParameter)paramArr[0]).Value.ToString())
            {
                case "PART_GROUP_TYPE":
                case "PART_JOB_CATEGORY":
                case "FINANCIAL_INDEX":
                case "INDEX_RATE_SOURCE":
                case "INDEX_RATE_FREQ":
                case "APPLY_PCT_TO":
                case "FREE_WINDOW_TYPE":
                    listItems = (from a in spResult
                                 select new AutoCompleteItem
                                 {
                                     ItemData = a.system_code_desc,
                                     ItemValue = a.system_cd,
                                 }).ToList();
                    break;
                case "HOLD_TYPE":
                case "DEPT":
                    listItems = (from a in spResult
                                 select new AutoCompleteItem
                                 {
                                     ItemData = a.common_cd,
                                     ItemValue = a.system_cd,
                                 }).ToList();
                    break;
            }
            return listItems;
        }

        public List<AutoCompleteItem> GetStakeHolderOnHoldAddressList(object inputParameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputParameters, true);
            List<npc_sp_com_getstk_holdaddrlst_Result> spResult = GetSPData<npc_sp_com_getstk_holdaddrlst_Result>(CommonProcNames.AutocompleteRepositoryStakeHolderAddressList, inputParameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.Address + " - " + a.address_id, // revisit the code based on the suggestion from the telerik 
                        ItemValue = a.address_id
                    }).ToList();
        }

        public List<AutoCompleteItem> GetContractPayeeList(object inputParameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputParameters, true);
            List<npc_sp_par_getset_conpayeelst_Result> spResult = GetSPData<npc_sp_par_getset_conpayeelst_Result>(CommonProcNames.AutocompleteRepositoryContractPayeeList, inputParameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.Payee,
                        ItemValue = a.payee_id
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetGLLocationList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getgl_dbloclst_Result> spResult = GetSPData<npc_sp_com_getgl_dbloclst_Result>(CommonProcNames.AutocompleteRepositoryGetGLLocationList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.db_location,
                        ItemValue = a.db_location_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetGLLocationDescList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getgl_dbloclst_Result> spResult = GetSPData<npc_sp_com_getgl_dbloclst_Result>(CommonProcNames.AutocompleteRepositoryGetGLLocationList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.db_location_desc,
                        ItemValue = a.db_location_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetGLSourceList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getgl_srclst_Result> spResult = GetSPData<npc_sp_com_getgl_srclst_Result>(CommonProcNames.AutocompleteRepositoryGetGLSourceList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.gl_source_desc,
                        ItemValue = a.gl_source_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetWindowTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getsec_winbytype_Result> spResult = GetSPData<npc_sp_com_getsec_winbytype_Result>(CommonProcNames.AutocompleteRepositoryWindowTypeList + _parametersSeq.ToString(), inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.window_desc,
                        ItemValue = a.window_id
                    }).ToList();
        }

        public List<AutoCompleteComplexItem> GetStakeHolderOnHoldReleaseDates(object inputParameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputParameters, true);
            List<npc_sp_par_getset_con_onhold_release_asofdate_Result> spResult = GetSPData<npc_sp_par_getset_con_onhold_release_asofdate_Result>(CommonProcNames.AutocompleteRepositoryStakeHolderOnHoldReleaseDate, inputParameters, false, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    {
                        ItemData = a.period_end,
                        ItemValue = Convert.ToString(a.day_id),
                        ItemAbbreviation = Convert.ToString(a.default_ind)
                    }).OrderByDescending(o => o.ItemAbbreviation).ToList();
        }

        public List<AutoCompleteStrItem> GetTerritoryLangList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_geteraterr_typelang_Result> spResult = GetSPData<npc_sp_com_geteraterr_typelang_Result>(CommonProcNames.AutocompleteGetTerritoryTypeLang + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.lang_nm,
                        ItemValue = a.lang_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetTerritoryTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_geteraterr_typelang_Result> spResult = GetSPData<npc_sp_com_geteraterr_typelang_Result>(CommonProcNames.AutocompleteGetTerritoryTypeLang + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.terr_type_desc,
                        ItemValue = a.terr_type_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetTerritoryGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_flysrc_eraterr_Result> spResult = GetSPData<npc_sp_com_flysrc_eraterr_Result>(CommonProcNames.AutocompleteGetTerritoryGroupList + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.short_nm,
                        ItemValue = a.terr_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSystemFrequencySourceCodes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = a.system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemCalendarSourceCodes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.cal_source_desc + " (" + a.cal_source_cd + ")",
                        ItemValue = a.cal_source_cd

                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemCalendarSourceCodesValue(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.cal_source_cd,
                        ItemValue = a.cal_source_cd

                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetTableColumnNames(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_com_getcolumns_Result> spResult = GetSPData<npc_sp_com_getcolumns_Result>(CommonProcNames.GetTableColumnNames, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.COLUMN_NAME,
                        ItemValue = a.CNAME,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetUserList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getque_userlst_Result> spResult = GetSPData<npc_sp_com_getque_userlst_Result>(CommonProcNames.AutocompleteGetUserList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMarketGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getmkt_grplist_Result> spResult = GetSPData<npc_sp_com_getmkt_grplist_Result>(CommonProcNames.AutocompleteRepositoryMarketGroupList + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.r2m_group_desc + " (" + a.r2m_group_cd + ")",
                        ItemValue = a.r2m_group_cd,
                        Sort = a.r2m_group_desc
                    }).ToList();
        }

        public List<AutoCompleteItem> GetActivityList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getque_activitylist_Result> spResult = GetSPData<npc_sp_com_getque_activitylist_Result>(CommonProcNames.AutocompleteGetActivityList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.activity_desc,
                        ItemValue = a.activity_id
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetGLCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_flysrc_glacctsrch_Result> spResult = GetSPData<npc_sp_com_flysrc_glacctsrch_Result>(CommonProcNames.AutocompleteGetGLCodeList + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.gl_cd,
                        ItemValue = a.gl_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetDaysIntervalList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getfin_intratecalper_Result> spResult = GetSPData<npc_sp_com_getfin_intratecalper_Result>(CommonProcNames.AutocompleteRepositorGetDaysIntervalList + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.conversion_date,
                        ItemValue = a.No_column_name1
                    }).ToList();
        }

        public List<AutoCompleteComplexItem> GetComplexSystemCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGetSystemCodeList + _parametersSeq.ToString(), inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = Convert.ToString(a.system_cd),
                        ItemAbbreviation = a.system_code_desc
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodesDescription(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_desc
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodesFeeder(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.feeder_system_desc,
                        ItemValue = a.feeder_system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetCalcMasterR2MSourceList(ExceptionMessage message)
        {
            List<npc_sp_stg_HVARMaint_sourcecds_Result> spResult = GetSPData<npc_sp_stg_HVARMaint_sourcecds_Result>(CommonProcNames.AutocompleteGetSourceList, new { }, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetTemplateTerritoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_gettemp_terrLst_Result> spResult = GetSPData<npc_sp_par_gettemp_terrLst_Result>(CommonProcNames.AutocompleteGetTemplateTerritoryList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.terr_template_desc,
                        ItemValue = a.terr_template_id
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSuspendedSourceCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsuspnd_codelist_Result> spResult = GetSPData<npc_sp_stg_getsuspnd_codelist_Result>(CommonProcNames.AutocompleteGetSuspendedSourceCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSuspendedScheduleDateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsuspnd_schedlist_Result> spResult = GetSPData<npc_sp_stg_getsuspnd_schedlist_Result>(CommonProcNames.AutocompleteGetSuspendedScheduleDateList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.format_day_id,
                        ItemValue = a.schedule_id
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSuspendedScheduleDateTimeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsuspnd_schedlist_Result> spResult = GetSPData<npc_sp_stg_getsuspnd_schedlist_Result>(CommonProcNames.AutocompleteGetSuspendedScheduleDateList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.source_schedule_date_time,
                        ItemValue = a.source_schedule_id
                    }).ToList();
        }

        public List<AutoCompleteItem> GetSuspendedSortList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getfldsrc_srcerrcollist_Result> spResult = GetSPData<npc_sp_stg_getfldsrc_srcerrcollist_Result>(CommonProcNames.AutocompleteGetSuspendedSortList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.col_heading,
                        ItemValue = a.sequence_nbr
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetFeederSystemSourceCodes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.feeder_system_desc + " (" + a.feeder_system_cd + ")",
                        ItemValue = a.feeder_system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetCalcMasterSourcePriorPeriod(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_HVARMaintRatesDisp_Result> spResult = GetSPData<npc_sp_stg_HVARMaintRatesDisp_Result>(CommonProcNames.AutocompleteGetCalcMasterSourcePriorPeriod, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.PriorPeriod,
                        ItemValue = a.PriorPeriod
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetFeederSystemList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.feeder_system_desc + " (" + a.feeder_system_cd + ")",
                        ItemValue = a.feeder_system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetDataStagingConsoleUserList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getdsa_console_user_list_Result> spResult = GetSPData<npc_sp_stg_getdsa_console_user_list_Result>(CommonProcNames.AutocompleteGetConsoleUserList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid
                    }).ToList();
        }

        public List<AutoCompleteItem> GetDataStagingConsoleActionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getdsa_console_action_list_Result> spResult = GetSPData<npc_sp_stg_getdsa_console_action_list_Result>(CommonProcNames.AutocompleteGetConsoleActionList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.short_nm,
                        ItemValue = a.system_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetDataStagingConsoleStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getdsa_console_status_list_Result> spResult = GetSPData<npc_sp_stg_getdsa_console_status_list_Result>(CommonProcNames.AutocompleteGetConsoleStatusList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = a.system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetRevenueExpenseSourceCode(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_revexpsrccode_Result> spResult = GetSPData<npc_sp_stg_gettds_revexpsrccode_Result>(CommonProcNames.GetRevenueExpenseSourceCode, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_cd
                    }).ToList();
        }

        public List<AutoCompleteComplexItem> GetRevenueExpenseScheduleDate(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_revexpscheddate_Result> spResult = GetSPData<npc_sp_stg_gettds_revexpscheddate_Result>(CommonProcNames.GetRevenueExpenseScheduleDate, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    {
                        ItemData = a.format_day_id,
                        ItemValue = Convert.ToString(a.day_id),
                        ItemAbbreviation = Convert.ToString(a.schedule_id),
                        Sort = a.valid_ind
                    }).ToList();
        }

        public List<AutoCompleteComplexItem> GetRevenueExpenseScheduleDateTime(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_revexpscheddatetime_Result> spResult = GetSPData<npc_sp_stg_gettds_revexpscheddatetime_Result>(CommonProcNames.GetRevenueExpenseScheduleDateTime, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    {
                        ItemData = Convert.ToString(a.source_schedule_date_time),
                        ItemValue = Convert.ToString(a.source_schedule_id),
                        ItemAbbreviation = Convert.ToString(a.valid_ind)
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetDataOriginSourceCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_dosrclst_Result> spResult = GetSPData<npc_sp_stg_getsrc_dosrclst_Result>(CommonProcNames.GetDataOriginSourceCodeList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.data_origin_source_cd,
                        ItemValue = a.data_origin_source_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMarketGlCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getmkt_glcodeall_Result> spResult = GetSPData<npc_sp_com_getmkt_glcodeall_Result>(CommonProcNames.GetMarketGlCodeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.gl_source_desc,
                        ItemValue = a.gl_source_cd
                    }).ToList();
        }

        public List<AutoCompleteItem> GetDistributionChannelList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_dist_channel_Result> spResult = GetSPData<npc_sp_stg_gettds_dist_channel_Result>(CommonProcNames.GetDistributionChannelList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.dist_channel_desc,
                        ItemValue = a.dist_channel_id
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetProductTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getprod_eraprodtype_Result> spResult = GetSPData<npc_sp_stg_getprod_eraprodtype_Result>(CommonProcNames.GetProductTypeList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.era_product_type_desc,
                        ItemValue = a.era_product_type_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetSystemNumericId(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getprod_pisysnumid_Result> spResult = GetSPData<npc_sp_stg_getprod_pisysnumid_Result>(CommonProcNames.GetSystemNumericId, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.descript,
                        ItemValue = a.sysnumid
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetLicenseSourceList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrctab_licsrclst_Result> spResult = GetSPData<npc_sp_stg_getsrctab_licsrclst_Result>(CommonProcNames.GetLicenseSourceList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.license_source_cd,
                        ItemValue = a.license_source_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetDataOriginSource(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_dosrclst_Result> spResult = GetSPData<npc_sp_stg_getsrc_dosrclst_Result>(CommonProcNames.AutocompleteGetDataOriginSource, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.data_origin_source_cd,
                        ItemValue = a.data_origin_source_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetTempDataStagingUploadSourceCode(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_me_source_cd_Result> spResult = GetSPData<npc_sp_stg_gettds_me_source_cd_Result>(CommonProcNames.AutocompleteGetTempDataStagingUploadSourceCode, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.source_cd,
                        ItemValue = a.source_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetMktSystemCodeList(object inputParameters, ExceptionMessage message, bool itemvalueIsString)
        {
            List<AutoCompleteStrItem> listItems = new List<AutoCompleteStrItem>();
            var paramArr = SetParams(inputParameters, true);
            List<npc_sp_com_getmkt_syscode_Result> spResult = GetSPData<npc_sp_com_getmkt_syscode_Result>(CommonProcNames.AutocompleteRepositoryGroupTypeReasonList, inputParameters, false, message);
            switch (((System.Data.SqlClient.SqlParameter)paramArr[0]).Value.ToString())
            {
                case "COLL_TYPE":
                    listItems = (from a in spResult
                                 select new AutoCompleteStrItem
                                 {
                                     ItemData = a.common_cd + " - " + a.system_code_desc,
                                     ItemValue = a.common_cd,
                                 }).ToList();
                    break;
                case "REV_TYPE":
                    listItems = (from a in spResult
                                 select new AutoCompleteStrItem
                                 {
                                     ItemData = a.common_cd + " - " + a.system_code_desc,
                                     ItemValue = a.common_cd,
                                 }).ToList();
                    break;
            }
            return listItems;
        }

        public List<AutoCompleteItem> GetDataStagingSourceCodesTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_getsrc_sourcecodes_Result> spResult = GetSPData<npc_sp_stg_getsrc_sourcecodes_Result>(CommonProcNames.GetSystemSourceCodesRepository, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.system_cd + " - " + a.common_cd,
                        ItemValue = a.system_cd
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetPymtSignatureList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getcov_signee_Result> spResult = GetSPData<npc_sp_par_getcov_signee_Result>(CommonProcNames.SignatureList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.fullname, ItemValue = a.system_userid, }).ToList();
        }

        public List<AutoCompleteItem> GetTempStatementList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_gettemp_stmtlst_Result> spResult = GetSPData<npc_sp_par_gettemp_stmtlst_Result>(CommonProcNames.TempStmtList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.stmt_desc,
                        ItemValue = a.stmt_id,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetFeeTemplateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_gettemp_feelst_Result> spResult = GetSPData<npc_sp_par_gettemp_feelst_Result>(CommonProcNames.FeeTemplateList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fee_template_desc,
                        ItemValue = a.fee_template_id.ToString(),
                        Sort = a.default_fee_temp_ind.ToString(),
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetPaymentLetterTemplatesSignatureList(object inputparameters, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        public List<AutoCompleteItem> GetContractAndObligationList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getstmt_adjconlst_Result> spResult = GetSPData<npc_sp_par_getstmt_adjconlst_Result>(CommonProcNames.ContractObligationList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.obligation == null ? a.contract_nbr : a.obligation, ItemValue = a.stmt_id == null ? a.contract_id : a.stmt_id }).ToList();
        }

        public List<AutoCompleteComplexItem> GetSetupAdjustmentsDayDateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getstmt_adjdispthrlst_Result> spResult = GetSPData<npc_sp_par_getstmt_adjdispthrlst_Result>(CommonProcNames.GetSetupAdjustmentsDayDateList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteComplexItem
                    { ItemData = a.day_dt, ItemValue = a.day_dt, ItemAbbreviation = a.selected_ind }).ToList();
        }

        public List<AutoCompleteItem> GetProductList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtprodlst_Result> spResult = GetSPData<npc_sp_par_getset_stmtprodlst_Result>(CommonProcNames.ProductList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.product_id }).ToList();
        }

        public List<AutoCompleteItem> GetExistingStmtList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_constmtexiststmtlst_Result> spResult = GetSPData<npc_sp_par_getset_constmtexiststmtlst_Result>(CommonProcNames.ExistStmtList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.oblig_nbr + " - " + a.stmt_desc, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetCommentsReasonList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getque_commentsreasonlst_Result> spResult = GetSPData<npc_sp_par_getque_commentsreasonlst_Result>(CommonProcNames.SetupContractCommentsReasonList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetContractGroupDepartmentList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_congrpdetail_dept_Result> spResult = GetSPData<npc_sp_par_getset_congrpdetail_dept_Result>(CommonProcNames.ContractGroupDepartmentList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetContractExhibList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_conexhiblst_Result> spResult = GetSPData<npc_sp_par_getset_conexhiblst_Result>(CommonProcNames.ContractExhibList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteComplexItem> GetStmtTriggerList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmttriggerlst_Result> spResult = GetSPData<npc_sp_par_getset_stmttriggerlst_Result>(CommonProcNames.StmtTriggerList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteComplexItem { ItemData = a.stmt_desc, ItemValue = a.stmt_id.ToString(), ItemAbbreviation = a.enable_prorate_ind }).ToList();
        }

        public List<AutoCompleteItem> GetLikeStmtList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_likestmtlst_Result> spResult = GetSPData<npc_sp_par_getset_likestmtlst_Result>(CommonProcNames.LikeStmtList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetProductHeadingList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_multi_product_heading_Result> spResult = GetSPData<npc_sp_res_getset_multi_product_heading_Result>(CommonProcNames.ProductHeadingList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.multi_product_heading, ItemValue = a.mpm_number }).ToList();
        }
        public List<AutoCompleteItem> GetContractLikeContractList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_conlikecontract_Result> spResult = GetSPData<npc_sp_par_getset_conlikecontract_Result>(CommonProcNames.ContractLikeContract, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.contract_nbr, ItemValue = a.contract_id }).ToList();
        }

        public List<AutoCompleteItem> GetContractTerritoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_condetail_terrlst_Result> spResult = GetSPData<npc_sp_par_getset_condetail_terrlst_Result>(CommonProcNames.ContractTerritory, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.cont_id }).ToList();
        }

        public List<AutoCompleteItem> GetSapGlAccountList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_sapglaccount_Result> spResult = GetSPData<npc_sp_par_getset_sapglaccount_Result>(CommonProcNames.SapGlAccount, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetWgaFlagsList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_wga_flags_Result> spResult = GetSPData<npc_sp_res_getset_wga_flags_Result>(CommonProcNames.WgaFlags, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetContractstakeholderList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_constklst_Result> spResult = GetSPData<npc_sp_par_getset_constklst_Result>(CommonProcNames.Contractstakeholder, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.sname, ItemValue = a.stk_role_id }).ToList();
        }

        public List<AutoCompleteItem> GetBreakStmtList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getwiz_breakstmtlst_Result> spResult = GetSPData<npc_sp_par_getwiz_breakstmtlst_Result>(CommonProcNames.BreakStmtList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.grp_breakeven_id }).ToList();
        }

        public List<AutoCompleteItem> GetPaymentDeliveryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getpymtDelivery_syscode_Result> spResult = GetSPData<npc_sp_com_getpymtDelivery_syscode_Result>(CommonProcNames.PaymentDeliveryList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetWorkStateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_work_state_Result> spResult = GetSPData<npc_sp_par_get_work_state_Result>(CommonProcNames.WorkStateList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.pay_tax_abbr, ItemValue = a.pay_tax_cd }).ToList();
        }

        public List<AutoCompleteItem> GetParticipaintPayeeEmailList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_payee_email_Result> spResult = GetSPData<npc_sp_par_payee_email_Result>(CommonProcNames.ParticipaintPayeeEmailList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.email_addr, ItemValue = a.email_id }).ToList();
        }

        public List<AutoCompleteItem> GetEventList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_eventlst_Result> spResult = GetSPData<npc_sp_par_get_eventlst_Result>(CommonProcNames.EventList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.event_desc, ItemValue = a.event_cd }).ToList();
        }

        public List<AutoCompleteItem> GetParticipaintContractGroupProductList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_congrpprodlst_Result> spResult = GetSPData<npc_sp_par_getset_congrpprodlst_Result>(CommonProcNames.ParticipaintContractGroupProductList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.product_title, ItemValue = a.product_id }).ToList();
        }

        public List<AutoCompleteItem> GetTemplateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getwiz_TV_stmtlst_Result> spResult = GetSPData<npc_sp_par_getwiz_TV_stmtlst_Result>(CommonProcNames.TemplateList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetPresentationTemplateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getwiz_TV_presstmtlst_Result> spResult = GetSPData<npc_sp_par_getwiz_TV_presstmtlst_Result>(CommonProcNames.PresentationTemplateList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetProMgrQueuePeriod(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_pmq_getperiod_values_Result> spResult = GetSPData<npc_sp_pmq_getperiod_values_Result>(CommonProcNames.ProMgrQueuePeriod, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.period, ItemValue = a.period }).ToList();
        }

        public List<AutoCompleteStrItem> GetProMgrQueueStatus(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_pmq_getque_lst_Status_Result> spResult = GetSPData<npc_sp_pmq_getque_lst_Status_Result>(CommonProcNames.ProMgrQueueStatus, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.system_code_desc, ItemValue = a.system_code_desc }).ToList();
        }

        public List<AutoCompleteItem> GetProductGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtddlblst_Result> spResult = GetSPData<npc_sp_par_getset_stmtddlblst_Result>(CommonProcNames.ProductGroupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.mpm_number + "-" + a.product_title, ItemValue = a.product_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetFinancialSourcesList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtitmincexcfinsrclst_Result> spResult = GetSPData<npc_sp_par_getset_stmtitmincexcfinsrclst_Result>(CommonProcNames.FinancialSourcesList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.source_desc + " (" + a.source_cd + ")", ItemValue = a.source_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetLabelList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_stg_gettds_label_cd_Result> spResult = GetSPData<npc_sp_stg_gettds_label_cd_Result>(CommonProcNames.LabelList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.label_desc, ItemValue = a.label_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetSelectionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_stmtProdSelection_Result> spResult = GetSPData<npc_sp_par_get_stmtProdSelection_Result>(CommonProcNames.SelectionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.title, ItemValue = a.selection }).ToList();
        }

        public List<AutoCompleteItem> GetAssignProductSeasonList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getwiz_TV_stmt_prodlst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getwiz_TV_stmt_prodlst_Result>(CommonProcNames.AssignProductSeasonList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.product_title, ItemValue = a.product_id }).ToList();
        }

        public List<AutoCompleteItem> GetRollupToList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getwiz_TV_rollup_stmtlst_Result> spResult = GetSPData<npc_sp_par_getwiz_TV_rollup_stmtlst_Result>(CommonProcNames.RollupToList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.wizard_tv_stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetSameTermAsList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getwiz_TV_sameas_stmtlst_Result> spResult = GetSPData<npc_sp_par_getwiz_TV_sameas_stmtlst_Result>(CommonProcNames.SameTermAsList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.stmt_desc, ItemValue = a.wizard_tv_stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetInterestRateFreqList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtItemIntRateFreqdetail_Result> spResult = GetSPData<npc_sp_par_getset_stmtItemIntRateFreqdetail_Result>(CommonProcNames.InterestRateList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.financial_index_cd != null ? a.financial_index_cd : (a.index_rate_freq_cd != null ? a.index_rate_freq_cd : a.index_rate_source_cd) }).ToList();
        }

        public List<AutoCompleteItem> GetScheduleAList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getset_schAlst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getset_schAlst_Result>(CommonProcNames.ScheduleAList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.column_Cd, ItemValue = a.COLUMN_ID }).ToList();
        }

        public List<AutoCompleteStrItem> GetTerrRegionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtterrlst_Result> spResult = GetSPData<npc_sp_par_getset_stmtterrlst_Result>(CommonProcNames.TerritoryList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.short_nm, ItemValue = a.terr_cd }).ToList();
        }

        public List<AutoCompleteItem> GetGuildList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_res_getrule_gldlst_Result> spResult = GetSPData<DBEntities.npc_sp_res_getrule_gldlst_Result>(CommonProcNames.GuildList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.corporate_nm, ItemValue = a.stk_role_id }).ToList();
        }
        public List<AutoCompleteItem> GetObligationIdList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getset_stmtitmcell_stmtlst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getset_stmtitmcell_stmtlst_Result>(CommonProcNames.ObligationId, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.process_stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetStmtColumnList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getset_stmtcollst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getset_stmtcollst_Result>(CommonProcNames.Column, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetStmtItemUpdateContractList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getset_stmtitm_updatesellst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getset_stmtitm_updatesellst_Result>(CommonProcNames.StmtItemUpdateList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.contract_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetProMgrQueueHistStatus(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_pmq_get_hist_lst_Status_Result> spResult = GetSPData<npc_sp_pmq_get_hist_lst_Status_Result>(CommonProcNames.ProMgrQueueHistStatus, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.system_code_desc, ItemValue = a.system_code_desc }).ToList();
        }

        public List<AutoCompleteItem> StmtAdjustmentProductList(object inputparameters, ExceptionMessage message)
        {
            List<DBEntities.npc_sp_par_getstmt_adjprdlst_Result> spResult = GetSPData<DBEntities.npc_sp_par_getstmt_adjprdlst_Result>(CommonProcNames.StmtAdjustmentProductList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.product_title, ItemValue = a.product_id }).ToList();
        }

        public List<AutoCompleteStrItem> StmtAdjustmentR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getstmt_adjitmdetailr2mlst_Result> spResult = GetSPData<npc_sp_par_getstmt_adjitmdetailr2mlst_Result>(CommonProcNames.StmtAdjustmentR2MList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_desc, ItemValue = a.r2m_cd, }).ToList();
        }

        public List<AutoCompleteComplexItem> StmtAdjustmentDataOriginList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getstmt_adjDataOriginLst_Result> spResult = GetSPData<npc_sp_par_getstmt_adjDataOriginLst_Result>(CommonProcNames.StmtAdjustmentDataOriginList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteComplexItem { ItemData = a.data_origin_cd + " - " + a.data_origin_desc, ItemValue = a.data_origin_cd, ItemAbbreviation = a.data_origin_source_cd }).ToList();
        }

        public List<AutoCompleteItem> GetStmtThirdPartDetail(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getstmt_3rdPartStmtLst_Result> spResult = GetSPData<npc_sp_par_getstmt_3rdPartStmtLst_Result>(CommonProcNames.ThirdPartStmtList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.process_stmt_id, SortOrder = a.No_column_name2 }).ToList();
        }

        public List<AutoCompleteStrItem> GetPriorityStatustList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_pmq_CG_priority_Status_result> spResult = GetSPData<npc_sp_pmq_CG_priority_Status_result>(CommonProcNames.ContractGroupPriorityStatus, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.priority_code, ItemValue = a.priority_code }).ToList();
        }


        public List<AutoCompleteStrItem> GetRegionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_gettemp_terrhierlst_Result> spResult = GetSPData<npc_sp_par_gettemp_terrhierlst_Result>(CommonProcNames.RegionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.short_nm, ItemValue = a.terr_cd }).ToList();
        }

        public List<AutoCompleteItem> GetSalesCategoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtitmincexc_salescatlst_Result> spResult = GetSPData<npc_sp_par_getset_stmtitmincexc_salescatlst_Result>(CommonProcNames.SalesCategoryList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetStatementList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_batreq_constmtlst_Result> spResult = GetSPData<npc_sp_par_get_batreq_constmtlst_Result>(CommonProcNames.StatementList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.participant_nm, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetPrintStmtContractGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_congrpsrch_Result> spResult = GetSPData<npc_sp_par_getset_congrpsrch_Result>(CommonProcNames.PrintStmtContractGroup, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.contract_group_desc, ItemValue = a.contract_group_nbr }).ToList();
        }

        public List<AutoCompleteItem> GetEmailStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_Email_Status_Result> spResult = GetSPData<npc_sp_par_get_Email_Status_Result>(CommonProcNames.EmailStatusList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetCoverLetterTemplateList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getcov_templlst_Result> spResult = GetSPData<npc_sp_par_getcov_templlst_Result>(CommonProcNames.CoverLetterTemplateList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.template, ItemValue = a.id }).ToList();
        }

        public List<AutoCompleteStrItem> GetStmtItemList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_gettemp_stmtfeeitmlst_Result> spResult = GetSPData<npc_sp_par_gettemp_stmtfeeitmlst_Result>(CommonProcNames.StatementItemList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.stmt_item_desc, ItemValue = a.stmt_item_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetParticipationUserList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getque_userlst_Result> spResult = GetSPData<npc_sp_par_getque_userlst_Result>(CommonProcNames.ParticipationUserList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid
                    }).ToList();
        }

        public List<AutoCompleteItem> GetParticipationRouteList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getque_stmtroutelst_Result> spResult = GetSPData<npc_sp_par_getque_stmtroutelst_Result>(CommonProcNames.RouteList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.route_desc,
                        ItemValue = a.route_id
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetJobCategoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getque_rolelst_Result> spResult = GetSPData<npc_sp_par_getque_rolelst_Result>(CommonProcNames.JobCategoryList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.dept + " " + a.job,
                        ItemValue = a.resp_job_title_cd.ToString(),
                        Sort = a.resp_dept_cd.ToString()
                    }).ToList();
        }

        public List<AutoCompleteItem> GetRouteList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getque_routelst_Result> spResult = GetSPData<npc_sp_com_getque_routelst_Result>(CommonProcNames.RouteContractList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.dept_desc.Split(' ')[0] + " - " + a.route_desc,
                        ItemValue = a.route_id,
                    }).ToList();
        }

        public List<AutoCompleteStrItem> GetOTSUserList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getque_OTS_userlst_Result> spResult = GetSPData<npc_sp_com_getque_OTS_userlst_Result>(CommonProcNames.OTSUserList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.fullname,
                        ItemValue = a.system_userid,
                        Sort = a.default_userid_flag
                    }).ToList();
        }
        public List<AutoCompleteItem> GetFilterList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getpa_filterlist_Result> spResult = GetSPData<npc_sp_par_getpa_filterlist_Result>(CommonProcNames.FilterList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.filter_desc, ItemValue = a.filter_id }).ToList();
        }

        public List<AutoCompleteItem> GetContractGroupList(object inputparameters, ExceptionMessage message)
        {
            List<tp_contract_group_Result> spResult = GetSPDataForQuery<tp_contract_group_Result>("select group_id,contract_group_desc from tp_contract_group where group_id <> 0", message, inputparameters);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.contract_group_desc,
                        ItemValue = a.group_id
                    }).OrderBy(s => s.ItemData).ToList();
        }

        public List<AutoCompleteStrItem> GetRouteQueueStmtPeriodList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getque_stmtlst_periods_Result> spResult = GetSPData<npc_sp_par_getque_stmtlst_periods_Result>(CommonProcNames.RouteQueueStmtPeriodList, inputparameters, true, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.period_end,
                        ItemValue = a.day_id,
                        Sort = a.latest_run_ind == true ? "1" : "0"
                    }).ToList();
        }

        public List<AutoCompleteItem> GetParticipantStmtList(object inputparameters, ExceptionMessage message)
        {
            List<npc_get_statements_by_group_and_day_Result> spResult = GetSPData<npc_get_statements_by_group_and_day_Result>(CommonProcNames.ParticipantStmtList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.full_desc, ItemValue = a.stmt_id }).ToList();
        }

        public List<AutoCompleteItem> GetPaymentStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_pymtstatuslst_Result> spResult = GetSPData<npc_sp_res_getTV_pymtstatuslst_Result>(CommonProcNames.PaymentStatusList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.short_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetTVGuildList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_guildlst_Result> spResult = GetSPData<npc_sp_res_getTV_guildlst_Result>(CommonProcNames.TVGuildList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.guild_nm, ItemValue = a.stk_role_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetTVReportGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_reportgroup_Result> spResult = GetSPData<npc_sp_res_getTV_reportgroup_Result>(CommonProcNames.TVReportGroupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.rpt_desc, ItemValue = a.rpt_group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetTVR2MGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_r2mgrouplst_Result> spResult = GetSPData<npc_sp_res_getTV_r2mgrouplst_Result>(CommonProcNames.TVR2MGroupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetTVR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_r2mlst_Result> spResult = GetSPData<npc_sp_res_getTV_r2mlst_Result>(CommonProcNames.TVR2MList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_desc, ItemValue = a.r2m_cd, Sort = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteItem> GetTalentDetailContractList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailcontractlst_Result> spResult = GetSPData<npc_sp_res_getset_taldetailcontractlst_Result>(CommonProcNames.TalentDeatilContractList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.contract_desc, ItemValue = a.contract_version_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetTVR2MGroupListWithIndicator(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_r2mgrouplst_with_indicator_Result> spResult = GetSPData<npc_sp_res_getTV_r2mgrouplst_with_indicator_Result>(CommonProcNames.TVR2MGroupListWithInd, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd, Sort = a.revenue_usage_ind }).ToList();
        }

        public List<AutoCompleteItem> GetTalentPayeeAdjustmentsList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_gettal_payeelst_adj_net_Result> spResult = GetSPData<npc_sp_res_gettal_payeelst_adj_net_Result>(CommonProcNames.TalentPayeeAdjustmentsList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.payee_nm, ItemValue = a.payee_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetAnalystList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_preparerlst_Result> spResult = GetSPData<npc_sp_res_getTV_preparerlst_Result>(CommonProcNames.AnalystList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.preparer_name, ItemValue = a.res_preparer_userid }).ToList();
        }

        public List<AutoCompleteStrItem> GetCalcTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_calctype_Result> spResult = GetSPData<npc_sp_res_getTV_calctype_Result>(CommonProcNames.CalcTypeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.calc_type_desc, ItemValue = a.calc_type_cd }).ToList();
        }

        public List<AutoCompleteItem> GetTalentList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taltallst_net_Result> spResult = GetSPData<npc_sp_res_getset_taltallst_net_Result>(CommonProcNames.TalentList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.talen_nm_tax_id, ItemValue = a.talent_mfm_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetInitiatedByList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_procbatchinitiatedby_Result> spResult = GetSPData<npc_sp_res_getTV_procbatchinitiatedby_Result>(CommonProcNames.InitiatedByList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.initiated_user, ItemValue = a.initiated_userid }).ToList();
        }

        public List<AutoCompleteItem> GetTalentContractVersionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailoverridecontractlst_Result> spResult = GetSPData<npc_sp_res_getset_taldetailoverridecontractlst_Result>(CommonProcNames.TalentDetailVersionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.contract_desc, ItemValue = a.contract_version_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetTalentPayeeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailpayeelst_unassigned_net_Result> spResult = GetSPData<npc_sp_res_getset_taldetailpayeelst_unassigned_net_Result>(CommonProcNames.TalentPayeeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.text_column, ItemValue = a.value_column, Sort = a.stk_role_id }).ToList();
        }

        public List<AutoCompleteItem> GetTVProductList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_Selectionlst_Result> spResult = GetSPData<npc_sp_res_getTV_Selectionlst_Result>(CommonProcNames.TVProductList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.No_column_name1, ItemValue = a.sysprod }).ToList();
        }

        public List<AutoCompleteStrItem> GetGuildObligationMFMList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_gldoblmfmlst_Result> spResult = GetSPData<npc_sp_res_getcon_gldoblmfmlst_Result>(CommonProcNames.GuildObligationMFMList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.mfm_desc, ItemValue = a.mfm_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetTaxLocationList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getprd_location_net_Result> spResult = GetSPData<npc_sp_com_getprd_location_net_Result>(CommonProcNames.TaxLocationList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.pay_tax_cd_desc, ItemValue = a.pay_tax_cd, Sort = a.default_st_ind.ToString() }).ToList();
        }

        public List<AutoCompleteItem> GetTalentJobCategoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTVRule_Min_JobCateglst_by_contract_Result> spResult = GetSPData<npc_sp_res_getTVRule_Min_JobCateglst_by_contract_Result>(CommonProcNames.TalentJobCategoryList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.combinedvalues, ItemValue = a.talent_role_id }).ToList();
        }

        public List<AutoCompleteItem> GetTalentRoleList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_gettal_talentrolelst_Result> spResult = GetSPData<npc_sp_res_gettal_talentrolelst_Result>(CommonProcNames.TalentRoleList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.description, ItemValue = a.talent_role_id }).ToList();
        }

        public List<AutoCompleteItem> GetTalentApplicationRoleList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_gettal_appmin_talentrolelst_Result> spResult = GetSPData<npc_sp_res_gettal_appmin_talentrolelst_Result>(CommonProcNames.TalentApplicationRoleList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.description, ItemValue = a.talent_role_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetWGAFlagsCommonCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_wga_flags_Result> spResult = GetSPData<npc_sp_res_getset_wga_flags_Result>(CommonProcNames.WgaFlags, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.common_cd, ItemValue = a.common_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetTalentR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailr2mlst_Result> spResult = GetSPData<npc_sp_res_getset_taldetailr2mlst_Result>(CommonProcNames.TalentR2MList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteItem> GetPayeeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_gettal_payeelst2_Result> spResult = GetSPData<npc_sp_res_gettal_payeelst2_Result>(CommonProcNames.PayeeList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.desc1, ItemValue = a.payee_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetBatchRequestAnalystList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_usagepreparerlst_Result> spResult = GetSPData<npc_sp_res_getTV_usagepreparerlst_Result>(CommonProcNames.BatchRequestAnalystList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.preparer_name, ItemValue = a.res_preparer_userid }).ToList();
        }

        public List<AutoCompleteStrItem> GetR2MGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_procbatchdetail_r2mgrouplst_Result> spResult = GetSPData<npc_sp_res_getTV_procbatchdetail_r2mgrouplst_Result>(CommonProcNames.R2MGroupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetMFMList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_usagemfmr2mlst_net_Result> spResult = GetSPData<npc_sp_res_getTV_usagemfmr2mlst_net_Result>(CommonProcNames.MFMList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.code_description, ItemValue = a.code }).ToList();
        }

        public List<AutoCompleteStrItem> GetRunTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_procbatchdetailrunlist_net_Result> spResult = GetSPData<npc_sp_res_getTV_procbatchdetailrunlist_net_Result>(CommonProcNames.RunTypeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.run_nbr_r2m_desc, ItemValue = a.datavalue }).ToList();
        }

        public List<AutoCompleteItem> GetFreeWindowOverrideList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_prd_freewinoverridelst_Result> spResult = GetSPData<npc_sp_res_getset_prd_freewinoverridelst_Result>(CommonProcNames.WindowOverrideList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetAllocationExcludesList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_proddetail_alloc_excludes_Result> spResult = GetSPData<npc_sp_res_getset_proddetail_alloc_excludes_Result>(CommonProcNames.AllocationExcludesList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_desc, ItemValue = a.r2m_cd, Sort = a.exclude_ind }).ToList();
        }

        public List<AutoCompleteItem> GetTVStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_statuslst_Result> spResult = GetSPData<npc_sp_res_getTV_statuslst_Result>(CommonProcNames.TVStatusList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetMarketListRes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getr2mgroup_lst_Result> spResult = GetSPData<npc_sp_res_getr2mgroup_lst_Result>(CommonProcNames.MarketListRes, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_Group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetIncludeExcludeFinancialSourcesList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_getset_stmtitmincexcfinsrclst_Result> spResult = GetSPData<npc_sp_par_getset_stmtitmincexcfinsrclst_Result>(CommonProcNames.FinancialSourcesList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.source_desc, ItemValue = a.source_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetPymtOverrideR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_talpymtoverridesr2mlst_Result> spResult = GetSPData<npc_sp_res_getset_talpymtoverridesr2mlst_Result>(CommonProcNames.PymtOverrideR2MList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetRuleTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_talpymtoverridesruletypelst_Result> spResult = GetSPData<npc_sp_res_getset_talpymtoverridesruletypelst_Result>(CommonProcNames.RuleTypeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.rule_desc, ItemValue = a.rule_type_cd }).ToList();
        }

        public List<AutoCompleteItem> GetLevelList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_talpymtoverrideslevellst_Result> spResult = GetSPData<npc_sp_res_getset_talpymtoverrideslevellst_Result>(CommonProcNames.LevelList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.level_nbr.ToString(), ItemValue = a.level_nbr }).ToList();
        }

        public List<AutoCompleteStrItem> GetProductPayeeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_get_product_payee_list_Result> spResult = GetSPData<npc_sp_res_get_product_payee_list_Result>(CommonProcNames.ProductPayeeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.complete_string, ItemValue = a.stk_role_id.ToString(), Sort = a.talent_stk_role_id.ToString() }).ToList();
        }

        public List<AutoCompleteStrItem> GetTalentContractListWithCompleteDate(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailcontractlst_Result> spResult = GetSPData<npc_sp_res_getset_taldetailcontractlst_Result>(CommonProcNames.TalentDeatilContractList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.guild_nm, ItemValue = a.guild_stk_role_id.ToString(), Sort = a.setup_complete_dt }).ToList();
        }

        public List<AutoCompleteItem> GetAnimationTerritoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result> spResult = GetSPData<npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result>(CommonProcNames.GetAnimationTerritoryList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.terr_pct_template_desc, ItemValue = a.terr_pct_template_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetRulesMinimumsMenuList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTVRule_Min_alloc_options_Result> spResult = GetSPData<npc_sp_res_getTVRule_Min_alloc_options_Result>(CommonProcNames.GetRulesMinimumsMenuList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.name, ItemValue = a.common_cd.ToString(), Sort = a.alloc_job_category }).ToList();
        }

        public List<AutoCompleteItem> GetObligationRevenueItemList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_gldobldtlrevitemlst_Result> spResult = GetSPData<npc_sp_res_getcon_gldobldtlrevitemlst_Result>(CommonProcNames.ObligationRevenueItemList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.item_cd, ItemValue = a.product_item_id }).ToList();
        }

        public List<AutoCompleteItem> GetObligationJobCategoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_gldobldtl_jobcat_Result> spResult = GetSPData<npc_sp_res_getcon_gldobldtl_jobcat_Result>(CommonProcNames.ObligationJobCategoryList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.new_contract_type_desc,
                        ItemValue = a.talent_role_id
                    }).ToList();
        }

        public List<AutoCompleteItem> GetRulesMinimumsJobCategoryList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTVRule_Min_JobCateglst_Result> spResult = GetSPData<npc_sp_res_getTVRule_Min_JobCateglst_Result>(CommonProcNames.RulesMinimumsCategoryList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.new_contract_type_desc, ItemValue = a.talent_role_id }).ToList();
        }

        public List<AutoCompleteItem> GetContractVersionNameList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_convernamelst_Result> spResult = GetSPData<npc_sp_res_getcon_convernamelst_Result>(CommonProcNames.ContractVersionNameList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.version_name, ItemValue = a.version_name_id }).ToList();
        }

        public List<AutoCompleteItem> GetPriorContractVersionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_converpriorconlst_Result> spResult = GetSPData<npc_sp_res_getcon_converpriorconlst_Result>(CommonProcNames.PriorContractVersionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.prior_contract, ItemValue = a.contract_version_id }).ToList();
        }

        public List<AutoCompleteItem> GetContractParentVersionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_conparentverlst_Result> spResult = GetSPData<npc_sp_res_getcon_conparentverlst_Result>(CommonProcNames.ContractParentVersionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.parent_contract, ItemValue = a.contract_version_id }).ToList();
        }

        public List<AutoCompleteItem> GetObligationReleaseMarketList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_gldobldtlr2mlst_Result> spResult = GetSPData<npc_sp_res_getcon_gldobldtlr2mlst_Result>(CommonProcNames.ObligationReleaseMarketList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.r2m_group_desc, ItemValue = a.market_matrix_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetObligationCalculationList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getcon_gldobldtlcalclst_Result> spResult = GetSPData<npc_sp_res_getcon_gldobldtlcalclst_Result>(CommonProcNames.ObligationCalculationList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.formula_cd + "-" + a.formula_desc, ItemValue = a.formula_cd + "~" + a.agg_mkt_ind + "~" + a.revenue_based_ind }).ToList();
        }

        public List<AutoCompleteStrItem> GetPensionCodeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTVRule_Pen_PenCodeLst_net_Result> spResult = GetSPData<npc_sp_res_getTVRule_Pen_PenCodeLst_net_Result>(CommonProcNames.PensionCodeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.combined_pension_cd_pct, ItemValue = a.pension_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetPayeeLookupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_taldetailpayeelookuplst_net_Result> spResult = GetSPData<npc_sp_res_getset_taldetailpayeelookuplst_net_Result>(CommonProcNames.PayeeLookupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.complete_string, ItemValue = a.legacy_and_stk_role_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetMarketGroupCodeListRes(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getr2mgroup_lst_Result> spResult = GetSPData<npc_sp_res_getr2mgroup_lst_Result>(CommonProcNames.MarketListRes, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_Group_cd + " - " + a.r2m_group_desc, ItemValue = a.r2m_Group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetRecipientList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getproc_recipientlst_net_Result> spResult = GetSPData<npc_sp_res_getproc_recipientlst_net_Result>(CommonProcNames.RecipientList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.FullName, ItemValue = a.system_userid }).ToList();
        }

        public List<AutoCompleteItem> GetContractGuildContractList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getset_prodcontractguild_contractlst_Result> spResult = GetSPData<npc_sp_res_getset_prodcontractguild_contractlst_Result>(CommonProcNames.ContractGuildContractList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.prior_contract, ItemValue = a.contract_version_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetERAProductTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_getera_product_type_Result> spResult = GetSPData<npc_sp_com_getera_product_type_Result>(CommonProcNames.ERAProductTypeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.era_product_type_desc, ItemValue = a.era_product_type_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetMPMNumberList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_get_product_mpm_number_Result> spResult = GetSPData<npc_sp_com_get_product_mpm_number_Result>(CommonProcNames.MPMNumberList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.No_column_name1, ItemValue = a.No_column_name1 }).Take(50).ToList();
        }

        public List<AutoCompleteStrItem> GetFamilyTitleList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_get_product_family_title_Result> spResult = GetSPData<npc_sp_com_get_product_family_title_Result>(CommonProcNames.FamilyTitleList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.No_column_name1, ItemValue = a.No_column_name1 }).Take(50).ToList();
        }

        public List<AutoCompleteStrItem> GetIssueTitleList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_get_product_issue_title_Result> spResult = GetSPData<npc_sp_com_get_product_issue_title_Result>(CommonProcNames.IssueTitleList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.No_column_name1, ItemValue = a.No_column_name1 }).Take(50).ToList();
        }

        public List<AutoCompleteStrItem> GetPPCNumberList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_com_get_product_ppc_number_Result> spResult = GetSPData<npc_sp_com_get_product_ppc_number_Result>(CommonProcNames.PPCNumberList, inputparameters, true, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.No_column_name1, ItemValue = a.No_column_name1 }).Take(50).ToList();
        }

        public List<AutoCompleteStrItem> GetResidualUsersList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getresidual_users_Result> spResult = GetSPData<npc_sp_res_getresidual_users_Result>(CommonProcNames.ResidualUsersList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.fullname, ItemValue = a.system_userid }).ToList();
        }

        public List<AutoCompleteStrItem> GetUPDNumberList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getprd_updnbrlst_Result> spResult = GetSPData<npc_sp_res_getprd_updnbrlst_Result>(CommonProcNames.UPDNumberList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.updnbr, ItemValue = a.updnbr }).ToList();
        }

        public List<AutoCompleteStrItem> GetProductNumberList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getprd_prodnbrlst_Result> spResult = GetSPData<npc_sp_res_getprd_prodnbrlst_Result>(CommonProcNames.ProductNumberList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.cross_ref_num, ItemValue = a.value }).ToList();
        }

        public List<AutoCompleteStrItem> GetReportTextList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getproc_reporting_group_Result> spResult = GetSPData<npc_sp_res_getproc_reporting_group_Result>(CommonProcNames.AutocompleteRepositoryGetReportList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.rpt_text, ItemValue = a.rpt_group_cd, }).ToList();
        }

        public List<AutoCompleteItem> GetAvailabilityPlatformList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_get_product_availablity_date_platform_Result> spResult = GetSPData<npc_sp_res_get_product_availablity_date_platform_Result>(CommonProcNames.AvailabilityPlatformList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.platform_name, ItemValue = a.platform_id }).ToList();
        }

        public List<AutoCompleteStrItem> GetAvailabilityR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_get_product_availablity_date_r2m_group_Result> spResult = GetSPData<npc_sp_res_get_product_availablity_date_r2m_group_Result>(CommonProcNames.AvailabilityR2MList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.r2m_group_desc, ItemValue = a.r2m_group_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetRunR2MList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_usagemfmr2mlst_Result> spResult = GetSPData<npc_sp_res_getTV_usagemfmr2mlst_Result>(CommonProcNames.RunR2MList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.description, ItemValue = a.code, }).ToList();
        }

        public List<AutoCompleteStrItem> GetObligationTemplateZoneList(object inputparameters, ExceptionMessage message)
        {
            var paramArr = SetParams(inputparameters, true);
            List<npc_sp_res_getcon_gldoblRES26dtlzonelst_Result> spResult = GetSPData<npc_sp_res_getcon_gldoblRES26dtlzonelst_Result>(CommonProcNames.ObligationTemplateZoneList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteStrItem
                    {
                        ItemData = a.common_cd,
                        ItemValue = a.system_cd,
                    }).ToList();
        }
        public List<AutoCompleteItem> GetActionList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_monitor_offline_actions_Result> spResult = GetSPData<npc_sp_res_getTV_monitor_offline_actions_Result>(CommonProcNames.ActionList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }
        public List<AutoCompleteItem> GetPaymentTypeList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_res_getTV_batchtype_Result> spResult = GetSPData<npc_sp_res_getTV_batchtype_Result>(CommonProcNames.PaymentTypeList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.batch_type_desc, ItemValue = a.batch_type_cd }).ToList();
        }
        public List<AutoCompleteItem> GetPaymentJobsStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_pmq_get_status_lst_Result> spResult = GetSPData<npc_sp_pmq_get_status_lst_Result>(CommonProcNames.PaymentJobsStatusList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.status, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteItem> GetASRRulesList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_asr_get_all_asr_rules_Result> spResult = GetSPData<npc_sp_par_asr_get_all_asr_rules_Result>(ParProcNames.AutomatedStmtReviewList, inputparameters, false, message);
            return (from a in spResult
                    select new AutoCompleteItem
                    {
                        ItemData = a.rule_number + " - " + Regex.Replace(a.rule_desc, "<.*?>", string.Empty).Replace("&nbsp;", ""),
                        ItemValue = a.rule_id
                    }
                    ).ToList();
        }

        public List<AutoCompleteStrItem> GetASRContractGroupList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_asr_contract_group_lst_Result> spResult = GetSPData<npc_sp_par_get_asr_contract_group_lst_Result>(CommonProcNames.ASRContractGroupList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.contract_group_desc, ItemValue = a.contract_group_nbr }).ToList();
        }

        public List<AutoCompleteItem> GetASRContractGroupParticipantList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_asr_contract_group_participant_lst_Result> spResult = GetSPData<npc_sp_par_get_asr_contract_group_participant_lst_Result>(CommonProcNames.ASRContractGroupParticipantList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.participant_name, ItemValue = a.participant_id }).ToList();
        }

        public List<AutoCompleteItem> GetASRJobStatusList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_get_asr_job_status_lst_Result> spResult = GetSPData<npc_sp_par_get_asr_job_status_lst_Result>(CommonProcNames.ASRJobStatusList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.system_code_desc, ItemValue = a.system_cd }).ToList();
        }

        public List<AutoCompleteStrItem> GetOPSCProductList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_opsc_get_product_list_Result> spResult = GetSPData<npc_sp_par_opsc_get_product_list_Result>(CommonProcNames.OPSCProductList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteStrItem { ItemData = a.productname, ItemValue = a.productname }).ToList();
        }

        public List<AutoCompleteItem> GetOPSCOwnerList(object inputparameters, ExceptionMessage message)
        {
            List<npc_sp_par_opsc_get_prod_owner_Result> spResult = GetSPData<npc_sp_par_opsc_get_prod_owner_Result>(CommonProcNames.OPSCOwnerList, inputparameters, false, message);
            return (from a in spResult select new AutoCompleteItem { ItemData = a.common_cd, ItemValue = a.system_cd }).ToList();
        }
    }
}