using BusinessModelEntities.BaseEntities;
using Infrastructure.Security;
using System;
using System.Configuration;
using System.Data.Entity;
using System.Data.SqlClient;

namespace DataAccessLayer.Participations.DBEntities
{
    public class U_GET_DS_MAPPING_DATA_Result
    {
        public string QUERY1 { get; set; }
        public string TABNAME { get; set; }
    }

    public class ams_fiscalcalendar_Result
    {
        public int? paris_day_id { get; set; }
        public int? ppc_fiscal_period { get; set; }
        public DateTime CAL_DT { get; set; }
    }

    public class SAP_ZTPARIS_ACC_FILT_Result
    {
        public string SAP_ACCOUNT { get; set; }
        public int? ADDED_FP { get; set; }
        public int? REMOVED_FP { get; set; }
    }

    public class SAP_EXCLUDED_COMPANY_CODES_Result
    {
        public string COMPANY_CODE { get; set; }
        public int? ADDED_FP { get; set; }
        public int? REMOVED_FP { get; set; }
        public string M_NOTES { get; set; }
    }

    public class FIS_EXCLUDED_CHARGE_ENTITY_Result
    {
        public string CHARGE_ENTITY { get; set; }
        public DateTime? ADDED_DATE { get; set; }
        public DateTime? REMOVED_DATE { get; set; }
    }

    public class DS_SECTION_R2M_CD_Result
    {
        public int? SECTION_ID { get; set; }
        public string SECTION_CODE { get; set; }
        public string R2M_CD { get; set; }
    }

    public class DS_SECTION_ITEMS_Result
    {
        public int? SECTION_ID { get; set; }
        public string SECTION_CODE { get; set; }
        public string ITEM_CD { get; set; }
    }

    public class FIS_TO_PARIS_R2M_MAPPING_Result
    {
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public string fis_media_desc { get; set; }
        public string FIS_media_id { get; set; }
    }

    public class tc_gl_hist_Result
    {
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public DateTime eff_dt { get; set; }
        public DateTime? exp_dt { get; set; }
        public string gl_desc { get; set; }
        public string r2m_cd { get; set; }
        public int reverse_sign_ind { get; set; }
        public int exclude_item_mapping_ind { get; set; }
        public string terr_cd { get; set; }
        public int exclude_load_ind { get; set; }
        public int? r2m_cd_override_ind { get; set; }
        public int? terr_cd_override_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class PARIS_DAY_ID_TO_FIS_YEARMONTH_Result
    {
        public int? YearMonth { get; set; }
        public int? PARIS_DAY_ID { get; set; }
    }

    public class u_Is_User_In_Role_Result
    {
        public string No_column_name1 { get; set; }
    }

    public class DS_SECTION_STMT_ITEMS_Result
    {
        public int? SECTION_ID { get; set; }
        public string SECTION_CODE { get; set; }
        public string STMT_ITEM_CD { get; set; }
    }

    public class tc_r2m_Result
    {
        public string r2m_cd { get; set; }
        public string r2m_desc { get; set; }
        public bool? default_r2m_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class tp_r2m_group_item_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public DateTime eff_dt { get; set; }
        public DateTime? exp_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
    }

    public class BaseTabEntity : EFIndexedListItem
    {

        public string F1 { get; set; }
        public string F2 { get; set; }
        public string F3 { get; set; }
        public string F4 { get; set; }
        public string F5 { get; set; }
        public string F6 { get; set; }
        public string F7 { get; set; }
        public string F8 { get; set; }
        public string F9 { get; set; }
        public string F10 { get; set; }
        public string F11 { get; set; }
        public string F12 { get; set; }
        public string F13 { get; set; }
        public string F14 { get; set; }
        public string F15 { get; set; }
        public string F16 { get; set; }
        public string F17 { get; set; }
        public string F18 { get; set; }
        public string F19 { get; set; }
        public string F20 { get; set; }
        public string F21 { get; set; }
        public string F22 { get; set; }
        public string F23 { get; set; }
        public string F24 { get; set; }
        public string F25 { get; set; }
        public string F26 { get; set; }
        public string F27 { get; set; }
        public string F28 { get; set; }
        public string F29 { get; set; }
        public string F30 { get; set; }
        public string F31 { get; set; }
        public string F32 { get; set; }
        public string F33 { get; set; }
        public string F34 { get; set; }
        public string F35 { get; set; }
        public string F36 { get; set; }
        public string F37 { get; set; }
        public string F38 { get; set; }
        public string F39 { get; set; }
        public string F40 { get; set; }
        public string F41 { get; set; }
        public string F42 { get; set; }
        public string F43 { get; set; }
        public string F44 { get; set; }
        public string F45 { get; set; }
    }

    public class TS_UNI_LANDER : BaseTabEntity { }

    public class TS_UNI_LANDER_1 : BaseTabEntity { }

