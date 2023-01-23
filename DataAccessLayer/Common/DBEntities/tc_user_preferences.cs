using System.ComponentModel.DataAnnotations;

namespace DataAccessLayer.Common.DBEntities
{
    public class tc_user_preference
    {
        [Key]
        public int preferenceId { get; set; }
        public string system_userid { get; set; }
        public string preferenceKey { get; set; }
        public string preferenceValue { get; set; }
        public string controllerName { get; set; }
        
    }
}
