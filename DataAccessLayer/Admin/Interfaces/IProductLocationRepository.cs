using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IProductLocationRepository : IGenericSPRepository<ProductLocationEntity, npc_sp_com_getprd_location_Result> { }
    public interface IProductLocationDetailRepository : IGenericSPRepository<ProductLocationEntity, npc_sp_com_getprd_locdetail_Result> { }
    public interface IProductLocationAUDRepository : IGenericSPRepository<ProductLocationEntity, npc_sp_com_updprd_locdetail_Result> { }

}