using BusinessLayer.Common;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Common.Repositories;
using Microsoft.Extensions.DependencyInjection;

namespace WebUILayer.CoreDI
{
    public static class CommonDependencyResolver
    {
        public static IServiceCollection AddCommonBALDependencies(this IServiceCollection services)
        {
            services.AddTransient<IBLAutocomplete, BLAutocomplete>();
            services.AddTransient<IBLMenuSubMenu, BLMenuSubMenu>();
            services.AddTransient<IBLHomeAccess, BLHomeAccess>();
            services.AddTransient<IBLWindowAccess, BLWindowAccess>();
            services.AddTransient<IBLCalendar, BLCalendar>();
            services.AddTransient<IBLProductSearch, BLProductSearch>();
            return services;
        }
        public static IServiceCollection AddCommonDALDependencies(this IServiceCollection services)
        {
            services.AddTransient<IAutocompleteRepository, AutocompleteRepository>();
            services.AddTransient<IMenuSubMenuRepository, MenuSubMenuRepository>();
            services.AddTransient<IMenuSubMenuResidualRepository, MenuSubMenuResidualRepository>();
            services.AddTransient<IHomeAccessRepository, HomeAccessRepository>();
            services.AddTransient<IHomeAccessChildRepository, HomeAccessChildRepository>();
            services.AddTransient<IWindowAccessRepository, WindowAccessRepository>();
            services.AddTransient<IUserPreferencesRepository, UserPreferencesRepository>();
            services.AddTransient<ICalendarRepository, CalendarRepository>();
            services.AddTransient<IUserAppRoleRepository, UserAppRoleRepository>();
            services.AddTransient<IWindowAccessProMgrRepository, WindowAccessProMgrRepository>();
            services.AddTransient<IWindowAccessParisRepository, WindowAccessParisRepository>();
            services.AddTransient<IWindowAccessResidualRepository, WindowAccessResidualRepository>();
            services.AddTransient<IProductSearchTreeRepository, ProductSearchRepository>();
            return services;
        }
    }
}
