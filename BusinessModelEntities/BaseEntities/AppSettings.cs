namespace BusinessModelEntities.BaseEntities
{
    public class AppSettings
    {
        public string ConnectionString { get; set; }
        public string DomainName { get; set; }
        public string UserId { get; set; }
        public string UserPassword { get; set; }
        public string SMTPAddress { get; set; }
        public string EmailFrom { get; set; }
        public string EmailDisplayName { get; set; }
        public Ldap ldap { get; set; }
        public Ldap ldapViacomCBS { get; set; }
        public Ldap ldapViacomMTVN { get; set; }
        public Ldap ldapCORP { get; set; }
        public SSRSSetting SSRSReportSetting { get; set; }
        public DBDetail Database { get; set; }
        public ParisAsIsURL ParisAsIsAppDtls { get; set; }

        public ViewDocument ViewDocument { get; set; }

        public static string GetJSONMenuMappingPath()
        {
            return @"\CustomSettings\Menumapping.json";
        }

        public static string GetHomeAccessMenuJSONpath()
        {
            return @"\CustomSettings\HomeAccess.json";
        }

        public static string GetNotificationJSONpath()
        {
            return @"\CustomSettings\Notifications.json";
        }

        public static string GetCopyWindowAccessJsonPath()
        {
            return @"\CustomSettings\CopyWindowAccess.json";
        }

        public static string GetResRulesGridModelMapping()
        {
            return @"\CustomSettings\ResRulesObligationGridConfig.json";
        }
    }

    public class Ldap
    {
        public string LDAPUrl { get; set; }
        public string DomainName { get; set; }
        public string BindDn { get; set; }
        public string BindCredentials { get; set; }
        public string SearchBase { get; set; }
        public string SearchFilter { get; set; }
        public string AdminCn { get; set; }
    }

    public class AppSettingsManageNotifications
    {
        public string[] allowUserIds { get; set; }
    }

    public class SSRSSetting
    {
        public string SSRSReportServerUrl { get; set; }
        public string SSRSFolderName { get; set; }
    }

    public class DBDetail
    {
        public string DatabaseName { get; set; }
        public string DBServerName { get; set; }
    }        

    public class ParisAsIsURL
    {
        public string URL { get; set; }
        public string DeliveryManagerReport { get; set; }        
    }

    public class ViewDocument
    {        
        public string DocumentPath { get; set; }
    }

    public class JWTSettings
    {        
        public string Issuer { get; set; }
        public string Audience { get; set; }
    }
}
