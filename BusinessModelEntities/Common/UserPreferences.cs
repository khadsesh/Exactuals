using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.Common
{
    public class UserPreferences : BaseEntity
    {
        public int preferenceId { get; set; }
        public string system_userid { get; set; }
        public string preferenceKey { get; set; }
        public string preferenceValue { get; set; }
        public string controllerName { get; set; }
        public Nullable<int> ApplicationId { get; set; }
    }
}