    public class TS_UNI_LANDER_2 : BaseTabEntity { }

    public class TS_UNI_LANDER_3 : BaseTabEntity { }

    public class TS_UNI_LANDER_4 : BaseTabEntity { }

    public class TS_UNI_LANDER_5 : BaseTabEntity { }

    public class TS_UNI_LANDER_6 : BaseTabEntity { }

    public class TS_UNI_LANDER_7 : BaseTabEntity { }

    public class TS_UNI_LANDER_8 : BaseTabEntity { }

    public class DataContext : DbContext
    {
        byte[] cookie;
        public DataContext() : base("name=PPCAdminEntities")
        {
            //ensure initialization
            this.Database.Initialize(false);

            //force the connection to remain open for the lifetime of the DbContext 
            //instead of being returned to the AppDomain's Connection Pool
            this.Database.Connection.Open();

            //create the appliction role if it doesn't exist
            //this.Database.ExecuteSqlCommand("if user_id('MyAppRole') is null create application role MyAppRole with password='P@ssword1'");

            cookie = SetAppRole();
        }

        byte[] SetAppRole()
        {

            var cmd = this.Database.Connection.CreateCommand();
            cmd.CommandText = "sp_setapprole";
            cmd.CommandType = System.Data.CommandType.StoredProcedure;
            cmd.Parameters.Add(new SqlParameter("@rolename", EncryptDecrypt.DecryptStringAES(GetAppSettingValue("setAppRoleUserId"), Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV)));
            cmd.Parameters.Add(new SqlParameter("@password", EncryptDecrypt.DecryptStringAES(GetAppSettingValue("setAppRoleUserPwd"), Keys.DefaultEncryptionKey, Keys.DefaultEncryptionIV)));
            cmd.Parameters.Add(new SqlParameter("@fCreateCookie", 1));

            var pCookieId = new SqlParameter("@cookie", System.Data.SqlDbType.VarBinary);
            pCookieId.Size = 8000;
            pCookieId.Direction = System.Data.ParameterDirection.Output;
            cmd.Parameters.Add(pCookieId);
            cmd.ExecuteNonQuery();
            return (byte[])pCookieId.Value;
        }

        public DbSet<TS_UNI_LANDER> TS_UNI_LANDER { get; set; }
        public DbSet<TS_UNI_LANDER_1> TS_UNI_LANDER_1 { get; set; }
        public DbSet<TS_UNI_LANDER_2> TS_UNI_LANDER_2 { get; set; }
        public DbSet<TS_UNI_LANDER_3> TS_UNI_LANDER_3 { get; set; }
        public DbSet<TS_UNI_LANDER_4> TS_UNI_LANDER_4 { get; set; }
        public DbSet<TS_UNI_LANDER_5> TS_UNI_LANDER_5 { get; set; }
        public DbSet<TS_UNI_LANDER_6> TS_UNI_LANDER_6 { get; set; }
        public DbSet<TS_UNI_LANDER_7> TS_UNI_LANDER_7 { get; set; }
        public DbSet<TS_UNI_LANDER_8> TS_UNI_LANDER_8 { get; set; }

        private static string GetAppSettingValue(string strAppSettingName)
        {
            return ConfigurationManager.AppSettings[strAppSettingName];
        }

        void UnSetAppRole(byte[] cookie)
        {
            var cmd = this.Database.Connection.CreateCommand();
            cmd.CommandText = "sp_unsetapprole";
            cmd.CommandType = System.Data.CommandType.StoredProcedure;

            var pCookieId = new SqlParameter("@cookie", System.Data.SqlDbType.VarBinary);
            pCookieId.Size = 8000;
            pCookieId.Value = cookie;
            cmd.Parameters.Add(pCookieId);

            cmd.ExecuteNonQuery();
        }

        protected override void Dispose(bool disposing)
        {
            UnSetAppRole(cookie);
            base.Dispose(disposing);
        }
    }

    public class U_UPDATE_DRILL_DOWN_MAPPING_Result { }

    public class DS_SECTION_R2M_CD_CHARM_Result
    {
        public int? SECTION_ID { get; set; }
        public string SECTION_CODE { get; set; }
        public string R2M_CD { get; set; }
    }

    public class tmp_tc_gl_item_hierarchy_Result
    {
        public string overarching_parent_item_cd { get; set; }
        public string parent_item_cd { get; set; }
        public string child_item_cd { get; set; }
        public string parent_level_nbr { get; set; }
        public string itemlevel { get; set; }
        public string CategoryID { get; set; }
        public string ItemPath { get; set; }
        public string LOWEST_ITEM { get; set; }
        public string HIGHEST_ITEM { get; set; }
        public string MAPPED_GL_CODES { get; set; }
        public string MAPPED_SAP_GL_CODES { get; set; }
    }
}