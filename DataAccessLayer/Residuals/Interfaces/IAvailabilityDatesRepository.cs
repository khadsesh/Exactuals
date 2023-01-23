using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IAvailabilityDatesEditListRepository : IGenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_get_product_availablity_date_edit_mode_Result> { }
    public interface IAvailabilityDatesAddListRepository : IGenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_get_product_availablity_date_add_mode_Result> { }
    public interface IAvailabilityDatesAUDRepository : IGenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_upd_product_availablity_date_Result> { }
}